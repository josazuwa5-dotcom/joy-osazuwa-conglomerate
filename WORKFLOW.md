# Joy Osazuwa Conglomerate — Operating Workflow

> **Status: proposed framework.** Businesses, goals, projects, and role assignments below are draft proposals for CEO review. No roles are assigned; names are not mapped to role areas until the CEO confirms. Figures are placeholders to be replaced with real targets.

## 1. Ecosystem overview

```mermaid
flowchart LR
    HQ[Group HQ / Shared Services<br/>Capital · Legal · Brand · Data · Talent]
    AG[Agri-Food] --> LG[Logistics & Distribution]
    LG --> RT[Retail & Wholesale]
    AG --> HS[Hospitality]
    EN[Clean Energy] --> AG
    EN --> LG
    EN --> HS
    DC[Digital Commerce & Payments] --> RT
    RT --> DC
    HS --> DC
    RT -- demand data --> AG
    HQ --- AG & LG & RT & HS & EN & DC
```

Revenue loop: Agri-Food produces → Logistics moves → Retail/Hospitality sells → Digital Commerce captures payments and data → profits and data fund Energy and Agri-Food expansion.

## 2. Business portfolio

| # | Business unit | Goal (12–24 months) | Flagship projects | Feeds / is fed by | KPIs |
|---|---|---|---|---|---|
| 1 | **Agri-Food** | Reliable, traceable supply for the network | Pilot farm partnerships; processing & cold storage; brand of packaged foods | Feeds Logistics, Retail, Hospitality; fed by Energy and Retail demand data | Yield, cost/unit, % supply sold in-network |
| 2 | **Logistics & Distribution** | Low-cost, dependable movement of goods for all units | Shared fleet & routing; warehouse hub; last-mile delivery | Serves all units; fed by Energy | On-time %, cost/km, utilization |
| 3 | **Retail & Wholesale** | Primary sales channel and demand-signal source | Flagship store/marketplace stalls; wholesale accounts; private-label range | Fed by Agri-Food, Logistics; feeds Digital Commerce | Sales, margin, repeat rate |
| 4 | **Hospitality** | Anchor customer for food and brand showcase | Restaurant/lounge pilot; catering; events venue | Fed by Agri-Food, Energy; feeds Digital Commerce | Occupancy, RevPAR, % in-network sourcing |
| 5 | **Clean Energy** | Cut energy cost and downtime across units | Solar + storage at hubs, farms, venues; energy-as-a-service | Feeds all units | kWh cost, uptime, CO₂ avoided |
| 6 | **Digital Commerce & Payments** | One customer/payment layer that keeps revenue in the network | E-commerce site; loyalty program; wallet/payment integration; analytics | Fed by Retail, Hospitality; feeds all with data | GMV, active customers, retention |
| HQ | **Group Shared Services** | Capital discipline and common standards | Treasury & capital allocation; legal/compliance; brand; shared data platform | Serves all | Cost-to-serve, audit findings, capital ROI |

## 3. Stage-gated project workflow

```mermaid
flowchart TD
    A[1. Idea / opportunity] --> B[2. Business case & cluster fit]
    B --> C{3. Investment Committee gate}
    C -- reject / revise --> B
    C -- approve --> D[4. Plan: scope, budget, owners, risks]
    D --> E[5. Pilot]
    E --> F{6. Pilot review gate}
    F -- fix / stop --> D
    F -- scale --> G[7. Roll-out & integrate with other units]
    G --> H[8. Operate & report]
    H --> I[9. Review, learn, reallocate capital]
    I --> A
```

| Gate | Entry criteria | Decision owner |
|---|---|---|
| G1 Investment Committee | Business case, cross-unit synergy, budget, risk register | CEO (with C-suite input) |
| G2 Pilot review | Pilot KPIs met, unit economics positive, compliance clear | CEO + Finance + Operations |
| G3 Scale-up | Funding secured, owner named, integration plan | CEO |

## 4. Governance rhythm

| Cadence | Forum | Output |
|---|---|---|
| Weekly | Unit operating review | Blockers, KPIs, cross-unit requests |
| Monthly | Group performance & capital review | Dashboard, variance, reallocations |
| Quarterly | Investment Committee + risk review | Gate decisions, portfolio re-prioritization |
| Annually | Strategy offsite | Goals, budgets, leadership review |

Decision rules: spend above a CEO-set threshold needs G1 approval; inter-company trades use agreed transfer pricing; one named Accountable owner per deliverable.

## 5. RACI matrix

Columns are the proposed role areas from `CEO_BRIEF.md` (not individuals). **R** Responsible · **A** Accountable (one per row) · **C** Consulted · **I** Informed.

| Activity | CEO | Operations | Finance | Strategy | Brand & Growth | Risk / Compliance / Partnerships | Projects / Infrastructure / Execution | Unit GMs |
|---|---|---|---|---|---|---|---|---|
| Set group vision & priorities | A | C | C | R | C | C | I | I |
| Choose first business cluster | A | C | C | R | C | C | C | I |
| Annual budget & capital allocation | A | C | R | C | I | C | I | C |
| Business case for new project | I | C | C | R | C | C | C | A |
| Investment Committee gate (G1) | A | C | R | R | I | C | I | I |
| Project planning & delivery | I | C | C | I | I | C | A | R |
| Pilot execution | I | R | C | I | C | C | C | A |
| Pilot review (G2) | A | R | R | C | C | C | C | C |
| Day-to-day unit operations | I | A | C | I | I | C | C | R |
| Inter-company contracts & transfer pricing | I | C | A | C | I | R | I | C |
| Shared logistics & energy services | I | A | C | I | I | C | R | C |
| Brand, marketing & customer loyalty | C | I | C | C | A | C | I | R |
| Legal, licensing & regulatory compliance | I | C | C | I | I | A | C | R |
| Partnerships (suppliers, banks, govt) | C | C | C | C | C | A | R | I |
| Financial reporting & audit | I | C | A | I | I | R | I | R |
| Enterprise risk management | C | R | C | C | I | A | C | R |
| Data platform & KPI dashboard | I | C | C | R | C | C | A | R |
| Talent, hiring & leadership development | A | R | C | C | C | C | I | R |
| Monthly performance review | A | R | R | C | C | C | C | R |
| Role assignments to C-suite | A | I | I | I | I | I | I | I |

### Business unit × role-area involvement

| Unit | Operations | Finance | Strategy | Brand & Growth | Risk / Compliance | Projects / Infra |
|---|---|---|---|---|---|---|
| Agri-Food | R | C | C | C | R | C |
| Logistics | A | C | I | I | C | R |
| Retail & Wholesale | R | C | C | A | C | I |
| Hospitality | R | C | I | A | R | C |
| Clean Energy | C | C | C | I | R | A |
| Digital Commerce | C | R | C | A | R | R |

## 6. Phased roadmap

| Phase | Timing | Focus | Exit criteria |
|---|---|---|---|
| 0. Direction | Month 0–1 | CEO picks priority (profit capture / ecosystem value / balanced) and first cluster; collect role preferences | CEO decisions and role assignments recorded |
| 1. Foundation | Month 1–4 | Legal entity structure, banking, brand, shared services, KPI dashboard | Entities registered, budget approved |
| 2. Pilot cluster | Month 4–12 | Launch 2–3 linked units (e.g. Agri-Food + Logistics + Retail) | G2 pilot gate passed |
| 3. Scale | Month 12–24 | Add Hospitality, Energy, Digital Commerce; internal trading at scale | In-network revenue share target met |
| 4. Optimize | Month 24+ | Capital reallocation, new clusters, possible external funding | Sustained group profitability |

## 7. Risks and mitigations

| Risk | Mitigation | Owner (R) |
|---|---|---|
| Over-diversification | Cluster-led gating; pilot before scale | Strategy |
| Cash-flow strain across units | Group treasury, reserve policy | Finance |
| Related-party / transfer-pricing issues | Written contracts, audited arm's-length pricing | Compliance |
| Unclear ownership | Single A per RACI row; named unit GMs | CEO |
| Regulatory/licensing gaps by sector | Compliance checklist per unit before launch | Compliance |
| Key-person dependence | Documented processes, deputies | Operations |

## 8. Open decisions for the CEO
1. Priority: profit capture, ecosystem value, or balanced growth.
2. First business cluster and pilot units.
3. Confirm or change the six units and their goals above.
4. Role-area assignments for each C-suite member (fills the RACI columns with names).
5. Capital-approval threshold and group legal structure.
