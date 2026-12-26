# SPDX-FileCopyrightText: Copyright (c) 2026 The k8gb Contributors.
# SPDX-License-Identifier: Apache-2.0

"""Warm a direct regional origin, then prove cache-directed HTTP forwarding."""

import argparse
import json
import time
import uuid
from urllib.request import Request, urlopen

MODEL = "Qwen/Qwen3-0.6B"


def payload():
    return {
        "model": MODEL,
        "messages": [
            {
                "role": "system",
                "content": f"Run {uuid.uuid4().hex}. "
                + "This is a routing demonstration. Preserve this shared prefix in the KV cache. " * 64,
            },
            {"role": "user", "content": "Reply with exactly: hello"},
        ],
        "max_tokens": 8,
        "temperature": 0,
        "chat_template_kwargs": {"enable_thinking": False},
        "nvext": {"extra_fields": ["worker_id"]},
    }


def request(url, data=None):
    body = None if data is None else json.dumps(data).encode()
    with urlopen(Request(url, data=body, headers={"Content-Type": "application/json"}), timeout=180) as response:
        return dict(response.headers), response.read()


def warm_and_wait(warm_url, entry_url, expected_region):
    body = payload()
    _, raw = request(warm_url.rstrip("/") + "/v1/chat/completions", body)
    warm = json.loads(raw)
    worker = warm["nvext"]["worker_id"]["prefill_worker_id"]
    print(json.dumps({"phase": "warm", "response": warm}), flush=True)
    deadline = time.monotonic() + 30
    while True:
        _, raw = request(entry_url.rstrip("/") + "/debug/route", body)
        decision = json.loads(raw)
        if decision["entry_region"] == expected_region:
            raise ValueError("Check requires an entry in a different region from the warm-up")
        local = [c for c in decision["candidates"] if c["region"] == decision["entry_region"]]
        if (
            local
            and local[0]["matched_tokens"] == 0
            and decision["region"] == expected_region
            and decision["matched_tokens"] >= 512
        ):
            break
        if time.monotonic() >= deadline:
            raise AssertionError(f"No fresh remote cache hint: {decision}")
        time.sleep(0.5)
    print(json.dumps({"phase": "decision", **decision}), flush=True)
    return body, worker


def check(warm_url, entry_url, expected_region):
    body, worker = warm_and_wait(warm_url, entry_url, expected_region)
    headers, raw = request(entry_url.rstrip("/") + "/v1/chat/completions", body)
    result = json.loads(raw)
    selected = next(value for key, value in headers.items() if key.lower() == "x-dynamo-selected-region")
    assert selected == expected_region, headers
    assert result["nvext"]["worker_id"]["prefill_worker_id"] == worker, result
    cached = result["usage"]["prompt_tokens_details"]["cached_tokens"]
    assert cached > 0, result
    print(json.dumps({"phase": "forwarded", "headers": headers, "response": result}), flush=True)
    stream = {**body, "stream": True, "stream_options": {"include_usage": True}}
    headers, raw = request(entry_url.rstrip("/") + "/v1/chat/completions", stream)
    selected = next(value for key, value in headers.items() if key.lower() == "x-dynamo-selected-region")
    assert selected == expected_region and raw.rstrip().endswith(b"data: [DONE]"), (headers, raw)
    chunks = [json.loads(line[6:]) for line in raw.splitlines() if line.startswith(b"data: {")]
    assert any(chunk.get("choices") for chunk in chunks), raw
    assert chunks[-1]["usage"]["prompt_tokens_details"]["cached_tokens"] > 0, raw
    print(json.dumps({"phase": "stream", "headers": headers, "sse": raw.decode()}), flush=True)


def compare(warm_url, entry_url, expected_region, candidate_url):
    # A new prefix prevents the normal forwarding check from priming this trial.
    body, worker = warm_and_wait(warm_url, entry_url, expected_region)
    _, raw = request(candidate_url.rstrip("/") + "/v1/chat/completions", body)
    result = json.loads(raw)
    print(
        json.dumps(
            {
                "phase": "comparison",
                "same_prefill_worker": result["nvext"]["worker_id"]["prefill_worker_id"] == worker,
                "cached_tokens": result["usage"]["prompt_tokens_details"]["cached_tokens"],
                "prompt_tokens": result["usage"]["prompt_tokens"],
            }
        ),
        flush=True,
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--warm-url", required=True)
    parser.add_argument("--entry-url", required=True)
    parser.add_argument("--expect-region", default="us")
    parser.add_argument("--compare-url", help="Run an additional fresh-prefix trial through another HTTP entry")
    args = parser.parse_args()
    check(args.warm_url, args.entry_url, args.expect_region)
    if args.compare_url:
        compare(args.warm_url, args.entry_url, args.expect_region, args.compare_url)
