# Toptal finance interview: Deep-K case prep

**When:** Mon Dec 7, 2:00 to 3:00 pm ET, Zoom, with Trevor Davis (Toptal finance screener)
**Format:** your background, then a 15-minute Excel modeling exercise while screen sharing (Trevor provides the spreadsheet), then a client role-play on the Deep-K case.
**Rule:** no AI tools during the interview. Use this sheet to prepare, then work from your own understanding on the day.

**Before Monday:** email Trevor (trevor.davis@toptal.com) that you chose the DeepK case. Test Zoom screen sharing and Excel.

---

## 1. The case in one minute
- **Client:** Walter L, a banker of 20+ years turned founder of Deep-K. He has built a governance, risk and compliance (GRC) software product for financial institutions. The minimum viable product is used by a few clients from his network.
- **Two asks:**
  1. Which go-to-market option should he choose?
  2. A short talk on how to raise a funding round: the steps, the materials, the timeline, and how you and Toptal can help.

| | A. Customizable GRC | B. White-label system | C. GDPR-only product |
|---|---|---|---|
| Buyer | Mid-size banks, leasing, insurance, funds (Europe and the Middle East) | Large financial institutions | 500,000+ EU companies with a data protection officer |
| Development cost | €500K before launch, plus 4 features at €250K each (6 months each) = **€1.5M** | €1M in year 1, plus €2M in year 2 = **€3M** | **€100K** over 2 to 3 months. Expanding later costs the same as the others. |
| Price | €25K a year (years 1 and 2), then €50K to €100K a year for the full product | €500K one-time (years 1 and 2), €1M from year 3. No maintenance fee in this exercise. | €2K a year |
| Customers, year 1 / year 2 | 4 / 20 | 1 / 2 | 100 / 300 |
| Growth, years 3 to 5 | 300%, then 200%, then 150% | same | same |

## 2. Clarifying questions to ask first (they score this)
1. **"Growth of 300%":** does that mean 4 times the prior year (+300%) or 3 times? It changes the year-5 answer by about 2.5 times. State which you use.
2. **Customer counts:** are they total paying customers each year, or new customers? (For the subscription products I'd treat them as total. For white-label, each one is a new one-time sale.)
3. **Churn:** is there any? Do the minimum viable product clients convert to paying?
4. **Missing costs:**
   - sales and marketing, cost to win a customer, team and running costs
   - hosting, implementation work for on-premises installs, support
5. **Sales cycle:** how long does a bank take to buy? Bank buying cycles often run 9 to 18 months, which makes the year-1 numbers look optimistic.
6. **The customizable price from year 3:** €50K or €100K? Does it assume all 4 features are built by then?
7. **Competition:** large GRC platforms already exist, and the GDPR space is crowded. What is Deep-K's edge?
8. **Funding and runway:** how much cash does Walter have now, and does he want to give up equity, take grants, or both?

## 3. The numbers (calculated, so you can check your own model)
Revenue in € millions. Customer counts are totals per year (new units for white-label).

**Reading 1: "+300%" means ×4, then ×3, then ×2.5** (the literal reading)

| | Y1 | Y2 | Y3 | Y4 | Y5 | 5-year total |
|---|---|---|---|---|---|---|
| A customers | 4 | 20 | 80 | 240 | 600 | |
| A revenue at €50K from Y3 | 0.1 | 0.5 | 4.0 | 12.0 | 30.0 | **46.6** |
| A revenue at €75K midpoint | 0.1 | 0.5 | 6.0 | 18.0 | 45.0 | **69.6** |
| B units | 1 | 2 | 8 | 24 | 60 | |
| B revenue | 0.5 | 1.0 | 8.0 | 24.0 | 60.0 | **93.5** |
| C customers | 100 | 300 | 1,200 | 3,600 | 9,000 | |
| C revenue | 0.2 | 0.6 | 2.4 | 7.2 | 18.0 | **28.4** |

**Reading 2: ×3, then ×2, then ×1.5**

| | Y3 | Y4 | Y5 | 5-year total |
|---|---|---|---|---|
| A customers / revenue at €50K | 60 / 3.0 | 120 / 6.0 | 180 / 9.0 | **18.6** (27.6 at €75K) |
| B units / revenue | 6 / 6.0 | 12 / 12.0 | 18 / 18.0 | **37.5** |
| C customers / revenue | 900 / 1.8 | 1,800 / 3.6 | 2,700 / 5.4 | **11.6** |

**Years 1 and 2: development cash versus revenue**
- **A:** revenue €0.6M against €1.5M of development, so a gap of **€0.9M**.
- **B:** revenue €1.5M against €3.0M, so a gap of **€1.5M**. It depends on 1 to 2 customers.
- **C:** revenue €0.8M against €0.1M, so a surplus of **€0.7M** before sales and marketing.

**Revenue per € of development over 5 years (reading 2, €50K):**
- A: about 12×
- B: about 12.5×
- C: about 116× on paper. That excludes the cost of winning 2,700 customers at €2K each, which needs a marketing operation, not a banker's network.

## 4. What the numbers hide (say this out loud)
- **White-label:**
  - It tops total revenue, but it's one-time and lumpy. Years 1 and 2 rest on one or two very large clients.
  - It needs €3M up front and a long bank sales cycle, and implementations take a lot of service work.
  - Investors value one-time license revenue far below recurring revenue.
- **GDPR-only:**
  - It's cheap and fast to launch, but it's a different buyer (any company's data protection officer, not financial institutions), so Walter's network doesn't help.
  - The €2K price can't pay for direct sales, and it's a crowded, commoditized market.
  - Building out the full product later still costs the full amount, so it doesn't lead into the core product.
- **Customizable GRC:**
  - It's recurring revenue, with built-in upsell from €25K to €50K to €100K as the 4 features ship. That is expansion revenue from existing customers.
  - Walter's network reaches exactly these mid-size institutions.
  - The development gap is moderate (about €0.9M).
  - It gets valued as recurring revenue.

## 5. Recommendation (structure your answer like this)
1. **Lead with the customizable GRC product.** It's the best balance of growth, recurring revenue, capital needed and fit with Walter's network and credibility.
2. **Sequence the features:** ship the commercial product first (€500K), then add the 4 features over years 1 and 2 (€1M). That moves customers from €25K to €50K to €100K by year 3.
3. **Treat white-label as an opportunistic later step,** once 3+ modules exist. If a large bank wants it early, structure it as a paying design partner that funds development, not as a €3M bet.
4. **Skip the GDPR-only product as a standalone strategy.** At most, it's a module inside the core product.
5. **Milestones to track:**
   - paying customers and annual recurring revenue
   - the share of customers upgrading to the full product
   - sales cycle length
   - cash runway
   A useful target is about 20 customers and €0.5M of annual recurring revenue by the end of year 2, ready for a Series A.
6. **Name the risks and the data you'd want:** costs to win customers, churn, a realistic bank sales cycle, competition and regulatory certification.

## 6. Fundraising conversation (Walter has never raised)
**How much:** for option A, about **€2M to €3M seed**. That covers €1.5M of development, a small sales and implementation team, and 18 to 24 months of runway to reach Series A milestones. Tie the amount to what it funds and the milestones it reaches.

**Steps and timeline (about 4 to 6 months):**
1. **Prepare (4 to 6 weeks):**
   - the financial model and scenarios, and a use-of-funds plan
   - the pitch deck and product demo
   - customer references and letters of intent from the minimum viable product clients
   - a clean cap table and data room: incorporation documents, intellectual property assignment, contracts, GDPR and security policies
2. **Target list:**
   - fintech and regtech seed funds in Europe and Switzerland
   - angels from Walter's banking network
   - possibly bank venture arms (watch the conflict with customers)
   - non-dilutive EU funding such as the EIC Accelerator
3. **Outreach and meetings (6 to 10 weeks):** warm introductions first, then follow-ups and data requests.
4. **Term sheet:** priced seed round versus a convertible instrument (valuation cap and discount), the option pool, board seats and investor protections.
5. **Due diligence and legal (4 to 6 weeks),** then **close** and set up monthly investor reporting.

**Where you and Toptal help:**
- the financial model and scenarios
- the deck numbers and the data room
- investor Q&A and managing diligence
- the cap table and post-money ownership
- term sheet economics
- board and investor reporting after closing

**Your proof:** you executed more than $20M of financing, including convertible notes and their conversion, managed a cap table of 130+ holders, ran a recapitalization across 30+ investors, and wrote the board package.

## 7. The 15-minute Excel exercise
Trevor provides the spreadsheet, and it will likely be a revenue or scenario build. Talk while you build:
1. **Inputs block at the top,** with assumptions in a separate color: prices, starting customers, growth rates, development costs.
2. **Years across the columns, rows going down:** customers, price, revenue, development cost, net cash, cumulative cash.
3. Use **formulas that point to the inputs** and never type numbers into formulas. Keep one row per option, or one block per option.
4. **Check your work:** do totals tie, and does changing an input flow through?
5. **Finish with a one-line takeaway:** which option wins, on what measure, and what would change the answer.

Practice once: build the section 3 table from scratch in Excel within 10 minutes.

## 8. Your 60-second intro (no AI, so know it cold)
> I'm a finance leader who ran the full finance function at a venture-backed technology company for five years, first as Senior Accountant and then as Head of Finance. I executed more than $20M of financing, cut annual burn by 65% in a turnaround, rebuilt our close from two weeks to under two hours, and owned the board package and the runway model. Earlier I was at Shorelight Education and Marriott. The work I do best for clients is what Walter needs: a clear model, a go-to-market decision backed by numbers, and a fundraising process run end to end.
