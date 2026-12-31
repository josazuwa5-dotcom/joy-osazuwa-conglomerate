# Forward-Deployed Problem Solving: Build the Outcome, Not Just the Request

**Status:** Research and operating-method proposal. This note does not authorize hiring, software purchases, customer commitments, pilots, deployment or spending.

## Source and evidence boundary

Video: [FDEs don't build what they ask for. Why?](https://youtube.com/shorts/EQCYKs9ws9k?is=qWQ3GQH3ncUNSc-v).

The accessible YouTube page exposes only the title and a short description. It does not provide a verified transcript, creator identity or enough detail to attribute a complete framework to the speaker. The analysis below uses the title as a prompt and corroborates the general Forward Deployed Engineer (FDE) concept with independent role descriptions and business-research guidance.

## Executive finding

A customer request is evidence of a stated preference, not necessarily a complete specification of the problem. The useful FDE practice is to work close to the people doing the work, understand their actual workflow and constraints, identify the outcome that matters, then design, build, test and deploy the smallest practical solution. Repeated patterns should be converted into reusable capabilities rather than rebuilding one-off custom solutions indefinitely.

Current FDE role descriptions emphasize customer workflow discovery, translating ambiguous needs into technical plans, building integrations or features, testing in real environments, owning delivery and feeding recurring needs back into reusable product capabilities. The exact balance of engineering, consulting, implementation and customer success varies by employer and is still an evolving role. Sources include current role descriptions from [General Magic](https://generalmagic.inc/careers/fde), [DepthFirst](https://depthfirst.com/careers/forward-deployed-engineer-f97d69e7), and McKinsey's FDE explainer.

## The request-to-outcome method

1. **Capture the request without treating it as the solution.** Record the customer's exact words, who requested it, what they believe will improve, and what evidence supports the request.
2. **Observe the real workflow.** Follow the process from trigger to completion. Identify people, handoffs, tools, wait times, rework, failure points, exceptions and constraints.
3. **Define the underlying problem.** State the affected user, situation, frequency, consequence and current workaround. Separate symptoms from root causes; do not assume every inconvenience warrants a new product.
4. **Set a measurable outcome.** Examples include shorter cycle time, fewer errors, lower total cost, improved availability, higher first-time completion or better customer retention. Record baseline and target before building.
5. **Compare solution paths.** The best answer may be a process change, training, clearer instructions, a supplier change, a service redesign, an integration, existing software configuration or new software. Do not default to AI or custom code.
6. **Prototype narrowly.** Use the smallest low-risk test that can disprove the key assumption. Define test users, data permissions, success criteria, owner, time window, spending cap and stop rule.
7. **Test in the real operating context.** Check usability, edge cases, reliability, security, privacy, accessibility, compliance, total cost and the effect on staff workload.
8. **Deploy only after approval.** A prototype is not production authorization. Document rollback, monitoring, support, training and accountability.
9. **Generalize carefully.** Compare findings across customers or operating units. Turn repeated needs into standard procedures, reusable integrations, shared services or product features only when commonality is evidenced.
10. **Feed learning back into the group.** Record the original request, actual problem, chosen intervention, outcome data, costs, failure modes and whether the capability can serve other portfolio companies.

## Why not simply build what was asked?

- The requester may describe a preferred feature rather than the underlying operational obstacle.
- The request may represent one person's experience, not a recurring or commercially material need.
- The apparent issue may be caused by policy, incentives, training, data quality, supplier performance or an upstream process.
- A custom solution can increase maintenance, integration, cybersecurity, privacy and support burden.
- A solution that works in one site may fail elsewhere because of different workflows, regulations, equipment, volumes or customer expectations.

This does not mean ignoring customer instructions. Confirm the problem interpretation with the requester and affected users, explain trade-offs, and obtain approval before changing scope or workflow.

## Conglomerate operating model: field discovery across portfolio companies

This approach can become a shared group capability, not only a software-engineering job.

- **Customer-facing discovery:** interview customers and frontline staff; observe actual service journeys and lost-demand points.
- **Operations discovery:** examine queues, downtime, scheduling, procurement, inventory, maintenance, delivery, waste, quality and handoffs.
- **Commercial discovery:** establish who pays, what outcome they value, existing alternatives, price sensitivity and repeat-purchase behaviour.
- **Technical discovery:** map current systems, data, access permissions, integrations, reliability and security constraints.
- **Solution delivery:** combine people, process, equipment, software and suppliers; use custom technology only where it is justified.
- **Reusable capability design:** identify what can be standardized across companies and what must remain local.

The FDE role should not become a mandate to centralize every decision. A group-level team can develop methods and shared tools while local operators retain accountability for their customers, safety, compliance and daily operations.

## Applying the method to current Conglomerate research

### First food and logistics validation

The current repository's first validation already follows this logic. Do not assume a restaurant needs a new ordering app or that a grower needs a marketplace. First establish the restaurant's actual product, quantity, quality, frequency, delivery window, current buying method and payment terms; then obtain a matching grower quote and delivery quote. Compare variable costs and unknowns before proposing a next step.

Questions for discovery:
- What is the buyer trying to achieve, and what is the current workaround?
- Where does the current process fail: supply consistency, quality, price, timing, minimum order, payment terms, storage or delivery?
- Which failure is frequent and costly enough to justify change?
- Would a process or supplier improvement solve it without building software?
- Does the proposed arrangement work economically for buyer, grower and delivery provider independently?

### Wiseheart and other interconnected service concepts

For proposed laundromat, car wash, fuel station, mart, shopping complex and home-care concepts, do not begin by assuming an app, membership, shared loyalty system or automated platform is the answer. Observe the distinct user journeys and operational bottlenecks in each proposed service. Automation should be justified by measurable throughput, labour, quality, safety or customer-experience improvement. A shared platform is worth considering only after real workflows and common requirements are identified.

### Cross-portfolio reusable solutions

A repeated need such as maintenance scheduling, procurement controls, customer communication, appointment handling, inventory visibility or compliance records may justify a group-level playbook or shared tool. Verify that workflows and legal requirements are sufficiently similar. Avoid forced standardization where it damages local service quality or creates unnecessary central overhead.

## Evidence and scorecard

Every discovery record should distinguish:
- **Observed fact:** directly witnessed or documented, with date and source.
- **Customer statement:** reported by a person, attributed by role where appropriate.
- **Interpretation:** a proposed explanation of the problem.
- **Hypothesis:** a testable claim not yet demonstrated.
- **Decision:** an explicitly approved action and its approver.

Suggested measures, selected to fit the problem:
- frequency and volume of the problem;
- time per transaction and total cycle time;
- error, rework, complaint or failure rate;
- customer conversion, retention and repeat purchase;
- downtime, utilization, throughput and on-time completion;
- variable cost, contribution margin and total cost to serve;
- staff adoption, training burden and support incidents;
- solution reliability, security events and rollback frequency.

Do not report projected savings as realized savings. Establish the baseline, measurement method, period and counterfactual before claiming impact.

## Approval and safety gates

- Discovery conversations and desk research must respect consent, privacy and applicable workplace rules.
- Do not collect unnecessary personal, employee, customer or health information. Use aggregate or de-identified data where possible.
- Do not connect to production systems, upload sensitive records to AI tools, or deploy automation without explicit authorization and appropriate access controls.
- No paid prototype, software subscription, equipment purchase, hiring, customer promise, pilot or production deployment without Joy's explicit approval.
- Any proposed test must identify an accountable owner, affected users, scope, success metric, baseline, time window, spending cap (including $0), data controls and stop/rollback rule.
- Human review remains necessary for high-impact decisions and regulated or safety-critical workflows.

## Sources

- [General Magic — Forward Deployed Engineer role](https://generalmagic.inc/careers/fde): customer workflow discovery, ambiguous requirements, AI workflow implementation, integrations, deployment and iteration.
- [DepthFirst — Forward Deployed Engineer role](https://depthfirst.com/careers/forward-deployed-engineer-f97d69e7): customer needs, workflow discovery, technical solutions and reusable product improvements.
- [McKinsey — What is a Forward-Deployed Engineer?](https://www.youtube.com/watch?v=g0xspPbCUDw): FDEs embedded with customers to adapt technology to specific business problems and workflows.
- [Ontario — Conduct market research](https://www.ontario.ca/page/business/start/conduct-market-research): industry, target customer, competition, location and cost research.
- [Business Advisory Centre Durham — Market Research](https://www.bacd.ca/market-research/): define customer pain points, current alternatives and market gaps before committing resources.
- [Government of Canada Trade Commissioner Service — Planning your export strategy](https://www.tradecommissioner.gc.ca/en/step-by-step-guide-exporting/planning-export-strategy.html): combine desk research, customer/partner conversations and digital signals to validate demand and market needs.
- [Video supplied for this research](https://youtube.com/shorts/EQCYKs9ws9k?is=qWQ3GQH3ncUNSc-v): title and description only; no verified transcript available.

## Conclusion

Adopt a group-wide discipline of **discover the work, define the outcome, test the smallest solution, and reuse what proves repeatable**. The customer request starts the investigation; it does not dictate the final design. The current restaurant/grower/delivery validation is the first practical place to apply this discipline, with no spending or pilot implied.
