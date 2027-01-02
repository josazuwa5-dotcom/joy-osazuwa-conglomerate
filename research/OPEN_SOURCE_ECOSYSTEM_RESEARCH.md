# Open-source ecosystem research for Conglomerate

**Status:** Initial research register; candidates require deeper technical, legal, security and operational due diligence before adoption.  
**Project status:** Conglomerate remains a concept-stage proposal. This research does not authorize incorporation, hiring, spending, purchases, contracts, deployments, customer commitments, pilots or launches. Joy retains final approval.

## Purpose

Identify proven software and reusable operating patterns for building, managing, growing, maintaining and governing a portfolio of interconnected businesses. The target is a modular group operating system: shared capabilities where they create measurable value, with independent company-level accountability and financial visibility.

Do not build a large software stack before validated operating needs exist. Prefer configuring and integrating mature products over copying entire codebases. Keep the existing Conglomerate website and strategy repository lightweight until a real operating requirement justifies a production platform.

## Research method and evidence labels

Every candidate must be classified as:
- **Verified fact:** supported by current repository documentation, licence files, release history or official project documentation.
- **Preliminary finding:** visible in a README or search result but not yet independently validated.
- **Project hypothesis:** a possible Conglomerate use case, not an approved decision.
- **Decision required:** requires Joy's approval or legal/accounting/security review.

For each candidate, record: official repository; purpose; modules; deployment model; integrations/API; licence and commercial-use restrictions; security posture; maintenance/release activity; community/support; infrastructure and operating costs; data portability; Canadian fit; multi-company support; implementation effort; risks; and a go/no-go recommendation.

## Initial candidate register

These are research candidates, not endorsements or selected vendors. Search results and README reviews are an initial screen only.

| Capability | Candidate | Preliminary relevance | Important qualification |
|---|---|---|---|
| Integrated ERP | [ERPNext](https://github.com/frappe/erpnext) | Accounting, orders, stock, manufacturing, projects and assets; potential shared operational backbone | Verify current licence, deployment, Canadian tax/payroll/localization and multi-company design before selection |
| ERP framework / HR | [Frappe Framework](https://github.com/frappe/frappe) and [Frappe HRMS](https://github.com/frappe/hrms) | Extensible business apps; employee lifecycle, leave, attendance, payroll and performance | Check app/framework version compatibility, licence obligations, payroll jurisdiction and hosting costs |
| Broad ERP suite | [Odoo Community](https://github.com/odoo/odoo) | CRM, website, e-commerce, warehouse, projects, accounting, POS, HR and manufacturing apps | Community and Enterprise feature/licence boundaries must be mapped; validate Canadian accounting and payroll requirements |
| Enterprise process platform | [Apache OFBiz](https://github.com/apache/ofbiz-framework) | ERP foundation and broad business services | Significant implementation and technical-operating burden; assess fit against simpler options |
| Workflow orchestration | [Kestra](https://github.com/kestra-io/kestra) | Versioned, scheduled and event-driven workflows; retries, branching, subflows and AI workflow support | Verify edition boundaries, operating model, security controls and licence for intended use |
| Workflow automation | [n8n](https://github.com/n8n-io/n8n) | Large integration ecosystem and human-approved multi-step workflows | **Not OSI open source**: Sustainable Use License / Enterprise License; assess restrictions before commercial embedding |
| Business intelligence | [Metabase](https://github.com/metabase/metabase) | Dashboards, business questions, alerts and embedded analytics | Open-source edition is AGPL; commercial editions have separate terms; review data permissions and licence obligations |
| AI agent framework candidates | [AgenticGoKit](https://github.com/AgenticGoKit/AgenticGoKit), [AgentOS](https://github.com/framerslab/agentos) | Potential agent orchestration building blocks | Preliminary search only; compare maturity, tool permissions, tracing, human approval, security and licence before use |

### Initial source observations

- ERPNext's README describes accounting, order management, manufacturing, asset management and projects, and identifies Frappe Framework as its foundation.
- Frappe HRMS' README describes employee lifecycle, leave/attendance, expenses, performance, payroll and taxation.
- Odoo's README describes a suite of integrated business apps spanning CRM, website, e-commerce, inventory, projects, billing/accounting, POS, HR, marketing and manufacturing.
- Apache OFBiz describes itself as an ERP system with libraries, entities, services and features for business operations; its README identifies Apache License 2.0.
- Kestra's README describes event-driven orchestration for data, AI and infrastructure workflows, including scheduled/event triggers, retries, subflows and Git integration.
- n8n's README explicitly identifies its Sustainable Use License and Enterprise License. Treat it as source-available/fair-code, not OSI open source.
- Metabase's README distinguishes AGPL-licensed open-source code from commercially licensed editions.

These descriptions are vendor/project claims, not independent proof of quality, security, total cost or suitability.

## Business capability map

Research and design systems around capabilities, not around software brands.

1. **Group governance:** ownership register, board/CEO decisions, delegations, policy library, risk register, conflicts and related-party controls.
2. **Company lifecycle:** opportunity intake, feasibility, incorporation checklist, launch gates, operating reviews, restructuring, sale and closure.
3. **Strategy and portfolio:** sector thesis, market research, portfolio map, business cases, dependencies, scenario planning and capital allocation.
4. **Finance and control:** chart of accounts, budgets, cash flow, AP/AR, tax, payroll interfaces, intercompany balances, consolidation, audit trails and fraud controls.
5. **Commercial engine:** CRM, lead pipeline, quotes, contracts, customer service, sales forecasting, marketing consent and retention.
6. **People operations:** role design, recruitment, onboarding, training, time/attendance, performance, compensation and offboarding.
7. **Delivery and operations:** SOPs, project delivery, service-level agreements, quality, procurement, suppliers, scheduling and incident handling.
8. **Assets and facilities:** land/property due diligence, leases, equipment, vehicles, preventive maintenance, utilities, insurance and lifecycle cost.
9. **Supply and production:** sourcing, inventory, warehousing, traceability, manufacturing, food safety where relevant, logistics and distribution.
10. **Digital commerce and IP:** websites, e-commerce, publishing, KDP research, content rights, subscriptions, affiliate operations and institutional sales.
11. **Technology operations:** identity/access, integrations, data architecture, backups, monitoring, change management, cybersecurity and disaster recovery.
12. **Research and innovation:** competitor monitoring, customer discovery, experiments, product development, technology scouting and lessons learned.
13. **Growth:** partnerships, franchises, licensing, acquisitions, new geographies and new channels, each behind its own evidence and approval gate.
14. **Compliance and risk:** Canadian federal/provincial obligations, privacy, employment, tax, sector permits, insurance, safety and records retention.

## Conglomerate operating architecture (proposed)

### Group layer
- Portfolio strategy, ownership and governance.
- Group-wide policies, minimum controls, risk appetite and capital allocation.
- Shared-service catalogue and service-level agreements.
- Consolidated management reporting and intercompany transaction policy.

### Business ecosystem / cluster layer
- A cluster CEO or accountable lead only when appointed by Joy.
- Cluster-level plans, shared services and cross-company opportunities.
- Explicit delegation limits and reporting cadence.

### Company layer
- Separate legal-entity identity where applicable, company-level accounts, contracts, licences, bank controls, customers, suppliers, staff and operating KPIs.
- Standalone profitability and cash-flow visibility.
- No assumption that every business opportunity needs a separate corporation.

### Shared services layer
Potential services include finance operations, bookkeeping, HR administration, procurement, marketing, IT, data/research, facilities, maintenance, logistics and legal/compliance coordination. Shared services must be priced transparently, benchmarked against external providers and governed by service-level agreements. Internal demand is not free revenue and must not conceal weak unit economics.

### Technology layer
- Begin with a documented source-of-truth and a small set of systems.
- Use APIs and exportable data; avoid unnecessary lock-in.
- Apply least privilege, MFA, audit logs, backups and environment separation.
- Require human approval for money movement, contracts, hiring, publishing, external communications and production changes.
- Separate experimental AI agents from systems of record; agents may draft, research, reconcile and recommend, but may not exceed explicit permissions.

## Evaluation scorecard

Score each dimension 0–5, with evidence and confidence recorded separately:
- Functional coverage (15%)
- Fit for multi-company / multi-entity operations (15%)
- Security, privacy and auditability (15%)
- Licence and commercial-use clarity (10%)
- Integration/API and data portability (10%)
- Maintenance and community health (10%)
- Canadian jurisdiction/localization fit (10%)
- Total cost and operating burden (10%)
- Accessibility and usability (5%)

Do not let a high weighted score override a licence, security, legal or critical functional blocker. Record unknowns as unknown, not zero-risk.

## Staged implementation gates

### Gate 0 — Discovery (current)
- Confirm actual business workflows and first validated use case.
- Map existing tools, records, roles and approval rights.
- Maintain $0 spending as the default unless Joy approves otherwise.
- Do not deploy production systems or enter paid plans.

### Gate 1 — Architecture and shortlist
- Complete technical and licence review of 2–3 candidates per capability.
- Define minimum data model: group, cluster, company, legal entity, people, assets, customers, suppliers, projects, transactions and approvals.
- Decide what remains in GitHub documentation versus what belongs in a real ERP/CRM.

### Gate 2 — Sandbox proof
- Use synthetic or non-sensitive data.
- Test role permissions, multi-company separation, audit trails, exports, backup/restore, API access and approval gates.
- No live payroll, bank, customer or employee data until privacy/security review and explicit approval.

### Gate 3 — Limited pilot (requires separate approval)
- One use case, accountable owner, scope, success metric, time window, cost ceiling and stop rule.
- Test integration and rollback before expanding.
- Review standalone economics and operational impact.

### Gate 4 — Controlled rollout
- Expand only after evidence review.
- Train users, publish SOPs, assign system owners and establish support/maintenance routines.
- Add companies or modules incrementally.

### Gate 5 — Continuous improvement
- Quarterly portfolio and vendor review.
- Monthly access, backup, patch and incident checks.
- Annual licence, privacy, disaster-recovery and business-continuity review.
- Retire unused systems and export data before ending services.

## Research backlog

- [ ] Verify licences from each candidate's current LICENSE / COPYING files and any edition-specific terms.
- [ ] Review release cadence, security policy, vulnerability response and open critical issues.
- [ ] Compare ERPNext, Odoo Community and Apache OFBiz against a realistic multi-company scenario.
- [ ] Evaluate Canadian accounting, GST/HST/PST, payroll, privacy and records requirements with qualified Canadian professionals.
- [ ] Compare workflow orchestration options, including Kestra and n8n's fair-code restrictions.
- [ ] Review CRM alternatives separately rather than assuming an ERP's CRM is sufficient.
- [ ] Research inventory, procurement, warehouse, maintenance, fleet and facilities platforms.
- [ ] Research project/portfolio management, document management, identity, backup, monitoring and cybersecurity tools.
- [ ] Evaluate AI agent frameworks for scoped permissions, auditability, human approval, prompt-injection resistance and data isolation.
- [ ] Produce a source-backed shortlist and recommend configure / integrate / build / defer for each capability.
- [ ] Identify and evaluate the repository demonstrated in the supplied YouTube Short once its repository name or URL is confirmed.

## Decision boundaries

No software is selected for production by this register. No purchase, subscription, deployment, integration with live systems, data migration, company formation, acquisition, hiring, contract or customer commitment is authorized. Joy must approve each consequential implementation decision after reviewing evidence.
