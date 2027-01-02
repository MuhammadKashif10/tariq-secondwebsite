# Content plan

What to create or improve next, and in what order. The new-article schedule comes from the *30-Day SEO Keyword & Content Plan* (PDF, prepared 13 November 2026), checked against [keyword-map.md](keyword-map.md) and [cannibalization-report.md](cannibalization-report.md). Planned articles also appear in [registry.md](registry.md#planned-articles).

**There is no search data yet.** The PDF marks every volume and difficulty "Not verified". Its demand signals come from Google Autocomplete (UAE). A spot-check on 2026-11-13 confirmed all six phrases tested. Priorities are based on business value, buying intent and coverage gaps. Revisit the order once Google Search Console has 4–6 weeks of data (see [readme.md](readme.md#measurement)).

## Strategy

- **Pillars are the 12 service pages plus the homepage.** Guides answer the questions people have before hiring, and send qualified readers to a pillar.
- **Cadence: two guides a day for 30 days** (owner's decision, 13 November 2026). That is 60 guides from Monday 16 November to Tuesday 15 December 2026.
- **The pace never overrides the gate.** Every guide must pass [qa-checklist.md](qa-checklist.md) before it goes live. If a guide isn't ready, publish the next one that is, and move the late one to the end of the calendar. Never publish an unverified fact or an unconfirmed business claim to keep the schedule.
- **Hubs before spokes.** High-priority hubs go out first, so later guides can link to live URLs. A guide may only link to a planned guide once that guide is live.
- **Fix before you add.** Resolve C-1 and C-2 in week 1, because 15 planned guides use `/services/junk-removal` as their pillar and two link to the pricing pages.

### Coverage after the plan

| Cluster | Guides now | Planned | Total |
|---|---|---|---|
| C0 Core | 1 (pricing guide, see C-2) | 0. #03, #13, #34 and #40 support C0 pages but sit under the junk removal pillar. | 1 |
| C1 Furniture | 1 | 10 | 11 |
| C2 Appliances & e-waste | 1 | 8 | 9 |
| C3 Property clearances | 2 | 20 | 22 |
| C4 Outdoor & renovation | 0 | 7 | 7 |
| C5 General junk | 1 | 15 | 16 |

By the PDF's topic groups: Furniture 12, Appliances & e-waste 7, Moving 7, Property clearance 10, Office & commercial 8, Renovation & garden 7, Waste rules 4, Hiring & process 5. Priorities: 16 High, 33 Medium, 11 Low.

## Phase 1 · Before and during week 1

These change live content or code, so each needs the owner's approval before editing.

| Priority | Task | Why | When |
|---|---|---|---|
| 1 | Resolve **C-2**: reposition the pricing guide and strengthen links to `/pricing` | Guides #03 and #40 link to the pricing pages, so they must support the right owner | Before Day 2 |
| 2 | Resolve **C-1**: retitle `/services/junk-removal` around mixed loads | 15 planned guides use it as their pillar | Before Day 2 |
| 3 | **Code:** add a "Related guides" block to service pages | The PDF asks every service page to link to its guides. The template can't yet. | Week 1 |
| 4 | **Code:** allow links inside guide text. The `Block` type has no inline links. | Every brief lists 3–6 contextual links | Week 1. Until then, guides rely on `relatedService` and the related-guides cards. |
| 5 | **Code:** add an author (`Person`) to guides, if the owner names one | E-E-A-T: the PDF recommends a named author or reviewer | When a name is confirmed. Never invent one. |
| 6 | **Photos:** one unique, licensed photo per guide, uploaded to R2 | 60 guides need 60 new photos | Source them a week ahead of the calendar |
| 7 | Verify Google Search Console and Bing, then submit the sitemap | Without data, nothing here can be measured | Before Day 1 |
| 8 | Resolve **C-3** and **C-4** | Medium-risk overlaps | Week 2 |
| 9 | Trim the existing guides that the new ones go deeper on (see [C-10](cannibalization-report.md#c-10--existing-guides-vs-new-guides-that-go-deeper-medium)) | Keeps one owner per topic | When the deeper guide goes live |
| 10 | Owner-supplied proof: real reviews, trade licence, Google Business Profile link, job photos | The main E-E-A-T gap (see [readme.md](readme.md#e-e-a-t-status)) | Ongoing |

Every Friday, add that week's live guides to the "Related guides" block of their service page, and to any area page the brief names.

## Phase 2 · 30-day publishing calendar

Two guides a day. Dates follow the PDF and can be shifted as a block. Each guide's full brief (search intent, audience, outline, link plan) is in the PDF. The URL and keywords are in [keyword-map.md](keyword-map.md#reserved-for-planned-guides-30-day-plan).

- **Verify:** facts outside the business's control. Each needs a primary source (dm.gov.ae, dlp.dubai.gov.ae, or the developer's or organisation's own page) in the guide's `sources`. If a fact can't be verified, leave it out or write "check with…".
- **Owner:** business claims the owner must confirm before the guide makes them (see [style-guide.md](style-guide.md#claims-that-need-the-owners-confirmation)).

| Day | Date | ID | Working title | Primary keyword | Pillar | Priority | Check before writing |
|---|---|---|---|---|---|---|---|
| 1 | Mon 16 Nov | #01 | How to dispose of old furniture in Dubai: every option | how to dispose old furniture in dubai | `/services/furniture-removal` | High | Verify: DM bulky waste pickup lead time and how to book (800900) |
| 1 | Mon 16 Nov | #02 | Move-out permits in Dubai: how the NOC and gate pass work | move out permit dubai | `/services/move-out-clearance` | High | Verify: each developer's current move-out permit process |
| 2 | Tue 17 Nov | #03 | How to get a junk removal quote in Dubai from one photo | junk removal quote dubai | `/services/junk-removal` | High | – |
| 2 | Tue 17 Nov | #04 | Construction waste disposal in Dubai: rules for residents | construction waste disposal dubai | `/services/construction-debris-removal` | High | Verify: Law No. 18 of 2024 (Art. 6) and the debris fine schedule |
| 3 | Wed 18 Nov | #05 | Office relocation checklist for a Dubai lease handover | office relocation checklist dubai | `/services/office-clearance` | High | – |
| 3 | Wed 18 Nov | #06 | How to dispose of an old fridge or freezer in Dubai | how to dispose of a fridge in dubai | `/services/appliance-removal` | High | Verify: refrigerant handling rules; retailer take-back offers |
| 4 | Thu 19 Nov | #07 | Leaving Dubai for good: what to do with your furniture | leaving dubai for good | `/services/move-out-clearance` | High | – |
| 4 | Thu 19 Nov | #08 | Garden waste collection in Dubai: what the bins take | garden waste collection dubai | `/services/garden-waste-removal` | High | Verify: Dubai Municipality garden waste service; community bin rules |
| 5 | Fri 20 Nov | #09 | House clearance checklist for a Dubai villa, room by room | house clearance checklist | `/services/house-villa-clearance` | High | – |
| 5 | Fri 20 Nov | #10 | Skip hire or a junk removal truck in Dubai: which fits? | skip hire dubai | `/services/construction-debris-removal` | High | Owner: we don't supply skips |
| 6 | Sat 21 Nov | #11 | Warehouse clearance in Dubai: racking, pallets and stock | warehouse clearance dubai | `/services/office-clearance` | High | Owner: racking dismantling |
| 6 | Sat 21 Nov | #12 | How to dispose of a sofa in Dubai, L-shapes included | how to dispose sofa in dubai | `/services/sofa-removal` | High | – |
| 7 | Sun 22 Nov | #13 | How to choose a junk removal company in Dubai: 10 checks | how to choose a junk removal company in dubai | `/services/junk-removal` | High | – |
| 7 | Sun 22 Nov | #14 | IT asset disposal in Dubai: a guide for office IT teams | it asset disposal dubai | `/services/e-waste-removal` | High | Owner: no data-destruction certificates |
| 8 | Mon 23 Nov | #15 | How to clear a Dubai property remotely from overseas | clear property remotely dubai | `/services/house-villa-clearance` | High | Owner: remote booking and payment |
| 8 | Mon 23 Nov | #16 | Office furniture disposal in Dubai: reuse, resell or remove | office furniture disposal dubai | `/services/office-clearance` | High | – |
| 9 | Tue 24 Nov | #17 | Where to donate furniture in Dubai, and what's accepted | donate furniture dubai | `/services/furniture-removal` | Medium | Verify: each charity's current acceptance list and pickup |
| 9 | Tue 24 Nov | #18 | Dumping fines in Dubai: can you leave furniture by the bin? | dumping fine dubai | `/services/junk-removal` | Medium | Verify: Executive Council Resolution No. 14 of 2015 fine amounts |
| 10 | Wed 25 Nov | #19 | How to dispose of a washing machine in Dubai | how to dispose washing machine in dubai | `/services/appliance-removal` | Medium | – |
| 10 | Wed 25 Nov | #20 | Moving-out sale in Dubai: what sells and what doesn't | moving out sale dubai | `/services/move-out-clearance` | Medium | – |
| 11 | Thu 26 Nov | #21 | Where to sell used furniture in Dubai, and when to skip it | where to sell used furniture in dubai | `/services/move-out-clearance` | Medium | – |
| 11 | Thu 26 Nov | #22 | Free zone office clearance in Dubai: passes and handover | free zone office clearance dubai | `/services/office-clearance` | Medium | Verify: free zone access-pass process per zone |
| 12 | Fri 27 Nov | #23 | Wardrobe disposal in Dubai: getting it out of an apartment | wardrobe disposal dubai | `/services/furniture-removal` | Medium | – |
| 12 | Fri 27 Nov | #24 | Garage clearance in Dubai villas and townhouses | garage clearance dubai | `/services/house-villa-clearance` | Medium | – |
| 13 | Sat 28 Nov | #25 | Movers vs junk removal in Dubai: which do you need? | movers vs junk removal dubai | `/services/move-out-clearance` | Medium | – |
| 13 | Sat 28 Nov | #26 | Kitchen removal in Dubai: who strips it out, who takes it | kitchen removal dubai | `/services/construction-debris-removal` | Medium | Confirmed: contractor strips first; crew collects after (matches service page) |
| 14 | Sun 29 Nov | #27 | Laptop recycling in Dubai: how to wipe it first | laptop recycling dubai | `/services/e-waste-removal` | Medium | Verified: Apple Support & Microsoft Support reset steps |
| 14 | Sun 29 Nov | #28 | Recycling centres in Dubai: what each one accepts | recycling centre dubai | `/services/e-waste-removal` | Medium | Verified: Smart Sustainability Oasis locations and accepted materials |
| 15 | Mon 30 Nov | #29 | Dubai move-out security deposit: items left behind | security deposit dubai move out | `/services/move-out-clearance` | Medium | Verified: Law No. 26 of 2007 (Arts 20–21) and Decree No. 26 of 2013 on the Dubai Legislation Portal |
| 15 | Mon 30 Nov | #30 | Palm fronds in Dubai: how to bundle and dispose of them | palm fronds dubai | `/services/garden-waste-removal` | Medium | – |
| 16 | Tue 01 Dec | #31 | Bed frame disposal in Dubai: dismantle, prepare, collect | bed frame disposal dubai | `/services/furniture-removal` | Medium | – |
| 16 | Tue 01 Dec | #32 | Shop clearance in Dubai before a refit or handover | shop clearance dubai | `/services/junk-removal` | Medium | – |
| 17 | Wed 02 Dec | #33 | Where to dispose of batteries in Dubai, swollen ones too | where to dispose batteries in dubai | `/services/e-waste-removal` | Medium | Verified: DM Waste Segregation Guide (Dec 2024) sends batteries and lamps to a Smart Sustainability Oasis or an approved e-waste processor. Retail collection boxes not confirmed |
| 17 | Wed 02 Dec | #34 | What does junk removal include? From lifting to sweep-up | what does junk removal include | `/services/junk-removal` | Medium | – |
| 18 | Thu 03 Dec | #35 | Furniture removal without a lift in Dubai walk-ups | furniture removal without lift dubai | `/services/furniture-removal` | Medium | – |
| 18 | Thu 03 Dec | #36 | Landlord property clearance between tenants in Dubai | landlord property clearance dubai | `/services/move-out-clearance` | Medium | Verified: Law No. 26 of 2007 (Arts 21 and 34). No fixed number of days for disposing of left belongings |
| 19 | Fri 04 Dec | #37 | Cardboard box disposal in Dubai after a move | cardboard box disposal dubai | `/services/junk-removal` | Medium | Verified: DM Waste Segregation Guide (Dec 2024). Clean cardboard is recyclable; bubble wrap and packing foam are not. Oasis stations take flattened cardboard |
| 19 | Fri 04 Dec | #38 | How to bag rubble and tiles for collection in Dubai | how to bag rubble for collection dubai | `/services/construction-debris-removal` | Medium | – |
| 20 | Sat 05 Dec | #39 | AC disposal in Dubai: after the technician removes it | ac disposal dubai | `/services/appliance-removal` | Medium | Verified: Al Sa'fat (Jan 2023) regulation 701.05 prohibits venting refrigerant during maintenance and requires recovery. Crews collect units only after a technician has taken them down |
| 20 | Sat 05 Dec | #40 | Junk removal truck load size: quarter, half or full? | junk removal truck load size | `/services/junk-removal` | Medium | – |
| 21 | Sun 06 Dec | #41 | Bed bug furniture disposal in Dubai: before and after | bed bug furniture disposal dubai | `/services/sofa-removal` | Medium | Follows published limits: mattresses are wrapped when you say so beforehand; sofas and frames must be declared; no pest treatment and no reuse of infested pieces |
| 21 | Sun 06 Dec | #42 | Restaurant equipment disposal in Dubai: café clear-outs | restaurant equipment disposal dubai | `/services/junk-removal` | Medium | Gas and plumbing disconnected by a technician first. Used oil and grease are not taken |
| 22 | Mon 07 Dec | #43 | Where to drop off used appliances in Dubai | where to drop off used appliances dubai | `/services/appliance-removal` | Medium | Verified: Dubai Festival Plaza page says ACE on the ground floor at Festival Plaza, Jebel Ali, takes batteries (except nickel-cadmium) and home and kitchen appliances. No size list, so confirm before a large item |
| 22 | Mon 07 Dec | #44 | How to prepare a villa for sale in Dubai: what to clear | prepare villa for sale dubai | `/services/house-villa-clearance` | Medium | – |
| 23 | Tue 08 Dec | #45 | Downsizing in Dubai: from a villa to an apartment | downsizing dubai | `/services/house-villa-clearance` | Medium | – |
| 23 | Tue 08 Dec | #46 | What happens to junk after collection in Dubai? | what happens to junk after collection | `/services/junk-removal` | Medium | No disposal partners named. Stays with the published line: reuse and recycling where possible, proper disposal for the rest. No recycling certificates |
| 24 | Wed 09 Dec | #47 | Treadmill disposal in Dubai: getting rid of a home gym | treadmill disposal dubai | `/services/junk-removal` | Medium | – |
| 24 | Wed 09 Dec | #48 | Deceased estate clearance in Dubai: a gentle guide | deceased estate clearance dubai | `/services/house-villa-clearance` | Medium | Owner: sensitive-clearance process not confirmed, so no special process is claimed. Uses only confirmed claims: fixed price from photos, payment after the job by an agreed method, completion photos, reuse where possible. No legal or inheritance advice; links to DIFC Courts probate pages |
| 25 | Thu 10 Dec | #49 | Balcony junk removal in Dubai towers: what can stay | balcony junk removal dubai | `/services/junk-removal` | Medium | – |
| 25 | Thu 10 Dec | #50 | Commercial waste rules in Dubai for small companies | commercial waste rules dubai | `/services/office-clearance` | Low | Verify: approved waste collector rules for businesses. Kept to sourced lines only: Law No. 18 of 2024 (authorised vehicles, no dumping, fine ceiling), the DM services list (contract approval linked to licence issue or renewal; readers told to confirm with DM or their licensing authority), and the DM hazardous transporter list. Government sites couldn't be fetched from the writing session, so wording follows search-indexed text and sources already cited on the site. Doesn't imply we are a routine or DM-approved collector |
| 26 | Fri 11 Dec | #51 | Outdoor furniture disposal in Dubai: sun and sea-air damage | outdoor furniture disposal dubai | `/services/furniture-removal` | Low | – |
| 26 | Fri 11 Dec | #52 | Soil removal in Dubai: old sand and turf after landscaping | soil removal dubai | `/services/garden-waste-removal` | Low | Confirmed on the garden waste service page: soil, sand and old turf are taken, priced by weight and access |
| 27 | Sat 12 Dec | #53 | Hazardous waste disposal in Dubai: paint, chemicals, gas | hazardous waste disposal dubai | `/services/junk-removal` | Low | Verified: DM Waste Segregation Guide sends paint and pesticide containers to an approved hazardous-waste company, not an Oasis slot. Cylinders go back to the supplier. No single public counter named |
| 27 | Sat 12 Dec | #54 | Holiday home furniture replacement in Dubai | holiday home furniture replacement dubai | `/services/furniture-removal` | Low | – |
| 28 | Sun 13 Dec | #55 | Dining table disposal in Dubai: glass, marble and wood | dining table disposal dubai | `/services/furniture-removal` | Low | – |
| 28 | Sun 13 Dec | #56 | Waste segregation in Dubai: the bin system explained | waste segregation dubai | `/services/junk-removal` | Low | Verified: DM Waste Segregation Guide (Dec 2024). Minimum three bins: green dry recyclables, black general, brown organic. Bags: black for general, clear for recyclables. Applies to residential and commercial generators. Organic is also marked for future implementation on the colour-code page, so readers follow the bins the building provides. Published fines in the guide are for organisations that fail to provide containers (AED 5,000) or ignore a direction to replace them (AED 1,000), not a stated fine for one resident using the wrong bag |
| 29 | Mon 14 Dec | #57 | Trampoline disposal in Dubai, plus outgrown kids' furniture | trampoline disposal dubai | `/services/house-villa-clearance` | Low | Owner not confirmed for above-ground pools. Published limit: trampolines and freestanding play equipment follow the Umm Suqeim page (say if a frame is set in concrete). Pool water is not taken. An empty shell is quoted from photos only, not offered as a pool service |
| 29 | Mon 14 Dec | #58 | Exhibition stand disposal in Dubai: booths and props | exhibition stand disposal dubai | `/services/junk-removal` | Low | Owner: no separate exhibition process confirmed. Uses the published Al Quoz and Meydan lines (exhibition leftovers and pop-up furniture) plus ordinary junk removal. No venue-specific rules invented. Same-day only when a slot is free. No overnight work past published hours |
| 30 | Tue 15 Dec | #59 | Hoarder house clearance in Dubai: helping a family member | hoarder house clearance dubai | `/services/house-villa-clearance` | Low | Owner: no special sensitive-clearance process confirmed. Uses only confirmed claims. No clinical advice. DHA contact page is cited so readers can ask to be directed to services. No discreet-vehicle or confidentiality package claimed |
| 30 | Tue 15 Dec | #60 | Carpet disposal in Dubai: rugs, curtains and flooring | carpet disposal dubai | `/services/junk-removal` | Low | Verified: DM Waste Segregation Guide sends clothing to an Oasis or an approved organisation. Carpet rolls are bulky and are a collection, not a kiosk drop. Renovation service already lists carpet and vinyl once lifted. No textile recycler named. Fitted carpet is lifted before we collect it |

### Changes from the PDF

| PDF item | Change | Why |
|---|---|---|
| Titles | Shortened to 60 characters or fewer, in sentence case, each containing its primary keyword | A guide's `title` is also its page title and H1. The style guide uses sentence case. |
| #38 primary keyword | "how to bag rubble for collection dubai" instead of "rubble removal dubai" | "rubble removal dubai" belongs to the renovation debris service |
| #13 secondary keywords | Removed "best junk removal dubai", "junk removal dubai reviews" and "near me" | Unprovable, competes with `/`, and the site shows no reviews yet |
| #11 title | No area names in the title. The PDF had "Al Quoz, DIP and Jebel Ali". | Too close to a service-plus-area page. Areas go in the body, with links. |
| #22 secondary keywords | Removed the DMCC, DIFC and JLT "office clearance" phrases | Area pages own those (keyword map, rule 3) |
| Links to the pricing guide | Link to `/pricing` first. Link to the pricing guide only for "how to pay less". | `/pricing` owns price and cost (C-2) |
| Links in from area pages | Only where the area page genuinely covers the topic, and at most 2 guide links per area page | Keeps area pages local, not lists of links |
| 900–1,600 words per guide | Kept as a range, not a target | Length follows the question. Never pad. |

### Planned guides that must stay distinct

| Guides | How they stay apart |
|---|---|
| #01 hub vs #12 sofa, #23 wardrobe, #31 bed frame, #55 dining table | The hub compares disposal routes. Item guides cover dismantling, handling and access for one item. |
| #17 donate vs #21 sell vs #20 moving-out sale | Charity vs selling to buyers vs a time-boxed whole-home sale |
| #08 garden waste vs #30 palm fronds vs #52 soil and turf | General green waste vs palm-specific handling vs heavy landscaping spoil |
| #04 renovation rules vs #10 skip vs truck vs #38 bagging rubble vs #26 kitchen | Rules and responsibility vs choosing a provider vs a bagging how-to vs a kitchen strip-out sequence |
| #05 office relocation vs #16 office furniture vs #22 free zone vs #14 IT disposal | Project checklist vs the furniture reuse decision vs free-zone access vs IT data and logistics |
| #09 villa checklist vs #45 downsizing vs #24 garage vs #44 villa for sale | Emptying a whole property vs moving smaller vs one room type vs preparing for buyers |
| #28 recycling centres vs #43 appliance drop-off vs #33 batteries | Where to recycle in general vs appliances and small electricals vs batteries only |
| #49 balcony clear-outs vs #51 outdoor furniture | Tower balcony rules and clutter vs disposing of the outdoor furniture itself |
| #07 leaving the UAE vs #29 deposit vs the existing move-out checklist | Leaving the country vs avoiding deductions vs the general move-out plan. Don't use "checklist" in the #07 or #29 titles. |
| #36 landlord between tenants vs #54 holiday home vs #15 clearing from overseas | Long-let turnaround vs short-let refresh vs an absent owner |

## Do not create

These would compete with existing or planned pages, or add nothing:

| Idea | Why not |
|---|---|
| "Junk removal cost in Dubai 2026" or any new pricing article | Owned by `/pricing`, already in conflict (C-2), and the site publishes no prices |
| "Best junk removal company in Dubai" or "cheap junk removal" | Self-serving and unprovable. Competes with `/`. #13 covers how to choose. |
| Service-plus-area pages (e.g. "Sofa removal JVC") | Cannibalizes both the service and the area page (keyword map, rule 3) |
| Separate pages for sub-communities already covered (Springs, Meadows, Lakes) | Owned by `/areas/emirates-living` |
| A second mattress, e-waste, TV or move-out guide | Existing guides own those topics. Update them instead. |
| "Dubai Municipality bulky waste collection" (number, WhatsApp) | Owned by the municipality guide. Refresh it instead. |
| Same-day junk removal guides | Owned by `/services/same-day-junk-removal` |
| Move-out cleaning, balcony cleaning, decluttering services, skip supply, tree cutting, AC uninstallation, scrap buying, data-destruction certificates | Not offered. Covered only as honest comparisons (#10, #08, #39, #27). |
| Abu Dhabi or Sharjah pages | Outside the service area |
| Thin "junk removal in <tiny community>" pages | Must meet the area page standard: genuinely local and at least 250 unique words |

### After the 30-day calendar

The calendar ended with #60. Later guides are chosen the same way: one primary keyword not already owned, a question rather than a service keyword, and a pillar that already exists. Record the separation from the nearest live guide before writing.

| Date | # | Title | Primary keyword | Pillar | Separation |
|---|---|---|---|---|---|
| Tue 15 Dec | #61 | Storage unit clearance in Dubai: when the contract ends | storage unit clearance dubai | `/services/junk-removal` | A rented self-storage lock-up. Not warehouse racking and stock (#11), not a home garage (#24), not a tower basement cage (the move-out deposit guide). Facility rules are asked, not invented |
| Tue 15 Dec | #62 | Water heater disposal in Dubai: after disconnection | water heater disposal dubai | `/services/appliance-removal` | The tank or geyser only, after a technician isolates and drains it. Not the AC guide (#39), not the washing-machine guide (#19), not a kitchen strip-out (#26). No gas, plumbing or electrical disconnection by the crew. Cylinders go back to the supplier |
| Wed 16 Dec | #63 | Christmas tree disposal in Dubai: real and artificial | christmas tree disposal dubai | `/services/junk-removal` | Seasonal (refreshed 1 January 2027 to cover removal and doorstep pickup variants on one URL instead of splitting into competing guides). Real-tree drop-offs are cited to dated coverage (What's On, January 2026; ACE press release) with a "check this season's dates" line. Not the garden waste guide (#08), which it links for green waste. Artificial trees are collected as junk; no tree recycling claimed for them |
| Wed 16 Dec | #64 | How to get rid of books in Dubai: donate, sell or recycle | get rid of books dubai | `/services/junk-removal` | Books only. Not furniture donation (#17) or selling (#21), which it links for the shelves. Dubai Public Library donation rules cited to Gulf News; paper recycling to the DM Waste Segregation Guide. No bookshop named |
| Wed 16 Dec | #65 | Bicycle disposal in Dubai: old bikes and e-scooters | bicycle disposal dubai | `/services/junk-removal` | Bikes and scooters on their own, from tower bike stores and balconies. The garage guide (#24) keeps its short bikes H3. Battery handling stays with #33, which it links. Uses the published limit: swollen or leaking lithium batteries stay out of the truck. No scrap buying. RTA Metro-rack removals cited to Gulf News, no fine stated |
| Wed 16 Dec | #66 | Dishwasher disposal in Dubai: built-in or freestanding | dishwasher disposal dubai | `/services/appliance-removal` | The kitchen dishwasher only, after the water is shut off. Not the washing machine and dryer (#19), not the water heater (#62), not a full kitchen strip-out (#26). Crews do not disconnect plumbing |
| Wed 16 Dec | #67 | Barbecue disposal in Dubai: the grill, not the cylinder | barbecue disposal dubai | `/services/junk-removal` | The grill and trolley. Not outdoor sofas and loungers (#51). Cylinders go back to the supplier, as in the segregation guide and #53. No piped-gas disconnection. No scrap buying |
| Thu 17 Dec | #68 | Oven disposal in Dubai: gas cooker or electric | oven disposal dubai | `/services/appliance-removal` | The cooker only, after gas or a hard-wired supply is isolated. Not the dishwasher (#66), not the water heater (#62), not a full kitchen strip-out (#26). No gas or electrical disconnection by the crew. Cylinders go back to the supplier |
| Thu 17 Dec | #69 | Shower screen disposal in Dubai: glass after a refit | shower screen disposal dubai | `/services/construction-debris-removal` | Panels and frame once they are off the wall. Not a glass dining table (#55). Not the renovation-rules guide, which it links for who is responsible for the wider refit. Crews do not uninstall a screen that is still fixed |
| Fri 18 Dec | #70 | Piano disposal in Dubai: getting it through the door | piano disposal dubai | `/services/furniture-removal` | An unwanted upright or grand, collected as furniture. Not the general no-lift guide (#35), which it links for stairs. No tuning, no delivery as a playing instrument, and the case is not split |
| Fri 18 Dec | #71 | Aquarium disposal in Dubai: empty the tank first | aquarium disposal dubai | `/services/junk-removal` | A dry tank, stand and kit after the fish are rehomed. Water is not taken or pumped out. Not a shower screen (#69). Not the household water heater. No live animals |
| Sat 19 Dec | #72 | Cooker hood disposal in Dubai: after it's off the wall | cooker hood disposal dubai | `/services/appliance-removal` | The hood only, once it is off the wall and electrically dead. Not the oven (#68), not a full kitchen strip-out (#26). No hard-wired disconnection. The outside cowl stays unless the contractor has already removed it |
| Sat 19 Dec | #73 | Bathtub disposal in Dubai: once the tub is free | bathtub disposal dubai | `/services/construction-debris-removal` | The tub once it is free of the waste and the tiled surround. Not the shower screen (#69), which it links. No plumbing disconnection. A jacuzzi is the empty shell only, after the contractor isolates the pump |
| Sun 20 Dec | #74 | Ceiling fan disposal in Dubai: after it's down | ceiling fan disposal dubai | `/services/junk-removal` | The fan once it is off the ceiling and the cable is safe. Not a cooker hood (#72), not an AC unit (#39). No hard-wired disconnection and no work at height by the crew |
| Sun 20 Dec | #75 | Water cooler disposal in Dubai: bottle or plumbed | water cooler disposal dubai | `/services/appliance-removal` | The freestanding cooler, emptied first. Not the water heater (#62), not a fridge with an ice maker (#06). Hired bottles go back to the supplier. No plumbing disconnection |
| Mon 21 Dec | #76 | Microwave disposal in Dubai: countertop or built in | microwave disposal dubai | `/services/appliance-removal` | The small oven only, countertop or housed. Not the full cooker (#68). A built-in unit is released from the housing first. No hard-wired disconnection |
| Mon 21 Dec | #77 | Chest of drawers disposal in Dubai: take them out | chest of drawers disposal dubai | `/services/furniture-removal` | A drawer carcase, emptied, not a fitted wardrobe (#23), which it links. Flat-pack comes apart where the fixings allow. A solid carcase is not sawn in half |
| Tue 22 Dec | #78 | Toilet disposal in Dubai: after the plumber's done | toilet disposal dubai | `/services/construction-debris-removal` | The pan, cistern, basin and vanity once they are off the pipes. Not the bathtub (#73) or the shower screen (#69), which it links. No plumbing disconnection and no capping. A wall-hung frame only once the contractor has taken it out of the wall. Ceramic is not smashed |
| Tue 22 Dec | #79 | Mirror disposal in Dubai: wall mirrors and big frames | mirror disposal dubai | `/services/furniture-removal` | Wall, floor and dressing-table mirrors once they are down. Not mirrored wardrobe doors (#23) or a glass table top (#55), which it links. Crews do not take a mirror off the wall. A wired mirror cabinet is disconnected by an electrician first |
| Tue 22 Dec | #80 | Massage chair disposal in Dubai: heavy and wired | massage chair disposal dubai | `/services/furniture-removal` | The full-body massage chair only. Ordinary recliners and sofa beds stay with the sofa guide (#12), which keeps "recliner" as a sofa-service item. No weights quoted. Electrical side links the e-waste guide; no drop-off claimed for a whole chair |
| Tue 22 Dec | #81 | Door disposal in Dubai: old doors after a refit | door disposal dubai | `/services/construction-debris-removal` | Internal doors and frames once they are off the hinges and out of the wall, matching the service's "Doors and frames" item. Not sliding wardrobe doors (#23) or shower screens (#69), which it links. No removal from hinges or frame cutting offered. Tenants told to get the landlord's agreement first |
| Wed 23 Dec | #82 | Suitcase disposal in Dubai: old and broken luggage | suitcase disposal dubai | `/services/junk-removal` | Suitcases, cabin bags and travel luggage only, matching the service's "Luggage" item. Not moving boxes (#37) or leaving-Dubai furniture (#07), which it links. Built-in power banks and trackers link the battery guide (#33); smart-luggage batteries must be removed before collection. No charity drop-off promised for damaged cases |
| Wed 23 Dec | #83 | Pergola disposal in Dubai: timber, metal and gazebos | pergola disposal dubai | `/services/garden-waste-removal` | Garden pergolas, gazebos and shade frames once unbolted or free of concrete and wiring, matching the service's "Broken pergolas" item. Not outdoor sofas and loungers (#51), green cuttings (#08) or soil and turf (#52), which it links. No breaking concrete footings, no structural wall demolition and no disconnecting pergola lights or fans |
| Wed 23 Dec | #84 | TV unit disposal in Dubai: media stands and consoles | tv unit disposal dubai | `/services/furniture-removal` | The TV stand, media console or freestanding entertainment unit only, matching the service's "TV units" item. Not the television or electronics (e-waste guide), not a chest of drawers (#77) and not a wardrobe (#23), which it links. Wall-mounted units and fitted media walls must be unfixed and electrically clear before collection |
| Thu 24 Dec | #85 | Bookcase disposal in Dubai: shelves and tall units | bookcase disposal dubai | `/services/furniture-removal` | Freestanding bookcases, cube shelving and unfixed display cabinets only, matching the service's "Bookcases" item. Not the books themselves (#64), not wardrobes (#23), not chests of drawers (#77) and not TV units (#84), which it links. Wall-mounted shelving tracks and fitted alcoves must be unfixed first |
| Thu 24 Dec | #86 | Vacuum cleaner disposal in Dubai: corded and cordless | vacuum cleaner disposal dubai | `/services/e-waste-removal` | Corded canisters, cordless stick vacuums, wet-dry units and robot vacuums on their own. Not general appliance drop-off (#43) or battery disposal (#33), which it links. Detachable lithium packs must be declared; swollen or leaking packs stay out of the truck. No data-destruction certificates for Wi-Fi robot vacuums |
| Fri 25 Dec | #87 | Blinds disposal in Dubai: roller, Venetian and tracks | blinds disposal dubai | `/services/junk-removal` | Window blinds, roller tubes, Venetian slats, vertical tracks and unfixed blind motors once off the wall or pelmet. Not curtains, carpets or rugs (#60), not move-out deposit rules (#29) and not batteries (#33), which it links. Crews do not work at height to uninstall ceiling pelmets or disconnect hard-wired motors |
| Fri 25 Dec | #88 | Armchair disposal in Dubai: accent chairs and ottomans | armchair disposal dubai | `/services/sofa-removal` | Freestanding upholstered armchairs, accent chairs, swivel lounge chairs and living-room ottomans only, matching the service's "Armchairs" and "Ottomans" items. Not multi-seat sofas, recliners or sofa beds (#12), not electric massage chairs (#80), not office task chairs (#16), not ottoman storage beds (#31) and not outdoor loungers (#51), which it links |
| Sat 26 Dec | #89 | Coffee machine disposal in Dubai: home and office units | coffee machine disposal dubai | `/services/appliance-removal` | Domestic capsule or bean-to-cup machines and plumbed office or café espresso units on their own. Not full restaurant clear-outs (#42), not general appliance drop-offs (#43) and not microwaves (#76), which it links. Plumbed machines must be disconnected from water and inline filters by a technician first; boilers cooled and drained |
| Sat 26 Dec | #90 | Office partition disposal in Dubai: screens and cubicles | office partition disposal dubai | `/services/office-clearance` | Freestanding desk dividers, acoustic screens and modular cubicle panels, matching the service's "Partitions" item. Not desks, chairs and filing cabinets (#16), not full office relocation checklists (#05) and not free-zone passes (#22), which it links. Fixed full-height gypsum or glass fit-out walls must be stripped by a fit-out contractor and electrically isolated first |
| Sun 27 Dec | #91 | Planter disposal in Dubai: heavy pots and dead plants | planter disposal dubai | `/services/garden-waste-removal` | Concrete, terracotta, ceramic, plastic and fibreglass planters, flower pots and balcony troughs only, matching the service's "Planters" item. Not green cuttings (#08), not palm fronds (#30), not excavated garden soil and turf (#52) and not general balcony clutter (#49), which it links. Loose soil from tower balconies must be bagged or quoted for bagging so lifts stay clean |
| Sun 27 Dec | #92 | Light fixture disposal in Dubai: lamps and chandeliers | light fixture disposal dubai | `/services/junk-removal` | Removed chandeliers, ceiling pendants, wall sconces and freestanding floor or table lamps once electrically isolated and off the ceiling or wall. Not ceiling fans (#74), not general e-waste (e-waste guide) and not batteries (#33), which it links. Crews do not work at height on ladders or disconnect live wiring. Lamps and fluorescent tubes follow Dubai Municipality's Waste Segregation Guide |
| Mon 28 Dec | #93 | Dehumidifier disposal in Dubai: refrigerant and tanks | dehumidifier disposal dubai | `/services/appliance-removal` | Portable compressor and desiccant household dehumidifiers on their own. Not fridges and freezers (#06), not split AC units (#39) and not general appliance drop-offs (#43), which it links. Refrigerant lines must stay intact; water tank and continuous-drain hose emptied and dried before collection |
| Mon 28 Dec | #94 | Home desk disposal in Dubai: study and standing desks | home desk disposal dubai | `/services/furniture-removal` | Residential study desks, motorised sit-stand frames, glass computer desks and corner gaming desks only, matching the service's "Desks and office chairs" item. Not commercial office furniture clear-outs (#16), not office partitions (#90) and not IT hardware wiping (#27), which it links. Wall-mounted drop-leaf or floating desks must be unfixed before collection |
| Tue 29 Dec | #95 | Air purifier disposal in Dubai: HEPA units and filters | air purifier disposal dubai | `/services/e-waste-removal` | Domestic and office HEPA air purifiers, purifier-humidifier combos and spent filter cartridges on their own. Not refrigerant dehumidifiers (#93), not split AC units (#39) and not general appliance drop-offs (#43), which it links. Dust-loaded filters are bagged first; units with internal UV-C lamps are kept intact for e-waste recycling |
| Tue 29 Dec | #96 | Gypsum board disposal in Dubai: drywall and offcuts | gypsum board disposal dubai | `/services/construction-debris-removal` | Unfixed plasterboard sheets, drywall offcuts, bagged gypsum dust and loose metal stud channels after a refit, matching the service's "Gypsum board" item. Not general rubble and tiles (#38), not renovation waste rules (#04) and not skip hire vs truck (#10), which it links. Crews do not demolish standing gypsum ceilings or walls and do not supply skips |
| Wed 30 Dec | #97 | Coffee table disposal in Dubai: low tables and nests | coffee table disposal dubai | `/services/furniture-removal` | Low living-room coffee tables, side tables, nesting sets and lift-top storage tables only. Not dining tables and chairs (#55), not TV units (#84) and not glass mirrors (#79), which it links. Loose glass or stone slabs are wrapped separately; solid glued tables are not sawn in half |
| Wed 30 Dec | #98 | Patio heater disposal in Dubai: mushroom and infrared | patio heater disposal dubai | `/services/junk-removal` | Freestanding gas mushroom or pyramid patio heaters (without the cylinder) and unfixed electric infrared terrace heaters. Not barbecues (#67), not outdoor seating (#51) and not hazardous gas cylinders (#53), which it links. LPG cylinders return to the gas supplier; weighted water or sand bases are drained first; wall-mounted electric heaters are disconnected by an electrician before collection |
| Thu 31 Dec | #99 | Speaker disposal in Dubai: soundbars and home audio | speaker disposal dubai | `/services/e-waste-removal` | Wired home speakers, soundbars, subwoofers, AV receivers and Bluetooth speakers on their own, matching the service's "Speakers" item. Not TV units (#84), not general e-waste (e-waste guide) and not batteries (#33), which it links. Wall-mounted soundbars and surround brackets must be unfixed first; swollen lithium Bluetooth batteries stay out of the truck |
| Thu 31 Dec | #100 | Laminate flooring disposal in Dubai: planks and underlay | laminate flooring disposal dubai | `/services/construction-debris-removal` | Lifted click-lock laminate planks, engineered wood, parquet boards, foam underlay and skirting offcuts after a flooring refit. Not carpets, rugs, curtains or vinyl rolls (#60), not gypsum board (#96) and not general renovation rules (#04), which it links. Crews do not pull up glued or nailed flooring; planks are bundled once lifted by the contractor |
| Fri 01 Jan | #101 | Shoe cabinet disposal in Dubai: hallway racks and units | shoe cabinet disposal dubai | `/services/furniture-removal` | Slim tilt-front shoe cabinets, freestanding hallway shoe cupboards and wooden or metal shoe racks once unscrewed from the wall and emptied. Not wardrobes (#23), not chests of drawers (#77) and not mirror cabinets (#79), which it links. Unfasten anti-tip wall brackets first; clean wearable shoes go separately for charity or reuse |
| Fri 01 Jan | #102 | Water filter disposal in Dubai: RO tanks and cartridges | water filter disposal dubai | `/services/appliance-removal` | Disconnected under-sink reverse-osmosis filter systems, pressurised RO storage tanks, whole-house villa filter canisters and spent cartridges. Not freestanding water coolers (#75), not hot-water geysers (#62) and not kitchen strip-outs (#26), which it links. Plumbing valves, drain saddles and electrical booster pumps must be isolated and disconnected by a plumber or filter technician first |
| Sat 02 Jan | #103 | Pool table disposal in Dubai: slate beds and frames | pool table disposal dubai | `/services/junk-removal` | Slate-bed and MDF-bed pool, snooker, billiard and foosball tables on their own. Not dining tables (#55), not pianos (#70) and not general no-lift stair carries (#35), which it links. No precision billiard relocation, re-levelling or re-clothing; wall-mounted cue racks must be unscrewed beforehand |
| Sat 02 Jan | #104 | Clearing a maid's room in Dubai: narrow doors and beds | maid room clearance dubai | `/services/house-villa-clearance` | Compact apartment and villa maid's rooms used as bedrooms or overflow storage, matching the service's "maids' room" inclusion. Not full villa checklists (#09), not garages and storerooms (#24) and not general move-out checklists, which it links. Focuses on narrow doorways, single metal or bunk frames, stacked boxes and attached bathroom chemicals |

## After day 30

1. Pull Search Console queries for each new URL and record real impressions in [keyword-map.md](keyword-map.md). Replace "Not verified" only with measured data.
2. Merge or 301 any guide that ranks for the same queries as another page, and log it in [cannibalization-report.md](cannibalization-report.md).
3. Re-run the site audit. 60 new URLs is far over the 5-page trigger in [readme.md](readme.md#re-auditing).
4. Plan the next month from the queries the new guides actually attract.

## Refresh cycle

| Content | Review every | Check |
|---|---|---|
| Guides with `sources` (rules, fines, drop-off points, charities) | 6 months | Links still work and facts are still current. Set `updated`. |
| Area pages | 12 months | New buildings or access changes, and the photo |
| Service pages | 12 months, or when the service changes | Inclusions, FAQs, claims and the "Related guides" block |
| This plan | Weekly during the 30 days, then monthly | Slipped guides, verification status, and Search Console data once available |
