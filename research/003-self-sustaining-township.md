# Research project 003 — The self-sustaining affordable township

**Status:** public hypothesis and operational scenario, not a feasibility certification. 
**Research question:** Can a community of 2,000 four-bedroom homes support comfortable household budgets, schools, public services, affordable commercial leases, reliable utilities and enough livelihoods without recurring unfunded obligations?

## Financial boundary

- USD constant-dollar stabilized-year scenario for a hypothetical U.S. community. The Philippines is a separate research track requiring local prices, institutions, wages and planning requirements.
- 2,000 completed homes at $120,000 each plus $46,400 each in shared township capital (Project 001): $332.8M capital. $333.333M available is a scenario assumption, not funding in hand. Factory costs from Project 002 are not automatically added; the direct home price must be updated if a different construction method is tested.
- The home purchase price is assumed equal to direct construction cost, with shared capital financed separately. The capital ledger assumes full upfront funding and excludes housing-sale proceeds, finance, startup deficits, inflation, land-specific and environmental costs beyond the allowances.
- The public ledger separates school operations, other civic services, renewal reserve, collected household tax-equivalent payments and assumed external school aid. No automatic tax from sales, land appreciation or business transactions. The $600 charge is an experimental household payment, not a legally authorized tax.
- Utilities and commercial leases have distinct operating ledgers. Non-household utility payments are assumed included in their payers' operating costs. Commercial rent is not public tax revenue. Debt, full capital repayment and investor returns are excluded. No cross-subsidies are silently assumed.
- Household budget includes illustrative mortgage, taxes, insurance, repair reserve, utilities, food, transport, health/care, other expenses and savings. Mortgage uses the standard fixed-payment equation; terms are not loan offers. Representative income is conditional on actually securing paid work, not proof everyone earns it.

## Baseline numerical results

| Metric | Scenario output |
|---|---:|
| Occupied households (95%) | 1,900 |
| Residents (4/household) | 7,600 |
| Pupils (20% of residents) | 1,520 |
| Annual collected property-tax equivalent ($600/mo, 98% collection) | $13,406,400 |
| School operations ($17,619 per pupil) | $26,780,880 |
| Assumed outside school revenue (56.8% of cost) | $15,211,540 |
| Other public operations and reserve | $5,000,000 |
| Annual public operating deficit | $3,162,940 |
| Break-even monthly charge at same collection and aid, before affordability review | $741.56 |
| Household monthly budget | $2,758.32 |
| Local employment potential (FTE, conditional on demand and funding) | 713.2 |
| Outside/remote resident jobs assumed | 1,500 |
| Work-seeking resident FTE (1.5/occupied home) | 2,850 |
| Unmatched FTE even with perfect resident hiring | 636.8 |
| Incremental annual outside business sales to match these FTE at same productivity | $95.53M |
| Lease operating deficit | $28,000 |
| Utility operating surplus | $104,000 |
| Electricity demand and annual PV generation | 19,152 / 18,000 MWh |
| Mean daily water demand and assumed reliable supply | 841,320 / 900,000 gallons |

None of the figures above is a contractor bid, signed revenue agreement, proof of jobs, permitted water supply, site-specific power estimate, or demonstrated financial viability. The scenario deliberately retains deficits. If school aid is removed, the annual public deficit rises to $18.37M. An outside-funding percentage based on the national revenue mix is not a guarantee and is not equivalent to actual district funding.

## Reproducible model

Use the Research 003 tab in the app; export every input and output to CSV. 
- Occupied homes = floor(completed homes × occupancy); residents = occupied × household size; pupils = round(residents × pupil share).
- Collected tax-equivalent = occupied × monthly charge × 12 × collection rate.
- Annual public balance = collected charge + outside school aid + other committed public revenue − school operations − other civic operations − reserve. Break-even charge divides the remaining cost by occupied homes, 12 and collection rate; undefined if positive need and zero collections.
- Consumer sales = occupied × (food + transport + health/care + other spending) × 12 × capture fraction. Savings, mortgage and taxes are excluded. This is spending potential conditional on income, never a realized-sale forecast. Revenue-based payroll capacity = relevant sales × assumed payroll share / fully burdened annual compensation. Planned public jobs use school and civic operating payroll share, conditional on full service funding. No induced-job multiplier, utility or construction jobs counted. Outside employer FTE are independent assumptions capped at the work-seeking resident FTE. Local employment gap assumes all local jobs can be matched to residents; it is optimistic, not an unemployment prediction. Incremental export-sales requirement assumes constant payroll share and labor cost.
- Lease receipts = floor(spaces × occupancy) × monthly rent × 12. Compare with annual operations and reserves, not financed returns.
- Utility receipts = occupied × household fee × 12 + other utility fees. Compare with utility operations and reserves. Household fees are part of household costs, not property taxes.
- Annual PV output = installed DC kW × illustrative site yield in kWh/kW DC. Demand = households × monthly usage × 12 × (1 + non-household/loss allowance). Water demand = population × per-person household usage × (1 + other demand/loss allowance). Annual electricity and average water totals cannot establish reliable service.
- Occupancy stress tests hold fixed expenses and capacities constant; pupil costs, resident demand and collected household fees scale with occupancy. No school-aid case holds current occupancy constant. These are static snapshots, not a development timeline.

## Evidence for localization

- [U.S. Census Bureau FY 2024 school finance](https://www.census.gov/newsroom/press-releases/2026/school-system-finances.html): national current expense of $17,619 per pupil, excluding capital costs; state and federal sources accounted for 45.2% and 11.6% of education revenue, respectively. Local enrollment, required services and actual revenue formulas must be verified.
- [Census LEHD tools](https://lehd.ces.census.gov/applications/): evaluate workplace employment and residential commuting patterns for a candidate region.
- [BLS QCEW](https://www.bls.gov/cew/overview.htm): compare local industry establishments, employment and wage levels. Payroll shares and all job assumptions in this project are illustrative.
- [EPA WaterSense household water use](https://www.epa.gov/watersense/understanding-your-water-bill): approximately 82 gallons/person/day on the cited national household baseline, with substantial geographic variation. Candidate-site water quality, withdrawals, permits, seasonal/drought capacity, peak use, wastewater, fire protection and nonresidential demand require separate engineering.

## Validation and public collaboration

1. Find candidate non-sensitive site data: existing road and utility access, historic hazards, ecological limits, reliable permitted water, regulatory pathway and connection to regional markets. Do not acquire land based on an untested model.
2. Obtain independent, itemized quotes for housing, schools, utility networks, civic facilities and commercial buildings. Audit the boundary against Project 001 and 002.
3. Establish written budgets with school and service providers; validate collection, external aid, actual upkeep and reserves; publish shortfalls. Model debt, ramp-up and contingency before real commitments.
4. Survey household costs, accessibility, market rents, business orders, employers, compensation, job matching and regional commuting; measure economic leakage without assuming that circulating money creates new income.
5. Pilot with permitted construction, professionally reviewed utilities and independent resident feedback; report actual cost, occupancy, employment and reliability. Advance to 2,000 homes only with confirmed resources, demand and long-term funding. Repeat in other countries only after local adaptation.
6. Publish source data, anonymized results, assumptions, negative findings, and open issues. Protect resident privacy, voluntary choice, fair access and public accountability. 

No engineering, legal, lending or investment advice is provided. Actual implementation requires licensed local professionals and public authorities.
