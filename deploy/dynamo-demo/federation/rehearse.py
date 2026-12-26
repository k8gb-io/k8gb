# SPDX-FileCopyrightText: Copyright (c) 2026 The k8gb Contributors.
# SPDX-License-Identifier: Apache-2.0

"""Exercise a link cut or a primary outage in the dedicated local k3d playground."""

import argparse
import http.client
import json
import signal
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import ExitStack
from email.parser import Parser
from urllib.request import Request, urlopen

from check import MODEL, payload, request

EU = "http://127.0.0.1:18081"
US = "http://127.0.0.1:18082"
US_ORIGIN = "http://127.0.0.1:18002"
CHAT = "/v1/chat/completions"
HOST = "dynamo.cloud.example.com"
SHORT = {
    "model": MODEL,
    "messages": [{"role": "user", "content": "Reply with exactly: hello"}],
    "max_tokens": 8,
    "temperature": 0,
    "chat_template_kwargs": {"enable_thinking": False},
}


def run(*args):
    return subprocess.check_output(args, text=True, timeout=30).strip()


def nodes(cluster):
    # Refuse to inject faults unless the local Docker nodes match kubectl.
    name = f"test-gslb{cluster}"
    ctx = f"k3d-{name}"
    run("kubectl", "--context", ctx, "-n", "dynamo-demo", "get", "deployment/dynamo-global-router")
    items = json.loads(run("kubectl", "--context", ctx, "get", "nodes", "-o", "json"))["items"]
    expected = {f"{ctx}-server-0", f"{ctx}-agent-0"}
    if {n["metadata"]["name"] for n in items} != expected:
        raise RuntimeError(f"Unexpected nodes in {ctx}")
    result = {}
    for node in items:
        container = node["metadata"]["name"]
        info = json.loads(run("docker", "inspect", container))[0]
        ip = info["NetworkSettings"]["Networks"]["k3d-action-bridge-network"]["IPAddress"]
        ips = {a["address"] for a in node["status"]["addresses"] if a["type"] == "InternalIP"}
        if info["Config"]["Labels"]["k3d.cluster"] != name or ip not in ips or info["State"]["Paused"]:
            raise RuntimeError(f"Unexpected Docker node {container}")
        result[container] = ip
    return result


def wait_for(predicate, seconds=60):
    start = time.monotonic()
    while not predicate():
        if time.monotonic() - start > seconds:
            raise TimeoutError("Expected routing state did not converge")
        time.sleep(0.5)
    return time.monotonic() - start


def partition(eu, us):
    def peer_state(url, peer):
        state = json.loads(request(url + "/debug/state")[1])
        if state["entry_region"] == peer:
            raise RuntimeError(f"Wrong entry forwarded at {url}")
        return state["regions"][peer]

    def both_connected():
        return all(
            state["serving_healthy"] and state["ready_pool_count"]
            for state in (peer_state(EU, "us"), peer_state(US, "eu"))
        )

    wait_for(both_connected)
    body = payload()
    request(US_ORIGIN + CHAT, body)
    body["messages"][-1]["content"] = "Count from one to two hundred, one number per line."
    body.update(stream=True, max_tokens=256)

    def warm():
        route = json.loads(request(EU + "/debug/route", body)[1])
        return route["region"] == "us" and route["matched_tokens"] >= 512

    wait_for(warm)
    req = Request(EU + CHAT, json.dumps(body).encode(), {"Content-Type": "application/json"})
    with ExitStack() as cleanup, urlopen(req, timeout=45) as stream:
        if stream.headers["X-Dynamo-Selected-Region"] != "us":
            raise RuntimeError("Expected a cross-region stream")
        for line in stream:
            if line.startswith(b"data: {"):
                choices = json.loads(line[6:]).get("choices", [])
                if choices and choices[0]["delta"].get("content"):
                    break
        else:
            raise RuntimeError("No generated text before the cut")
        start = time.monotonic()
        print("EU is streaming from US. Cutting both directions.", flush=True)
        for local, remote in ((eu, us), (us, eu)):
            for node in local:
                for ip in remote.values():
                    cmd = ["docker", "exec", node, "iptables", "-w", "3", "-t", "raw"]
                    rule = [
                        "PREROUTING",
                        "-i",
                        "eth0",
                        "-s",
                        ip,
                        "-m",
                        "comment",
                        "--comment",
                        "k8gb-dynamo-cut",
                        "-j",
                        "DROP",
                    ]
                    run(*cmd, "-I", *rule)
                    cleanup.callback(run, *cmd, "-D", *rule)
        try:
            for line in stream:
                if line.strip() == b"data: [DONE]":
                    raise RuntimeError("Stream completed before the cut took effect")
        except (http.client.IncompleteRead, ConnectionResetError):
            pass
        print(f"Stream interrupted after {time.monotonic() - start:.1f}s without [DONE]", flush=True)
        for url, local, peer in ((EU, "eu", "us"), (US, "us", "eu")):
            state = peer_state(url, peer)
            if state["ready_pool_count"] or state["serving_healthy"]:
                raise RuntimeError(f"{local} still sees {peer}")
            headers, raw = request(url + CHAT, SHORT)
            answer = json.loads(raw)["choices"][0]["message"]["content"]
            if headers["X-Dynamo-Selected-Region"] != local or not answer:
                raise RuntimeError(f"No local answer in {local}")
            print(f"{local} served locally: {answer}", flush=True)
    elapsed = wait_for(lambda: both_connected() and warm())
    print(f"Both directions restored and US prefix visible in {elapsed:.1f}s")


def global_chat():
    cmd = [
        "kubectl",
        "--context",
        "k3d-test-gslb2",
        "-n",
        "dynamo-demo",
        "exec",
        "dynamo-client",
        "--",
        "curl",
        "-fsS",
        "--connect-timeout",
        "2",
        "--max-time",
        "15",
        "-D",
        "-",
        "-H",
        "Content-Type: application/json",
        "-d",
        json.dumps(SHORT),
        "http://" + HOST + CHAT,
    ]
    try:
        headers, body = run(*cmd).split("\n\n", 1)
        if not json.loads(body)["choices"][0]["message"]["content"]:
            return None, None
        fields = Parser().parsestr(headers.split("\n", 1)[1])
        return fields["X-Dynamo-Entry-Region"], fields["X-Dynamo-Selected-Region"]
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired, ValueError):
        return None, None


def outage(eu, us):
    def dns(site):
        try:
            ips = run("dig", "@127.0.0.1", "-p", "1053", HOST, "+short", "+tcp", "+tries=1", "+time=2")
        except subprocess.CalledProcessError:
            return False
        return bool(ips) and set(ips.split()) <= set(site.values())

    if not dns(eu) or global_chat()[0] != "eu":
        raise RuntimeError("Expected healthy primary and client before the outage")
    with ThreadPoolExecutor(max_workers=2) as clients, ExitStack() as cleanup:
        # Keep requests in flight across the failure. These requests may fail.
        pending = [clients.submit(global_chat) for _ in range(2)]
        print("Pausing both EU nodes. Sending new requests through the US client's resolver.", flush=True)
        for node in eu:
            run("docker", "pause", node)
            cleanup.callback(run, "docker", "unpause", node)
        start = time.monotonic()
        initial = [f.result() for f in pending]
        print(f"Requests spanning the pause (entry, execution): {initial}")
        failed = initial.count((None, None))
        while global_chat() != ("us", "us"):
            failed += 1
            if time.monotonic() - start > 120:
                raise TimeoutError("No US response within two minutes")
            time.sleep(0.5)
        print(f"US answer confirmed after {time.monotonic() - start:.1f}s, {failed} unsuccessful attempts")
        start = time.monotonic()
        requests = [clients.submit(global_chat) for _ in range(20)]
        successes = sum(f.result() == ("us", "us") for f in requests)
        elapsed = time.monotonic() - start
        print(f"Survivor: {successes}/20 in {elapsed:.1f}s ({successes / elapsed:.2f} requests/s)")
        if successes != 20:
            raise RuntimeError("Survivor failed requests")
        wait_for(lambda: dns(us))
    recovery = wait_for(lambda: dns(eu) and global_chat()[0] == "eu", seconds=180)
    print(f"Primary DNS and HTTP restored in {recovery:.1f}s")


if __name__ == "__main__":
    # Unwind the active ExitStack on termination as well as Ctrl+C.
    signal.signal(signal.SIGTERM, signal.default_int_handler)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("scenario", choices=["partition", "outage"])
    args = parser.parse_args()
    exercise = partition if args.scenario == "partition" else outage
    exercise(nodes(1), nodes(2))
