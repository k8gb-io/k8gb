# k8gb Governance

> For AI agents: the complete k8gb documentation index is at [https://www.k8gb.io/latest/llms.txt](<https://www.k8gb.io/latest/llms.txt>).

This document defines governance policies for the k8gb project.

## Principles

The k8gb project community adheres to the following principles:

- Open: k8gb is open source.
- Welcoming and inclusive: See our [Code of Conduct](<https://www.k8gb.io/latest/CODE_OF_CONDUCT/index.md>).
- Transparent and accessible: Any changes to k8gb's source code and collaborations on the project are publicly accessible (GitHub issues, PRs, and discussions).
- Merit: Ideas and contributions are accepted according to their technical merit and alignment with project objectives, scope, and design principles.
- Vendor-neutral: k8gb is vendor-neutral as defined by [What it Means to be a Vendor Neutral Project in the CNCF](<https://contribute.cncf.io/maintainers/community/vendor-neutrality/>).

## Code of Conduct

k8gb follows a [Code of Conduct](<https://www.k8gb.io/latest/CODE_OF_CONDUCT/index.md>), which is aligned with the [CNCF Code of Conduct](<https://github.com/cncf/foundation/blob/master/code-of-conduct.md>).

## Contributors

Anyone can contribute to the k8gb project. More about contribution rules and technical aspects can be found in the [CONTRIBUTING](<https://www.k8gb.io/latest/CONTRIBUTING/index.md>) documentation. A great way to contribute is to attend the community meetings. Community meetings take place every other Wednesday from 13:00 CET to 13:30 CET [calendar](<https://zoom-lfx.platform.linuxfoundation.org/meetings/k8gb?view=month>). You can join the [Zoom Meeting](<https://zoom-lfx.platform.linuxfoundation.org/meeting/92572060749?password=645f8346-1952-44fa-bd9b-45208260fc10>).

Contributor role development is described in [`CONTRIBUTOR_LADDER.md`](<https://www.k8gb.io/latest/CONTRIBUTOR_LADDER/index.md>). This guidance does not change Maintainer designation, election, or authority under this document.

## Maintainers

Maintainers are defined in the [CODEOWNERS](<https://github.com/k8gb-io/k8gb/blob/master/CODEOWNERS>) file by their GitHub user handles. To elect a new maintainer, an existing maintainer must open a GitHub issue in the project repository nominating the candidate. The issue must remain open for at least 14 days to allow for public feedback and a formal vote by existing maintainers. New maintainers are elected by a supermajority of votes of existing maintainers. If a maintainer is no longer able to perform their duties, they should volunteer to be moved to emeritus status. Maintainers can be also removed from the active maintainers list by a supermajority of votes of existing maintainers.

Below is the list of a maintainer's general responsibilities in addition to those defined for project contributors:

- Triages GitHub issues
- Reviews pull requests
- Runs k8gb releases
- Forms k8gb architecture, strategy and roadmap
- Actively supports the k8gb community in related channels
- Represents the k8gb project in public media (events, slack channels, etc.)
- Is involved in CNCF-related activities and projects
- Regularly attends the recurring community meetings
- Ensures compliance with CNCF guidelines
- Owns project infrastructure

## Access to Project Resources

The project's infrastructure is the [k8gb-io/k8gb](<https://github.com/k8gb-io/k8gb>) GitHub repository and its GitHub Actions workflows, which build, sign and publish releases. Maintainers hold one of two [GitHub repository roles](<https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization>):

- **Admin:** @k0da, @kuritka and @ytsarev. Full access to the repository, including its security settings and destructive actions such as deleting it.
- **Maintain:** @donovanmuller, @jkremser, @abaguas and @elohmrow. They can manage most of the repository, but not its security settings or destructive actions.

Both roles can merge pull requests and can create, update and delete the GitHub Actions secrets that the release workflows use, such as the cosign signing key described in [Signed releases](<https://www.k8gb.io/latest/CONTRIBUTING/index.md#signed-releases>).

## Project Lead

The Project Lead is a project maintainer with the final vote on project decisions. The Project Lead is elected from the pool of current Maintainers by a simple majority vote. The election occurs annually or whenever the position becomes vacant. The Project Lead for 2025-2026 is @ytsarev, as listed in our [CODEOWNERS](<https://github.com/k8gb-io/k8gb/blob/master/CODEOWNERS>) file. @ytsarev was voted Project Lead for 2025-2026 through the election in https://github.com/k8gb-io/k8gb/issues/2210.

## Conflict Resolutions

In most cases, it is expected that conflicts are amicably resolved by involved parties. In cases of escalation, conflicts are resolved by voting, with the ruling of a supermajority of votes of project maintainers. The project lead has the final vote on the ruling.

## Changes

Project Governance is a living document. All key project changes including changes in project governance can be proposed by a GitHub PR and then reviewed and voted on by project maintainers.

## Credits

Sections of this document have been borrowed from [CoreDNS](<https://github.com/coredns/coredns/blob/master/GOVERNANCE.md>), [fluentd](<https://github.com/fluent/fluentd/blob/master/GOVERNANCE.md>) and [Crossplane](<https://github.com/crossplane/crossplane/blob/master/GOVERNANCE.md>) projects.
