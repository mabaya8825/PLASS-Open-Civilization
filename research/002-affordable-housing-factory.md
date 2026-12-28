# Research project 002 — The Affordable Housing Factory

Status: Concept and simulation; no supplier quotations, real factory, permitted prototype or production measurements have been obtained.  
PLASS Open Civilization · Founded by Michelle Abaya.

## Research question

Can a modular, standardized and safe manufacturing platform repeatedly deliver a four-bedroom, 1,400–1,600 sq ft family home (1,500 sq ft baseline) at lower complete installed cost, while providing fair working conditions and long-term repairability? The project tests the industrial strategy supporting [Research 001](001-four-bedroom-home.md).

Focus first on **structural, roof and envelope kits**, not fully finished volumetric homes. Develop compatible prefabricated kitchen/bathroom and mechanical/electrical/plumbing modules as separate research tracks; incorporate them into the factory scope only after design review, cost reconciliation and physical testing. Never count a factory kit as an occupiable house. A completed home needs an appropriate site, foundation, utilities, installation, finishes, safety testing, inspections and local approvals.

## Default model inputs (unverified assumptions)

| Input | Value |
|---|---:|
| Parallel production lines | 2 |
| Rated kit starts / line / shift | 5 |
| Operating shifts / workday | 1 |
| Workdays / year | 250 |
| Operating efficiency (excludes defects) (%) | 90 |
| Acceptance yield (%) | 97 |
| Installation crews | 40 |
| Homes completed / crew / year | 50 |
| Serviced, permitted lots / year | 2,000 |
| Firm orders / year | 2,000 |
| Materials / kit start ($) | 16,000 |
| Direct labor hours / kit start | 80 |
| Burdened labor cost / hour ($) | 30 |
| Other variable cost / start ($) | 800 |
| Annual fixed factory cost ($M) | 5 |
| One-time factory investment ($M) | 30 |
| Capital recovery period (years) | 10 |
| Direct productive hours / worker / year | 1,600 |
| Other direct home + lot costs ($) | 92,000 |
| Shared town capital / home ($) | 46,400 |

The rated daily output, efficiency, yield, installation rates, wages, direct labor productivity, factory capital and all home costs are adjustable hypotheses, not measured industrial performance or verified construction estimates. The fixed-cost allowance includes indirect labor, management, facilities operation, maintenance, insurance, utilities and other annual overhead; assess each cost with local evidence before making any investment decision. The hourly labor cost is an illustrative employer cost including benefits/payroll burden and is not a proposed employee pay rate; actual pay and benefits must comply with law and fair compensation practices.

## Model equations

- Rated starts = lines × rated starts per line per shift × shifts per day × annual workdays.
- Effective maximum starts = floor(rated starts × operating efficiency). Efficiency excludes defects.
- Accepted kit capacity = floor(effective maximum starts × acceptance yield).
- Site installation capacity = crews × completed homes per crew annually.
- Delivered homes = minimum(accepted kit capacity, site installation capacity, serviced/permitted lots, firm orders). This is an annual steady-state simplification, not a project schedule or a prediction of inspections/occupancy.
- Planned starts = ceiling(delivered homes / yield), limited by effective maximum starts. No production for unsold inventory is planned. The model charges all started kits, with no salvage or rework credit for rejects.
- Direct production labor hours = starts × hours per start; worker equivalents = ceiling(labor hours / annual productive hours per worker). The result excludes indirect employees, site crews and suppliers.
- Operating production cost = materials + direct labor (hours × burdened hourly cost) + other variable start costs + fixed annual factory costs.
- Annual capital allocation = one-time factory capital / recovery period (straight-line planning proxy, excluding financing, taxes, time value of money and residual value).
- Allocated factory cost per delivered kit = (operating production cost + annual capital allocation) / delivered homes; undefined at zero deliveries.
- Direct home + lot cost = allocated factory kit cost + remaining direct home + lot cost. Project 001's proposed $28,000 structural kit allocation is replaced with this calculated cost; $92,000 of other direct costs are left unchanged by default. Avoid double-counting onsite labor, transportation, finishes, installed systems and capital. If service pods shift scope into the factory, reduce or reallocate corresponding remaining site costs as appropriate.
- Full allocated town capital per home = direct home + lot cost + separately modeled $46,400 shared town capital and contingency from Research 001.

Initial factory investment is a real upfront cash need under the assumptions, distinct from annual cost allocation. Working capital, capital financing, ramp-up, inflation, insurance specifics, inventory, real logistics, taxes, order deposits, permit delays, maintenance events and operating losses are not modeled in detail. This is not a full income statement, cash flow statement or investment feasibility study.

### Default run (arithmetic scenario)

| Modeled output | Value |
|---|---:|
| Rated kit starts / year | 2,500 |
| Effective max starts | 2,250 |
| Accepted kit capacity | 2,182 |
| Completed homes capacity supported by sites, installers and orders | 2,000 |
| Planned starts | 2,062 |
| Non-delivered starts (yield / rounding) | 62 |
| Production worker equivalents (direct only) | 104 |
| Annual factory operating costs | $44,590,400 |
| Annual capital allocation | $3,000,000 |
| Total annual allocated factory cost | $47,590,400 |
| Allocated factory kit cost | $23,795.20 |
| Modeled home + lot (remaining $92k unchanged) | $115,795.20 |
| Modeled total incl. shared town capital | $162,195.20 |
| Initial factory investment | $30,000,000 |

The apparent $4,204.80 direct-cost savings relative to the $120k target is a hypothetical result from input assumptions, not a validated savings. At 500 orders with other assumptions unchanged, modeled kit cost rises to $35,814.40 and modeled direct home + lot cost rises to $127,814.40. With zero deliveries, annual fixed cost remains $5M and cost per kit is undefined.

## Research tracks

1. Product platform: repeatable structural and component interfaces, accessible services, replaceable parts, multiple regional configurations.
2. Production and automation: workcell design, tooling, downtime, worker training, guarding, real labor-hour and quality measurement; no assumption that robotics is always the lowest-cost option.
3. Service modules: kitchen, bathroom, and plumbing and electrical system integration under qualified design, installation, inspection and testing. Compare fully installed and long-term costs, not module price alone.
4. Materials and supply chain: fully cost material sourcing, supplier quality, throughput, procurement risks, waste and lifecycle performance.
5. Transport and site construction: handling, freight distance/size, permitted siting, foundation/site readiness, installation crews, utilities and final approvals.
6. Quality and maintenance: factory traceability, independent code/structural review, worker protections, qualified inspections, occupancy checks, resident feedback, repairability and warranty reserves.

## Validation stages

- Engineering and supplier research: compare conventional site-built control and comparable factory-kit scopes; obtain dated vendor quotes for materials, equipment, labor, freight and site costs. Assess plant demand, site, required permissions and business economics.
- One prototype: qualified design review and all approvals before any construction. Measure paid costs, installed scope, quality, energy use, maintenance access, and workforce safety.
- Ten-home pilot: demonstrate repeatability, design stability, training, site-ready lot delivery and safe equipment operation.
- 100-home phase: document actual production yields, bottlenecks, working capital requirements, quality controls, independent inspections and resident outcomes.
- Annual 2,000-home capacity: expand only when real orders, land, site installations, staffing, finances and required technical and regulatory approvals support it. Never scale a failed prototype simply to reach volume targets.

## Evidence and sources

- [HUD factory-built homes affordability case studies](https://www.huduser.gov/portal/sites/default/files/pdf/An-Exploratory-Study-of-Factory-Built-Homes-and-Their-Implications-for-Affordability-Final-Report.pdf): identifies opportunities from standardized production as well as logistics and financing constraints; case studies do not prove our cost scenario.
- [HUD Offsite Construction for Housing Research Roadmap](https://www.huduser.gov/portal/sites/default/files/pdf/Offsite-Construction-for-Housing-Research-Roadmap.pdf): product platforms, planning and coordination, business and capital needs, workforce and quality research.
- [NIST lean manufacturing case example](https://www.nist.gov/mep/successstories/2024/success-lean-process-implementation): illustrates why workflow, measurement and quality data matter in manufacturing; not a housing cost benchmark.
- [U.S. Census Manufactured Housing Survey](https://www.census.gov/programs-surveys/mhs/about.html): covers HUD-code manufactured homes; do not compare its shipment measures directly with structural kit output.

## Open contribution

Submit a GitHub issue with an identified manufacturing scope, research question, location/jurisdiction, dated evidence, quote exclusions, scenario inputs, real measurements, risks, test results, independent review, and source/license permissions. Include negative outcomes and document cost transfers such as donated land, subsidies or free labor. Keep private vendor information and personal data out of the public repository.

This document is an initial research model, not a factory design, certified building plan, financing offer or engineering advice.
