---
date:
  created: 2026-12-04
authors:
  - itsfarhan
categories:
  - Community
  - Technical Deep Dive
tags:
  - Security Slam
  - OpenSSF
  - OSPS Baseline
  - Security Insights
  - Software Supply Chain Security
  - CRA
  - Open Source
slug: k8gb-security-slam-fall-2026
description: Preparing for the Winter 2027 Security Slam? How k8gb earned all six badges at OSPS Baseline Level 2, our checklist, and the scanner bug we fixed upstream.
---

# Six Badges and a Scanner Bug: What k8gb Learned in the Security Slam

![k8gb earned all six Security Slam Fall 2026 badges](../blog-banners/k8gb-blog-2.png)

On November 2, four days before the Fall 2026 Security Slam closed, our OSPS Baseline scan came back with one failure. It said the CI checks on our pull requests, the automated tests that run on every PR, weren't required before merging. Moments before that scan started, Yury Tsarev, one of k8gb's maintainers, had changed our branch settings to require eleven of them.

The scan was wrong. Within 40 minutes of that scan, Yury had reported the bug upstream and opened a fix, which also clears the same false failure for other projects that use the scanner. This post tells that story, how k8gb became one of 12 projects, out of the 30 that took part publicly, to earn all six Slam badges, and what we'd tell a maintainer getting ready for the Winter 2027 Slam.

<!-- more -->

![Yury Tsarev and Bradley Andersen holding the Security Slam award in front of the stage, with screens showing k8gb's six Fall 2026 badges](security-slam-award-kubecon.jpg)

*Yury Tsarev and Bradley Andersen with k8gb's Security Slam award at KubeCon + CloudNativeCon North America 2026 in Salt Lake City.*

Getting ready for the Winter 2027 Slam? [Jump to our checklist](#joining-the-winter-2027-slam-start-here).

## Why the Slam matters

Almost every software product includes open source code that its makers didn't write. The EU Cyber Resilience Act (CRA), a new European law, makes companies responsible for the security of that code. A lot of that pressure ends up on open source projects run by a handful of maintainers.

The [Security Slam](https://securityslam.com/), run by CNCF TAG Security and Compliance and the OpenSSF, gives those projects a few focused weeks to fix the gaps, with advisors ready to help in Slack. Five of its six badges are based on the OpenSSF's Open Source Project Security Baseline (OSPS Baseline). The Baseline is a checklist of security practices for open source projects, and each item on the checklist is called a control. The sixth badge is about CRA readiness. If the Baseline is new to you, start with the Slam's [Meet the Baseline](https://github.com/security-slam/website/blob/main/src/content/library/meet-the-baseline.md) guide. When we mention a control, we give its ID once, in brackets, in case you want to look it up.

## Where we started

On October 22, k8gb had no Fall 2026 badges yet. The deadline for the awards was November 6.

The Baseline has three levels, and each level asks for more than the one before. The Slam picks your level from your project's CNCF stage. k8gb is an Incubating project, so it was assessed at Level 2, the level for code projects with regular users and at least two maintainers ([how the levels work](https://github.com/security-slam/website/blob/main/src/content/library/baseline-levels.md)).

I'm a contributor, not a maintainer. I couldn't change repository settings, publish scan results for the project, or submit badges, and many Baseline controls depend on exactly those things. The Slam has a guide for [helping a project when you're not a maintainer](https://github.com/security-slam/website/blob/main/src/content/library/helping-as-a-contributor.md).

## How we split the work

I opened a [work plan issue](https://github.com/k8gb-io/k8gb/issues/2563) that listed every task. Each task was split into a contributor part and a maintainer part, with a note on which badge it was for. At the bottom were questions only maintainers could answer: who has admin access, whether k8gb is meant for use in commercial products (the answer changes what the CRA statement has to say), and how to run the scan.

After that it was small PRs, one topic each, so reviews stayed quick. Near the deadline I opened several at once, as long as they touched different files and couldn't conflict. Bradley Andersen, k8gb's community manager and our Security Champion for the Slam, set up k8gb's namespace on [grc.store](https://grc.store/), a public registry where projects publish signed scan results that anyone can check. He also reviewed and merged most of the PRs and submitted each badge as soon as it was ready, so nothing piled up at the end. Yury handled the repository settings.

| Badge | What it asks for | What we did |
|---|---|---|
| Cleaner | A Security Insights file: a YAML file in the repo that describes the project's security setup in a form tools can read | Updated our `SECURITY-INSIGHTS.yml` from an outdated format to the current version, v2.2.0 ([#2565](https://github.com/k8gb-io/k8gb/pull/2565)) |
| CRA Readiness | A statement of how the project relates to the Cyber Resilience Act | Named the Linux Foundation as k8gb's CRA steward, the organization that supports the project under the law, and wrote down when to involve it ([#2567](https://github.com/k8gb-io/k8gb/pull/2567)) |
| Chronicler | The documents the Baseline expects, like a guide for reporting bugs | Wrote down how dependencies are tracked ([#2566](https://github.com/k8gb-io/k8gb/pull/2566)), who has access to what ([#2570](https://github.com/k8gb-io/k8gb/pull/2570)), and how to report bugs and build from source ([#2573](https://github.com/k8gb-io/k8gb/pull/2573)) |
| Inspector | A written security self-assessment | Moved our existing self-assessment to the OpenSSF template ([#2574](https://github.com/k8gb-io/k8gb/pull/2574)) |
| Mechanizer | A Baseline scan that runs on a schedule | A weekly scan that signs its result, so anyone can verify it came from us, and publishes it to grc.store ([#2572](https://github.com/k8gb-io/k8gb/pull/2572)) |
| Defender | A scan with no failed controls, plus written evidence for what a scanner can't check | Yury's required CI checks ([#2597](https://github.com/k8gb-io/k8gb/pull/2597)), an `ARCHITECTURE.md` ([#2586](https://github.com/k8gb-io/k8gb/pull/2586)), and the scanner fix below |

![The bronze Fall Security Slam 2026 award coin in its clear case](security-slam-award-coin.jpg)

*The Fall Security Slam 2026 award coin. All six badges are on [k8gb's results page](https://securityslam.com/outcomes/fall-2026/k8gb).*

## The check that was wrong

For Defender, the published scan must have no failed controls. The control that kept failing was the required-checks rule (OSPS-QA-03.01). It says every CI check that runs on a pull request must be required before the PR can merge. Our CI ran on every PR, but until November 2 our branch rules only required one check: the DCO (Developer Certificate of Origin) check, which confirms every commit carries its author's sign-off line.

GitHub has two ways to protect a branch: the older classic branch protection and the newer rulesets. A repository can use both at once. Yury's [#2597](https://github.com/k8gb-io/k8gb/pull/2597) put eleven checks into a ruleset. Our Terratest, Chainsaw and multi-cluster tests run as matrices: the same test runs once for each Kubernetes version, each as its own job. Those job names change whenever we add or drop a version, so requiring them by name would keep breaking. For each matrix, Yury added a small gate job that passes only if every job in the matrix passed, and made the gate the required check.

On November 2 he applied the ruleset and started a fresh scan. The required-checks rule still failed, and its message named every check the ruleset had just made required, saying they weren't.

Yury checked the settings thoroughly. The ruleset was active and required all eleven checks. Classic branch protection was also turned on for other settings, with an empty list of required checks.

Reading the source code of the scanner, [pvtr-github-repo-scanner](https://github.com/ossf/pvtr-github-repo-scanner), explained why. It checked this rule in two steps. The first step compared our checks with the rulesets and passed. The second compared them with classic branch protection, found the empty list, and failed the whole rule. A repository that kept classic protection for its other settings but moved its required checks to rulesets could never pass.

```mermaid
flowchart LR
    subgraph before["Before the fix"]
        direction TB
        b1["Required by a ruleset?"] -->|"yes, all 11"| b2["Required by classic<br>branch protection?"]
        b2 -->|"no, its list is empty"| b3["Failed"]
    end
    subgraph after["After the fix (v0.33.2)"]
        direction TB
        a1["Required by a ruleset<br>or by classic branch protection?"] -->|"yes"| a2["Passed"]
        a1 -->|"can't see the settings"| a3["Needs Review"]
        a1 -->|"some checks not required"| a4["Failed"]
    end
    before ~~~ after
    classDef fail fill:#fde2e2,stroke:#b3122b,color:#5a0a14
    classDef pass fill:#dff3e4,stroke:#2e7d32,color:#123d18
    classDef review fill:#fff4d6,stroke:#b7791f,color:#5a3d0a
    classDef ask fill:#ffffff,stroke:#8a8a8a,color:#141414
    class b1,b2,a1 ask
    class b3,a4 fail
    class a2 pass
    class a3 review
```

He filed [issue #528](https://github.com/ossf/pvtr-github-repo-scanner/issues/528) with the run, the logs and steps to reproduce it. Later the same day he opened the fix, [#529](https://github.com/ossf/pvtr-github-repo-scanner/pull/529). The fixed scanner looks at both kinds of branch protection together, so a check counts as required if either one requires it, directly or through a gate job.

The fix also changes what happens when the scan can't see a setting. The scan runs in GitHub Actions with a read-only token, which can read the code but not most repository settings. Before the fix, a setting the token couldn't see counted as missing. Now the rule comes back as Needs Review, the scanner's way of saying a person has to check it. Yury ran the old and the new scanner against k8gb side by side, and the required-checks rule was the only result that changed.

Eddie Knight, a maintainer of the scanner, merged the fix about six hours later, and the new version, v0.33.2, was released within half an hour. Projects that don't pin a scanner version, k8gb included, picked it up on their next run.

One more thing we noticed that day: the GitHub Actions run that produced the failed scan still showed a green tick. The workflow's job is to publish a signed result, and it did. The result itself just said Failed. So always read the verdict on grc.store, because a green run only tells you the publishing worked.

## Four things we learned

### 1. Most of the work is writing down what you already do

k8gb already tracked dependencies with Renovate, had a security policy, and had a self-assessment from an earlier TAG Security review. What was missing was having those facts written down where a scanner and a reviewer look for them: in Security Insights, and in files with the names they expect. Of the twelve PRs I opened for the Slam, two added a workflow. The other ten were documentation and metadata.

A short `ARCHITECTURE.md` turned the Baseline's design documentation check from Needs Review to Passed, because that's the file the scanner looks for. The people reviewing our badge submissions checked the details too: the Mechanizer review asked us to point the scanner entry in Security Insights at the weekly workflow instead of a single result page ([#2611](https://github.com/k8gb-io/k8gb/pull/2611)).

### 2. Split the work by who has access

Plan around the work only admins can do: the rulesets, the grc.store namespace and its list of repositories allowed to publish, and the badge submission forms. A contributor can draft nearly everything else. Write the maintainer asks down early, in one place, with the exact command wherever you can. My last Defender comment asked Yury to run two commands, one to apply the ruleset and one to start the scan.

### 3. A red check isn't always your bug

The required-checks bug taught us to verify our own configuration before changing it. If we had trusted the scanner, we would probably have copied every required check into classic branch protection. That would have meant more settings to keep in sync, and the scanner would still be wrong for everyone else.

The read-only token also means the scan can't see some settings. Five controls on our latest scan come back as Needs Review. Some of them depend on settings that only an admin token can read, so a person has to check them. A maintainer can run the same scanner on their own machine with their own token to see more, which is how Yury tested his fix.

### 4. The scope is wider than one repo, and some checks are trade-offs

Security Insights lists [coredns-crd-plugin](https://github.com/k8gb-io/coredns-crd-plugin) as k8gb's second codebase, because the k8gb Helm chart deploys CoreDNS from that repository's image. The Mechanizer guidance asks for the scan in every listed repository, so we added the same weekly workflow there ([coredns-crd-plugin#175](https://github.com/k8gb-io/coredns-crd-plugin/pull/175)), and Yury brought that repository up to the same Level 2 bar ([coredns-crd-plugin#176](https://github.com/k8gb-io/coredns-crd-plugin/pull/176)). Its grc.store page now shows the same result as k8gb's.

Some controls also pull against each other. A bot that opens pull requests, such as one that regenerates docs or updates a changelog, needs a repository setting that lets GitHub Actions create and approve pull requests. The CI permissions rule (OSPS-AC-04.01) wants that setting turned off. The alternative is a separate token for the bot, which is one more secret to look after. If your project has bots like this, decide early which way you'll go and write down why.

## Joining the Winter 2027 Slam? Start here

The [Winter 2027 Slam](https://securityslam.com/) runs from February 15 to March 12, 2027. For scale: we started on October 22 with one contributor and two maintainers, and the Slam work came to twelve contributor PRs. If your project is joining, this is what we'd do:

1. Check which Baseline level the Slam will assess you at. It depends on your CNCF stage ([how the levels work](https://github.com/security-slam/website/blob/main/src/content/library/baseline-levels.md)).
2. Open one work plan issue. List every task, split it into a contributor part and a maintainer part, note which badge it's for, and put your questions for maintainers at the bottom.
3. Ask for the admin pieces first, because they take the longest: the grc.store namespace and the repositories allowed to publish to it ([setup guide](https://github.com/security-slam/website/blob/main/src/content/library/grc-store-setup.md)), ruleset changes, and who submits the badge forms.
4. Start the weekly scan early, so you know which controls fail instead of guessing. The [pvtr-publish-results](https://github.com/revanite-io/pvtr-publish-results) workflow runs the scan and publishes the result. Reference it by its `v1` tag, not by a commit SHA, because grc.store checks for that tag. If you use Renovate to update dependencies and it pins actions to commit SHAs, add this action to `ignoreDeps` so Renovate leaves the tag alone. Then read the verdict on grc.store, because a green Actions run only means the result was published.
5. Require your CI checks, in a ruleset or in classic branch protection. For test matrices whose job names change, require a small gate job instead.
6. Scan every repository listed in Security Insights, and point its scanner entry at the weekly workflow, not at a single scan result.
7. Submit each badge as soon as it's ready. Reviewers may ask for changes, as ours did for Mechanizer.
8. When a control fails and you're sure your setup is right, check your settings through the GitHub API and read the scanner's code. If the scanner is wrong, report it upstream.

## Thanks

Thanks to Bradley Andersen for championing k8gb's entry, reviewing and merging most of my PRs, and submitting every badge, and to Yury Tsarev for his reviews, the repository work and the scanner fix. Thanks also to Dinar Valeev for reviewing the coredns-crd-plugin changes, to Jason Meridth and Eddie Knight for reviewing and merging the scanner fix within six hours, and to CNCF TAG Security and Compliance, the OpenSSF, and the Slam advisors for running the whole thing.

- [k8gb's Fall 2026 Slam results](https://securityslam.com/outcomes/fall-2026/k8gb)
- [k8gb's weekly OSPS Baseline results on grc.store](https://grc.store/targets/k8gb-io/k8gb)
- [The work plan issue](https://github.com/k8gb-io/k8gb/issues/2563)
- [#k8gb on CNCF Slack](https://cloud-native.slack.com/archives/C021P656HGB), if you want to ask us how any of this went
