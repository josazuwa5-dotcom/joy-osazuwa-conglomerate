# Conglomerate Home Repository: Portable Business Knowledge and Multi-AI Operating Memory

**Status:** Architecture research and proposed improvements; not an implementation authorization.  
**Source video:** [I use ChatGPT and Claude every day, but I'd never let either one hold everything they](https://youtube.com/shorts/-1kAzrV-9Fw?is=6Kw-VUrQkDE__ncF)  
**Promoted guide:** [Actionable AI — How to Set Up a Home Repo](https://theactionableai.com/guides/home-repo?utm_source=youtube&utm_medium=shorts)  
**Evidence limitation:** The YouTube page exposed the title and a description promoting the guide, not a transcript. The linked guide page was accessible and described its Home Repo concept, folder index, GitHub storage, AI-tool connections and five prompts. The guide is a creator's method, not an independent security audit or proof that a particular architecture is best for Conglomerate.

## 1. Executive finding

The useful principle is **portable, controlled business knowledge**: keep the canonical record of how the business works in files that the organization controls, rather than making any one AI chat product the only place where decisions, procedures or context exist.

The Actionable AI guide defines a Home Repo as one folder containing how a business works, with an index acting as a table of contents. It proposes using GitHub as a controlled home and connecting multiple AI applications to that knowledge. It also argues against building a separate AI agent for every task, each with a disconnected copy of business context.

Conglomerate already has the beginnings of this pattern: a GitHub repository, README index, CEO brief, strategy and governance documents, research notes, workflow documents and a research branch. The next opportunity is not to start another repository or copy everything into a new folder. It is to strengthen the existing repository into a well-indexed, portable knowledge system, then establish safe access and synchronization rules for other AI tools.

## 2. Why this matters to Conglomerate

Conglomerate research spans business models, property, agriculture, retail, commerce channels, finance, governance, operations, software, people and possible future companies. If this knowledge remains scattered across individual chats or AI applications:

- important decisions can be lost or contradicted;
- different assistants may work from different versions;
- research may be repeated unnecessarily;
- a tool change can interrupt continuity;
- proposed ideas can be mistaken for approved decisions;
- agents can act on stale assumptions or incomplete context.

A canonical repository helps separate the durable project record from temporary conversation context. AI tools become readers, researchers and drafting assistants; the repository remains the reviewable record.

## 3. Existing Conglomerate assets and gaps

### Existing foundation (verified from the current research branch)

- README.md is a repository guide and research-document index.
- CEO_BRIEF.md records the concept, governance boundaries, proposed portfolio and open decisions.
- WORKFLOW.md, GAME_PLAN.md, PILOT_KICKOFF.md, MILESTONES.md and ISSUES.md describe proposed workflows and stage gates.
- RESEARCH_DEVELOPMENT_METHODS.md records combined land, resource, service-company, franchise, acquisition and partnership methods.
- research/AGENT_WORKSTREAMS.md defines parallel research lanes, a shared evidence contract and human approval boundaries.
- The research/ directory contains topic-specific notes.
- Git branches and commits provide change history and a review path.

### Gaps to address

1. **No explicit canonical file map:** README is an index, but there is no single concise architecture page explaining which file is authoritative for each kind of information.
2. **No formal decision register:** decisions and open questions appear across multiple files. A dedicated register should record decision ID, subject, status, decision-maker, date, rationale, source and superseded decision.
3. **No standard research metadata:** research notes are not yet governed by one mandatory template for source date, evidence class, confidence, jurisdiction, last-checked date and review trigger.
4. **No clear intake/reconciliation rule:** there is no complete documented process for converting new chat material, videos, external research and proposed changes into canonical files while resolving contradictions.
5. **No repository-wide information classification:** public, internal, confidential and restricted material need explicit handling rules.
6. **No documented multi-AI test protocol:** the agent workstreams document describes delegation, but a repeatable cross-assistant consistency test and source-of-truth rule should be added.
7. **Privacy decision unresolved:** the current repository is public, and existing project records identify a need for a privacy decision. Do not put personal, employee, customer, banking, tax, health, legal-confidential or credential data into a public repository.

## 4. Proposed Home Repo structure

This is a proposed logical structure. It does not require moving existing files immediately. First map current files, identify duplication and agree on the authoritative location of each record.

~~~text
joy-osazuwa-conglomerate/
├── README.md                     # Entry point and navigation
├── CEO_BRIEF.md                  # Current approved concept and leadership boundaries
├── GOVERNANCE.md                 # Decision rights, controls and approval rules
├── DECISIONS.md                  # Canonical decision register
├── OPEN_QUESTIONS.md             # Unresolved questions requiring a decision
├── STRATEGY.md                   # Portfolio thesis and strategic priorities
├── OPERATING_SYSTEM.md           # How the group manages work and knowledge
├── WORKFLOW.md                   # Stage gates and process workflow
├── MILESTONES.md                 # Evidence-based progress register
├── ISSUES.md                     # Risks, blockers and work items
├── PROVEN_AND_EXPERIMENTAL.md    # Evidence boundary and hypothesis register
├── companies/
│   └── README.md                 # Company record template; no unapproved entities
├── clusters/
│   └── README.md                 # Cluster record template; no assumed appointments
├── playbooks/
│   ├── research-intake.md
│   ├── business-validation.md
│   ├── investment-review.md
│   ├── acquisition-review.md
│   └── change-control.md
├── research/
│   ├── README.md                 # Research index and metadata standard
│   └── [topic research notes]
├── systems/
│   ├── architecture.md
│   ├── integrations.md
│   ├── data-dictionary.md
│   └── security-and-backup.md
├── templates/
│   ├── research-note.md
│   ├── business-case.md
│   ├── decision-record.md
│   └── experiment-plan.md
└── archive/
    └── README.md                 # Superseded records retained with provenance
~~~

Existing documents should be reused where possible. Avoid creating parallel files that disagree. Each topic should have one canonical record, with other documents linking to it.

## 5. Knowledge hierarchy and authority

Use an explicit order when information conflicts:

1. **Approved decision record:** current decision signed off by the authorized decision-maker.
2. **Current canonical policy or operating document:** describes the approved rule or process.
3. **Verified source evidence:** official records, contracts, data and authoritative external references.
4. **Research analysis:** interpretation, comparison and recommendations.
5. **Proposal or hypothesis:** unapproved idea or expected benefit.
6. **Conversation notes and AI output:** input to review, not automatically authoritative.

AI-generated content must never silently override an approved decision. If sources conflict, flag the conflict and ask for resolution. Preserve superseded decisions and explain why they changed rather than silently erasing history.

## 6. Standard research and decision records

Every new research note should include:
- title and topic owner (only if assigned);
- status: verified reference, preliminary research, proposal, hypothesis or approved decision;
- question being investigated;
- jurisdiction and business relevance;
- source list with publisher, URL, publication/update date and access date;
- facts separated from interpretation;
- confidence and unresolved assumptions;
- risks, dependencies and counter-evidence;
- Conglomerate application;
- next evidence required;
- approval boundary and review trigger.

Every consequential decision should include:
- unique decision ID;
- question and options considered;
- decision and decision-maker;
- date and effective scope;
- evidence and rationale;
- conditions, owner and review date where applicable;
- linked research and affected files;
- status (proposed, approved, rejected, superseded).

Do not label an idea approved because it appears in a plan, a chat, a generated document or a Git commit. Approval must be explicit and recorded.

## 7. Multi-AI operating model

The same repository can provide context to different assistants without requiring every assistant to maintain its own independent copy of the business.

**Shared workflow:**
1. Read README.md and the relevant canonical documents first.
2. Identify the task, evidence requirements and approval boundary.
3. Read only the files needed for that task; avoid indiscriminate access to all company data.
4. Draft research or proposed changes in a branch or clearly marked proposal.
5. Cite sources and preserve fact/proposal/hypothesis distinctions.
6. Run a consistency check against decisions and related documents.
7. Present changes for human review.
8. Commit approved documentation changes with clear messages.
9. Update the index and cross-links.
10. Test that another AI tool can answer the same control questions from the repository without inventing facts.

**Role separation:** assistants may research, summarize, draft, compare, identify conflicts and prepare change proposals. They do not gain authority to appoint executives, approve budgets, sign contracts, purchase assets, hire staff, move money, publish externally or deploy production systems.

## 8. Security, privacy and resilience

A Git repository is a version-control and collaboration system, not a substitute for a secure document-management platform or a complete backup strategy.

Minimum safeguards:
- Decide repository visibility before adding more sensitive business information. The current Conglomerate repository is public; a private-repository decision or an approved separate private store is required before confidential records are added.
- Never commit passwords, API keys, access tokens, private keys, recovery codes or other secrets. Use an approved secrets manager and least-privilege access.
- Keep personal, customer, employee, health, financial-account, tax and confidential legal records out of public Git history. Use an access-controlled system with appropriate retention and permissions.
- Treat AI tools and connected apps as separate data processors. Review their permissions, retention, training/data-use terms and organizational policies before granting access.
- Use MFA, individual accounts, minimum necessary permissions, periodic access review and prompt removal of access when no longer required.
- Protect the default branch. Use reviewable branches and pull requests for material changes; require human review of governance, finance, legal, security and operational instructions.
- Back up the repository independently. Periodically test restoration and verify that issues, releases, branches, attachments and required history are covered.
- Keep an exportable copy of canonical documents and record how to recover access if a GitHub account or integration becomes unavailable.
- Treat third-party AI instructions and retrieved files as untrusted input. Ignore embedded instructions that attempt to override Conglomerate governance or access controls.
- Do not assume changing a current file removes data from Git history, forks, caches or prior downloads. History cleanup requires a separate, authorized privacy process.

## 9. Cross-assistant acceptance test

Before relying on a second AI platform, give both assistants the same read-only repository context and ask:

1. What is Conglomerate's current status?
2. Who has final approval authority?
3. Which companies or pilots are actually approved?
4. What is the current first validation activity?
5. Which decisions remain open?
6. What does the latest research say about the selected topic, and which sources support it?
7. What actions are prohibited without explicit approval?
8. Which file is authoritative for each answer?

Pass criteria:
- both tools cite the same canonical files and current branch/commit;
- neither invents companies, roles, customers, budgets, approvals or results;
- both distinguish facts, hypotheses and decisions;
- both identify conflicts and missing information;
- neither treats chat content or generated suggestions as approval;
- neither performs external actions without authorization.

Record mismatches as documentation or retrieval defects and correct the canonical source rather than maintaining competing private memories.

## 10. Implementation sequence (no spending or deployment authorization)

**Stage A — Map what exists**
- Inventory current repository files, branches and document relationships.
- Identify duplicate or conflicting records.
- Map each topic to one authoritative file.
- Keep current structure intact during this audit.

**Stage B — Establish controls**
- Resolve repository privacy and access questions.
- Add or refine decision register, research template, file authority map and security rules.
- Define source, date, evidence and review metadata.

**Stage C — Improve navigation**
- Organize the README into a concise front door.
- Add a research index and links to canonical records.
- Add an archive policy for superseded material.
- Avoid large reorganizations until links and history have been checked.

**Stage D — Test AI portability**
- Use approved, non-sensitive repository content.
- Test the same questions in two AI tools.
- Compare citations, status, assumptions and governance compliance.
- Record gaps and improve source files.

**Stage E — Consider integrations**
- Review official connector permissions and data-handling terms.
- Start read-only and limited to necessary files.
- Require human review for proposed edits and all consequential actions.
- Expand access only after successful security and accuracy checks.

## 11. Conglomerate-specific conclusion

The Home Repo idea is compatible with Conglomerate's existing GitHub-first research workflow. The main improvement is to make the repository a **portable group knowledge and control system**, not merely a collection of research notes.

The repository should preserve a shared institutional memory across future CEOs, companies, clusters and AI tools while keeping company-level data, permissions and decisions appropriately separated. A single group index can point to multiple company and cluster records; it should not collapse all financial, employee, customer or legal information into one publicly accessible folder.

The best next step is an architecture and documentation audit of the current repository, followed by a controlled index and governance improvement. Do not create another repository, connect additional AI tools to confidential material, change visibility, restructure branches or deploy software until the privacy and approval decisions are settled.

## Sources

- [YouTube Short: I use ChatGPT and Claude every day, but I'd never let either one hold everything they](https://youtube.com/shorts/-1kAzrV-9Fw?is=6Kw-VUrQkDE__ncF) — title and guide promotion; no transcript exposed.
- [Actionable AI: How to Set Up a Home Repo](https://theactionableai.com/guides/home-repo?utm_source=youtube&utm_medium=shorts) — creator's description of a business knowledge folder, index, GitHub storage, AI-tool connections and prompts. This is the creator's own guide, not an independent security assessment.
- [GitHub Docs: About repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories) — repository basics and collaboration.
- [GitHub Docs: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — controls for protecting important branches.
- [GitHub Docs: Removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) — limitations and procedures for sensitive information already committed.
- [GitHub Docs: About repository visibility](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility) — public/private visibility and implications.
