export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title?: string; body: string }
  | { type: "quote"; text: string; cite?: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date. Update when you revise a post. */
  date: string;
  /** ISO date. Shown on the page and used for sitemap lastModified when set. */
  updated?: string;
  readMinutes: number;
  tag: string;
  blocks: Block[];
  sources?: { label: string; url: string }[];
  relatedService: string;
};

const PUBLISHED = "2026-11-04";

export const posts: Post[] = [
  {
    slug: "dubai-municipality-free-bulky-waste-vs-private-junk-removal",
    title: "Free municipal pickup or paid junk removal in Dubai?",
    description:
      "Dubai Municipality runs a free bulky waste service. Here's how it works, where it doesn't reach, and when paying for junk removal makes sense.",
    date: PUBLISHED,
    readMinutes: 4,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "We run a paid service, so here's something you might not expect us to say: if you live in a villa, you aren't in a hurry, and your items are ready to go, Dubai Municipality's free bulky waste service may be all you need.",
      },
      { type: "h2", text: "How the municipal service works" },
      {
        type: "p",
        text: "Residents can ask for a bulky waste collection by calling or messaging the municipality on 800900, or through its digital channels. A municipality employee then calls to arrange the pickup. Published reports describe collection happening within a few days, in the early morning.",
      },
      {
        type: "p",
        text: "Details can change, so check the current terms with Dubai Municipality before relying on them.",
      },
      { type: "h2", text: "Where it doesn't reach" },
      {
        type: "p",
        text: "Published details say the service doesn't cover free zones or real estate development zones, and that it has access limits for high-rise buildings. For many residents of newer master communities and towers, that matters. Even where it's available, you can't count on a crew carrying a wardrobe down from your bedroom.",
      },
      { type: "h2", text: "When a private crew is worth paying for" },
      {
        type: "ul",
        items: [
          "You live in a tower, a free zone or a development outside the service area",
          "You need the items carried from inside the property",
          "You have a deadline, such as a handover, an inspection or a delivery",
          "Things need dismantling first",
          "It's a mixed load, or a whole property, rather than a few bulky items",
        ],
      },
      { type: "h2", text: "The quick decision" },
      {
        type: "p",
        text: "Check whether your address is eligible. If it is, and the items are easy to reach and you can wait a few days, the free option is hard to beat. If you need speed, carrying or a full clear-out, send us a photo and compare the price.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "how-junk-removal-is-priced-in-dubai",
    title: "How to lower your junk removal quote in Dubai",
    description:
      "Five ways to bring a junk removal quote down in Dubai: one trip, bagged items, and booking the service lift before the crew arrives.",
    date: PUBLISHED,
    updated: "2026-11-26",
    readMinutes: 2,
    tag: "Pricing",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "What sets a junk removal price in Dubai is explained on our [junk removal prices](/pricing) page. This guide is only about the part you can change before you accept a quote.",
      },
      { type: "h2", text: "Five ways to lower your quote" },
      {
        type: "ul",
        items: [
          "Do it all in one trip rather than booking twice",
          "Bag loose items ahead of time",
          "Move small things nearer the door, if you can do so safely",
          "Book the service lift before we come, so the crew doesn't have to wait",
          "Be flexible on the day, as we can sometimes fit you in alongside a nearby job",
        ],
      },
      { type: "h2", text: "Watch out for a price that looks too low" },
      {
        type: "p",
        text: "Be careful with a very low price given without seeing any photos. It often grows on the day with added fees for stairs, labour or fuel. Ask whether the quote covers carrying, loading, transport and disposal, because that's the full job. The [pricing page](/pricing) lists what a fixed quote on this site includes.",
      },
      {
        type: "p",
        text: "Ask how the waste will be disposed of as well. An unusually cheap operator may be cutting corners there, and illegal dumping is the last thing you want connected to your home or business.",
      },
    ],
  },
  {
    slug: "dubai-move-out-junk-checklist",
    title: "The Dubai move-out checklist for what you're not taking",
    description:
      "A week-by-week plan for clearing a Dubai rental before handover, covering building permits, lift slots, donations and last-minute leftovers.",
    date: PUBLISHED,
    readMinutes: 4,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "Moving out in Dubai has its own rhythm. Your building's rules, your landlord's inspection and the lift schedule all affect the plan. Here's how to deal with everything that isn't coming with you.",
      },
      { type: "h2", text: "Three to four weeks out" },
      {
        type: "ul",
        items: [
          "Read the move-out section of your tenancy contract",
          "Ask building management what permit, NOC or deposit they need",
          "Compare your furniture with the landlord's inventory if the flat came furnished",
          "Start three piles: keep, give away and throw away",
        ],
      },
      { type: "h2", text: "Two weeks out" },
      {
        type: "ul",
        items: [
          "List good items for sale or offer them to friends",
          "Book the service lift for your moving day",
          "Get a quote for removing what's left over, with photos of the larger pieces",
          "Arrange any cleaning or repainting your contract calls for",
        ],
      },
      { type: "h2", text: "Moving week" },
      {
        type: "ul",
        items: [
          "Defrost the fridge the day before it goes",
          "Clear the balcony, storage cage and parking space, which are all easy to forget",
          "Have your movers go first, then let the junk crew clear what remains",
          "Take dated photos of the empty flat for your records",
        ],
      },
      { type: "h2", text: "The mistake to avoid" },
      {
        type: "p",
        text: "Don't leave furniture in the corridor or the bin room. Buildings can charge for removing it, and it can turn into a dispute just as you're trying to get your deposit back.",
      },
    ],
  },
  {
    slug: "how-to-dispose-of-a-mattress-in-dubai",
    title: "How to get rid of an old mattress in Dubai",
    description:
      "Your real options for an old mattress in Dubai, from retailer take-back to municipal pickup and paid removal, plus what to do about bed bugs.",
    date: PUBLISHED,
    readMinutes: 3,
    tag: "How-to",
    relatedService: "mattress-removal",
    blocks: [
      {
        type: "p",
        text: "A mattress won't go in the bin room, and it's miserable to carry alone. You've got four realistic options, and the best one depends on the condition of the mattress and on where you live.",
      },
      { type: "h2", text: "1. Ask your retailer" },
      {
        type: "p",
        text: "If you're buying a new mattress, ask about take-back before you pay. Some retailers will offer it, sometimes for a fee, and it's the easiest option when it's available.",
      },
      { type: "h2", text: "2. Give it away" },
      {
        type: "p",
        text: "A clean mattress in good condition may find a new home through community groups or local charities. Be honest about its age, and check that it's wanted first. Many charities won't accept used mattresses for hygiene reasons.",
      },
      { type: "h2", text: "3. Use the municipal bulky waste service" },
      {
        type: "p",
        text: "If your address qualifies, Dubai Municipality's bulky waste service is free. It doesn't cover everywhere, and it has limits in high-rise buildings, so check first.",
      },
      { type: "h2", text: "4. Book a removal crew" },
      {
        type: "p",
        text: "This is the option for when you want it taken from the bedroom, or when you're dealing with a tower, a tight deadline or more than just the mattress. Combining the mattress with the bed frame usually gives the best value.",
      },
      { type: "h2", text: "What if it has bed bugs?" },
      {
        type: "p",
        text: "Don't drag it uncovered through the corridor. Wrap it fully in plastic, tell whoever's collecting it, and don't offer it to anyone else. Treating the room properly matters too, or a new mattress can become infested as well.",
      },
    ],
  },
  {
    slug: "e-waste-disposal-dubai",
    title: "E-waste in Dubai: what to do with old TVs, laptops and cables",
    description:
      "Why electronics shouldn't go in the general bin, how to protect your data before they leave, and the main ways to recycle e-waste in Dubai.",
    date: PUBLISHED,
    readMinutes: 3,
    tag: "Recycling",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Nearly every home has a drawer of dead chargers and an old laptop nobody wants to deal with. Electronics contain recoverable materials and components that shouldn't go to landfill, and Dubai has specialist capacity for handling them.",
      },
      { type: "h2", text: "First, protect your data" },
      {
        type: "ul",
        items: [
          "Back up anything you want to keep",
          "Sign out of accounts, including cloud and app stores",
          "Factory reset phones and tablets",
          "Wipe or remove hard drives, and use a specialist for business data",
        ],
      },
      { type: "h2", text: "Your options in Dubai" },
      {
        type: "p",
        text: "Enviroserve operates The Recycling Hub in Dubai Industrial City, a large facility for electronic and specialised waste. Check its current channels for how to send household items. Electronics retailers and community programmes may also run collection points, and these are ideal for small items.",
      },
      {
        type: "p",
        text: "Working devices have other routes too. A laptop that's slow for you may still be useful to someone else, so consider selling it or giving it away once you've wiped it.",
      },
      { type: "h2", text: "When to book a collection" },
      {
        type: "p",
        text: "Collection makes sense for items too large to carry, such as big TVs, for office equipment in bulk, or when e-waste is part of a larger clear-out.",
      },
      { type: "h2", text: "A note on batteries" },
      {
        type: "p",
        text: "Swollen or damaged lithium batteries can catch fire. Don't put them in the bin, and don't pack them in with other electronics. Keep them away from anything flammable, and tell your collector about them.",
      },
    ],
    sources: [
      { label: "Dubai Industrial City: Enviroserve's recycling plant", url: "https://dubaiindustrialcity.ae/media/press-release/enviroserve-launches-world-largest-integrated-e-waste-and-specialised-recycling-plant" },
    ],
  },
  {
    slug: "junk-pickup-from-a-dubai-tower",
    title: "Getting bulky junk out of a Dubai tower without the drama",
    description:
      "Service lifts, loading bays, permits and working hours. What to check with your building before a junk pickup, so the crew isn't turned away.",
    date: PUBLISHED,
    readMinutes: 3,
    tag: "Dubai guide",
    relatedService: "sofa-removal",
    blocks: [
      {
        type: "p",
        text: "In a Dubai tower, the hard part of removing a sofa is rarely the sofa. It's the building rules around it. A short conversation with reception beforehand can save you a wasted booking.",
      },
      { type: "h2", text: "Five questions for building management" },
      {
        type: "ul",
        items: [
          "Do bulky items need a permit or an NOC?",
          "How far ahead do I need to book the service lift?",
          "What times are allowed, and are weekends restricted?",
          "Where should the truck load, and is there a height limit?",
          "Do you need the crew's or the vehicle's details in advance?",
        ],
      },
      { type: "h2", text: "Measure the awkward items" },
      {
        type: "p",
        text: "If the piece is large, measure it and compare it with the service lift. Tell your crew the result. They'll know straight away whether it needs dismantling.",
      },
      { type: "h2", text: "On the day" },
      {
        type: "ul",
        items: [
          "Have the booking reference or permit ready",
          "Tell security when the crew is on the way",
          "Clear a route through the flat",
          "Keep your phone close, since the crew may need you to meet them",
        ],
      },
      { type: "h2", text: "If the booking falls through" },
      {
        type: "p",
        text: "Lift slots do get moved. Message your crew as soon as you hear, and they'll work out the next available time with you.",
      },
    ],
  },
  {
    slug: "how-to-dispose-of-old-furniture-in-dubai",
    title: "How to dispose of old furniture in Dubai: every option",
    description:
      "Sell it, give it away, book the free municipal pickup or hire a crew. How to dispose of old furniture in Dubai, and which route suits which piece.",
    date: "2026-11-13",
    readMinutes: 7,
    tag: "Dubai guide",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "There are four legal ways to dispose of old furniture in Dubai: sell it, give it away, book Dubai Municipality's free bulky waste pickup, or pay a crew to carry it out and take it away. Which one suits you depends on the condition of the piece, where you live and how soon it has to go.",
      },
      {
        type: "p",
        text: "Leaving it next to the bins isn't on the list. Below, we compare the four routes, show which suits which kind of furniture, and explain what changes between a tower and a villa.",
      },
      {
        type: "callout",
        title: "Need it gone this week?",
        body: "Send a photo of the pieces on WhatsApp and we'll reply with a fixed price before anything moves.",
      },
      { type: "h2", text: "The four routes for unwanted furniture" },
      { type: "h3", text: "Sell it" },
      {
        type: "p",
        text: "Branded, clean pieces in good condition often sell quickly in Dubai, because people arrive and leave all year. Listing sites such as dubizzle and local Facebook groups are the usual places to start.",
      },
      {
        type: "p",
        text: "Selling takes time, though. You photograph the piece, answer messages, agree a price and wait for the buyer to collect. Some buyers don't turn up. If you have a handover date, set a deadline for the sale and plan what happens to anything still unsold.",
      },
      { type: "h3", text: "Give it away or donate" },
      {
        type: "p",
        text: "Good furniture can go to a friend, a colleague, a neighbour, a community group or a charity. Giving away is faster than selling, because a free item attracts takers. The catch is the same: someone has to collect it, and they need to fit it through your doors and into their car.",
      },
      {
        type: "p",
        text: "Charities can be selective. Before you promise anything to an organisation, check what it currently accepts and whether it collects, because many turn down stained, broken or very large pieces.",
      },
      { type: "h3", text: "Dubai Municipality's bulky waste pickup" },
      {
        type: "p",
        text: "Dubai Municipality runs a free bulky waste service for furniture and electronics. Its services page says items are collected within three working days, and the service doesn't cover investment zones. A 2022 announcement adds that residents of real estate development zones and free zones aren't eligible. Requests go through the municipality's channels, including its 800900 hotline.",
      },
      {
        type: "p",
        text: "If you're eligible, the items are easy to reach and you can wait a few days, it's hard to beat. Our guide comparing the free municipal pickup with paid junk removal explains where it does and doesn't reach.",
      },
      { type: "h3", text: "Book a removal crew" },
      {
        type: "p",
        text: "A paid crew suits furniture that has to go on a set day, pieces that need carrying from inside the home or dismantling first, and anyone whose address the free service doesn't cover. You pay for the labour, the truck and the disposal, and in return it's done in one visit.",
      },
      {
        type: "p",
        text: "With us, you send photos, agree a fixed price, and the crew dismantles what needs dismantling, carries it from any floor and sweeps up. Usable pieces are reused or recycled where possible. Nothing is dumped.",
      },
      { type: "h3", text: "Why dumping beside the bin isn't an option" },
      {
        type: "p",
        text: "Dubai treats furniture left beside a bin as a violation, not a collection. Dubai's published public hygiene penalty schedule, Executive Council Resolution No. 14 of 2015, lists a fine of AED 1,000 for leaving goods near a waste container. Dubai's waste rules were updated by Law No. 18 of 2024, so check the Dubai Legislation Portal for the current amounts.",
      },
      {
        type: "p",
        text: "In a tower, bin rooms and corridors belong to the building. Management can charge you for clearing them, which is the last thing you need during a move-out inspection.",
      },
      { type: "h2", text: "Which route suits which piece" },
      { type: "h3", text: "Usable, branded pieces" },
      {
        type: "p",
        text: "Try to sell or give away anything in good condition first, especially solid wood, recognised brands, outdoor sets and children's furniture. List it two or three weeks before you need it gone. That gives you time to sell it, and time to book a pickup for whatever is left.",
      },
      { type: "h3", text: "Broken, stained or infested pieces" },
      {
        type: "p",
        text: "Nobody will buy a sagging sofa, a cracked table or a stained mattress, and charities will usually refuse them too. These go straight to the municipal pickup or a paid crew.",
      },
      {
        type: "p",
        text: "If you suspect bed bugs, say so when you book, so the crew can wrap the piece before it leaves the room. Don't drag an infested sofa through a shared corridor uncovered.",
      },
      { type: "h3", text: "Built-in wardrobes and heavy wood" },
      {
        type: "p",
        text: "Large wardrobes, solid wood beds and marble-topped tables are the pieces people underestimate. They often won't fit through a door or into a lift in one piece, and they're too heavy for a buyer to carry alone.",
      },
      {
        type: "p",
        text: "Check whether the wardrobe is fixed to the wall or belongs to the landlord before you plan its removal. If it's yours and freestanding, it will usually need taking apart before it can leave.",
      },
      { type: "h2", text: "Tower or villa: what changes" },
      { type: "h3", text: "Service lifts and move permits" },
      {
        type: "p",
        text: "In a tower, getting a bulky item from your flat to the street can be harder than finding it a new home. Many buildings ask you to book the service lift, and some treat furniture leaving the building like a move, which needs a permit from building or community management.",
      },
      {
        type: "p",
        text: "Ask reception before you agree a collection time with a buyer or a crew. A buyer who arrives without a lift slot may be turned away at the loading bay.",
      },
      { type: "h3", text: "Gate passes in gated communities" },
      {
        type: "p",
        text: "Villas are usually easier, with a driveway close to the door and no lift to book. Gated communities often ask for the visitor's or crew's details in advance, though. Register your buyer or crew with security before the day, and give them the gate name and your villa number.",
      },
      { type: "h2", text: "The four routes compared" },
      {
        type: "ul",
        items: [
          "Selling: you may earn a little back, but it can take days or weeks, you handle every message, and the buyer has to carry the piece out",
          "Giving away: it costs nothing and is usually faster than selling, but the taker still has to collect and carry it",
          "Municipal pickup: free, within three working days according to Dubai Municipality, but not for every address, and you need the items ready for collection",
          "Paid crew: you pay for the job, but it's done in one visit, any day that suits you, with the carrying, dismantling and disposal included",
        ],
      },
      {
        type: "p",
        text: "Most people mix the routes. They sell the good pieces, give away the rest of what's usable, and book one pickup for whatever is left at the end.",
      },
      { type: "h2", text: "How to prepare furniture for any collection" },
      {
        type: "ol",
        items: [
          "Empty every drawer and shelf, and check under cushions for keys and cards",
          "Take off glass tops and mirrors, and wrap them separately",
          "Keep the screws and fittings for anything you dismantle in a bag taped to the piece",
          "Measure large items against the doors and the lift",
          "Clear a route from the room to the door",
          "Book the service lift or register the visitor with security",
          "Take photos of the room once it's empty, in case of a later dispute",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I leave furniture next to the bins?" },
      {
        type: "p",
        text: "No. Dubai's public hygiene penalty schedule lists a fine for leaving goods near a waste container, and buildings can charge for clearing bin rooms and corridors. Use the municipal pickup or a crew instead.",
      },
      { type: "h3", text: "How fast is the free municipal pickup?" },
      {
        type: "p",
        text: "Dubai Municipality's services page says bulky waste is collected for free within three working days, outside investment zones. Check the current terms with the municipality before you rely on a date.",
      },
      { type: "h3", text: "Is it worth paying to have old furniture removed?" },
      {
        type: "p",
        text: "It usually is when you're on a deadline, live in a tower or an area the free service doesn't cover, or have heavy pieces that need dismantling. For a few easy items at an eligible villa with no rush, the free route makes more sense.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: services (bulky waste disposal)", url: "https://www.dm.gov.ae/dubai-municipality-services/" },
      { label: "Dubai Municipality: free bulky waste disposal service (July 2022)", url: "https://www.dm.gov.ae/dubai-municipality-promotes-waste-segregation-through-free-bulky-waste-disposal-service/" },
      { label: "Dubai Municipality: Waste Segregation Guide (800900 bulky waste hotline)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "move-out-permit-dubai",
    title: "Move-out permits in Dubai: how the NOC and gate pass work",
    description:
      "Who issues a move out permit in Dubai, the documents they ask for, how far ahead to apply, and the common reasons a permit gets held up.",
    date: "2026-11-13",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "A move-out permit is your community's or building's written permission to take furniture and belongings out on a set date. In most Dubai master communities you apply online to the community management company, usually with ID and tenancy documents such as your Ejari. Approval typically takes one to two working days if the paperwork is in order.",
      },
      {
        type: "p",
        text: "The details differ by developer and by building, so treat this as the general process and check your own portal before you book anything. Apply at least a week before you move, not the day before.",
      },
      { type: "h2", text: "What a move-out permit is and who issues it" },
      {
        type: "p",
        text: "Dubai's master communities are run by community management companies, which are usually part of the developer. They control access to the community and to each building's service lift and loading bay. The permit tells their security team that furniture leaving on a certain day is authorised, and who is carrying it.",
      },
      {
        type: "p",
        text: "Two of the largest developers show how it works. In Emaar communities such as Dubai Hills Estate, permits go through Emaar Community Management, on the Sakani portal or the Emaar One app. Nakheel residents and homeowners apply through the My Nakheel app or the Nakheel Online Services website.",
      },
      {
        type: "p",
        text: "Standalone buildings outside a master community usually handle it themselves. Ask the building manager or reception what they need. Some call it a move-out permit, some a gate pass, and some just a no-objection letter, or NOC.",
      },
      { type: "h2", text: "Documents you're likely to need" },
      { type: "h3", text: "Tenancy, ID and account status" },
      {
        type: "p",
        text: "Nakheel publishes its list. Owners provide the title deed or the sales and purchase agreement, plus their Emirates ID, passport and visa copy. Tenants provide the Ejari, plus the owner's Emirates ID, passport and visa copy, so ask your landlord or agent for those early.",
      },
      {
        type: "p",
        text: "For Emaar communities, Bayut lists a visa or Emirates ID and the Ejari tenancy registration. Other developers and buildings ask for similar proof that you're the registered occupant.",
      },
      {
        type: "p",
        text: "Some communities also want to see that the property's community fees are paid. Bayut notes that landlords who are behind on maintenance fees have to settle them, which can hold up a tenant's permit. If you rent, ask your landlord or agent early whether the service charges are up to date.",
      },
      {
        type: "p",
        text: "The form for your community lists exactly what it needs. Have clear scans of each document ready before you start, so the application goes in complete the first time.",
      },
      { type: "h3", text: "Mover or crew details" },
      {
        type: "p",
        text: "The application usually asks who is doing the moving. Emaar's form, as Bayut describes it, asks for the date and time, the moving company's name, the supervisor's name and number, and a security representative's name and number.",
      },
      {
        type: "p",
        text: "Some communities make the company apply as well. Nakheel says that when a third-party moving company is involved, it must submit its own daily pass request one to two working days before the date.",
      },
      {
        type: "p",
        text: "That means you need to book your movers, and any junk removal crew, before you apply. Ask each company for the name and mobile number of the person in charge on the day. If two companies are coming, for example movers in the morning and a clearance crew in the afternoon, check whether the permit needs to list both.",
      },
      { type: "h2", text: "Lead times and booking the service lift" },
      {
        type: "p",
        text: "Nakheel recommends applying three to four working days before the move-out date, because approvals typically take one to two days. Bayut reports that Emaar permits on Sakani can arrive within one business day, as long as the details and documents are correct. Treat those as minimums, not a plan.",
      },
      {
        type: "p",
        text: "A permit and a service lift slot are separate bookings. The permit is from the community. The lift is booked with your building's management, and popular slots at the end of the month go first. A sensible order is:",
      },
      {
        type: "ol",
        items: [
          "Two to three weeks out: ask building management what they need and how far ahead lift slots fill up",
          "Ten days out: book your movers and any clearance crew, and get the supervisor details",
          "One week out: book the service lift, then apply for the permit with the lift time on it",
          "Two days out: check the permit is approved and send a copy to every company coming",
          "On the day: keep the permit on your phone for the crew to show security",
        ],
      },
      { type: "h2", text: "Does junk removal need a permit too?" },
      {
        type: "p",
        text: "Often, yes. To a building's security team, a crew carrying a sofa out looks the same as a mover. Many buildings ask for a permit or a lift booking whenever bulky items leave, even if you aren't moving out.",
      },
      {
        type: "p",
        text: "Before booking a clearance, ask reception one direct question: \"Do I need a permit or a lift booking to have old furniture collected?\" If the answer is yes, apply as you would for a move, with the clearance company as the mover. Our guide to getting bulky junk out of a Dubai tower covers the lift and loading bay questions to ask.",
      },
      {
        type: "callout",
        title: "Clearing what you're not taking",
        body: "If the furniture that's staying behind can go on the same permit and lift slot as your move, you avoid a second booking. Send us photos and your lift time, and we'll give you a fixed price for that slot.",
      },
      { type: "h2", text: "Common reasons permits are delayed" },
      {
        type: "ul",
        items: [
          "Unpaid community or service charges on the property",
          "An Ejari that has expired, or names that don't match the ID on the application",
          "Missing mover details, or a supervisor whose number doesn't answer",
          "Applying for a date or time when the service lift isn't available",
          "Applying the day before, then hitting a weekend or a public holiday",
          "Changing the moving date without updating the permit",
        ],
      },
      {
        type: "p",
        text: "Most of these come down to timing. Applying a week ahead leaves room to fix a rejected application without moving your date.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I move out without a permit?" },
      {
        type: "p",
        text: "In a community or building that requires one, you shouldn't try. Security checks movements at the gates and loading bays, and a moving truck or crew without a permit can be turned away, leaving you paying for a wasted booking.",
      },
      { type: "h3", text: "Is there a fee or a refundable deposit?" },
      {
        type: "p",
        text: "Nakheel states there is no fee for a move-out permit, and Bayut reports no fee for Emaar's permit documentation. Buildings set their own rules on lift protection or damage deposits, so ask management when you book the service lift, and get any deposit terms in writing.",
      },
      { type: "h3", text: "What if my moving date changes?" },
      {
        type: "p",
        text: "A permit is issued for a specific date, so change it rather than turning up on a different day. Nakheel, for example, handles reschedules by email through its community team, and accepts them depending on availability.",
      },
    ],
    sources: [
      { label: "Nakheel: move-out permit FAQs (how to apply, documents, timing, fees)", url: "https://www.nakheel.com/en/contact-us" },
      { label: "Bayut: how to obtain an Emaar move-in and move-out permit (updated October 2026)", url: "https://www.bayut.com/mybayut/emaar-move-in-out-permit" },
    ],
  },
  {
    slug: "junk-removal-quote-from-photo",
    title: "How to get a junk removal quote in Dubai from one photo",
    description:
      "The photos and details that turn a WhatsApp message into a fixed junk removal quote in Dubai, and how to stop the price changing on the day.",
    date: "2026-11-14",
    updated: "2026-11-26",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "To get an accurate junk removal quote in Dubai, send clear photos of everything that's going, plus four details: the area, the floor, whether there's a service lift, and where a truck can park. With that, we can agree a fixed price before anyone arrives, and the price shouldn't change on the day.",
      },
      {
        type: "p",
        text: "Most quotes that change do so because something was missing from the first message, not because of the crew. Here's what to photograph, what to write, and how to show the items that are hard to judge from a picture.",
      },
      { type: "h2", text: "The five photos that get a fixed price fast" },
      {
        type: "p",
        text: "One photo can be enough for a single sofa. For anything more, these five cover almost every job:",
      },
      {
        type: "ol",
        items: [
          "The whole pile: stand back and get everything that's going in one frame, so the crew can judge the volume",
          "Each large piece on its own: wardrobes, beds, sofas, appliances and tables, taken straight on rather than from above",
          "Anything broken, wet or unusual: a collapsed bed, a leaking fridge, a mirror or a glass top",
          "The route out: the corridor, the stairs, the door to the lift or the gate, especially if anything is narrow or tight",
          "The loading point: the building entrance, the loading bay or the villa driveway, so the crew knows where the truck will stand",
        ],
      },
      {
        type: "p",
        text: "Take the photos in daylight or with the lights on, and hold the phone level. A dark, close-up shot of the corner of a sofa doesn't show how big it is.",
      },
      {
        type: "callout",
        title: "Ready to send?",
        body: "Message the photos and details to us on WhatsApp. We reply with a fixed price, and nothing is booked until you agree it.",
      },
      { type: "h2", text: "Details to include with the photos" },
      {
        type: "p",
        text: "Photos show what's going. These details tell the crew what it will take to get it out:",
      },
      {
        type: "ul",
        items: [
          "Area and building or community, for example \"JVC, a mid-rise building\" or \"Mirdif, a villa\"",
          "The floor, and whether there's a lift big enough for furniture, or only stairs",
          "Whether the building needs a service lift booking or a move permit, and if you have one yet",
          "Parking: a loading bay, a basement with a height limit, roadside only, or a driveway",
          "A location pin, which saves the crew searching for the right entrance",
          "The day and time you'd like, and any deadline, such as a handover or an inspection",
          "Anything that needs dismantling, disconnecting or carrying from a storeroom, balcony or roof",
        ],
      },
      {
        type: "p",
        text: "In a tower, the building's rules can matter as much as the items. If you're not sure what your building needs, ask reception before you book, and include the answer in your message.",
      },
      { type: "h2", text: "Showing heavy or awkward items" },
      {
        type: "p",
        text: "Some things are hard to judge from a photo. A little extra detail stops them becoming a surprise on the day.",
      },
      { type: "h3", text: "Give a sense of size" },
      {
        type: "p",
        text: "For big pieces, add rough measurements or put something familiar beside them, such as a chair or a door. \"A wardrobe about two metres tall and three doors wide\" is far more useful than \"a big wardrobe\".",
      },
      { type: "h3", text: "Say what it's made of" },
      {
        type: "p",
        text: "Two tables can look the same in a photo and weigh very different amounts. Mention marble, granite, glass, solid wood or metal, and anything a single person can't lift. The same goes for bags. Say whether they hold clothes, or tiles and rubble.",
      },
      { type: "h3", text: "Mention anything fixed or connected" },
      {
        type: "p",
        text: "Say if a wardrobe is screwed to the wall, a washing machine is still plumbed in, or a bed is bolted together. It changes the tools and time needed, and some fixed items belong to the landlord, so check before you include them.",
      },
      { type: "h3", text: "Don't forget the hidden spaces" },
      {
        type: "p",
        text: "Storerooms, balconies, maid's rooms, under-bed drawers and parking spaces fill up without anyone noticing. Open them and photograph them too, even if you think they're nearly empty.",
      },
      { type: "h2", text: "Why quotes change on the day, and how to avoid it" },
      {
        type: "p",
        text: "A fixed price is only as good as the information behind it. These are the usual reasons a price has to be looked at again:",
      },
      {
        type: "ul",
        items: [
          "More items than the photos showed, often from a storeroom or balcony",
          "The lift is out of service, too small, or not booked, so everything goes down the stairs",
          "The building turns the crew away because there's no permit or lift slot",
          "Items aren't ready: wardrobes still full, or appliances still connected",
          "Something is far heavier than it looked, such as bags of tiles described as \"some bags\"",
        ],
      },
      {
        type: "p",
        text: "Every one of these can be prevented before the day. Send photos of everything, book the lift, empty what needs emptying, and send a photo of any new item as soon as you add it, so it can be priced before the crew sets out.",
      },
      {
        type: "h2",
        text: "Quoting from overseas or through an agent",
      },
      {
        type: "p",
        text: "If you're not at the property, ask your agent, tenant or concierge to take the five photos and share the location pin. We agree the fixed price and payment arrangement with you on WhatsApp before the crew goes in, and we send completion photos once the space is cleared.",
      },
      {
        type: "p",
        text: "How the price itself is worked out is explained on our pricing page, and you can reach us through our contact page or on WhatsApp. This guide is only about giving the crew what it needs to price the job right the first time.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a photo quote free?" },
      {
        type: "p",
        text: "Yes. Quotes are free, there's no call-out fee, and you're under no obligation to book. You pay after the job is done.",
      },
      { type: "h3", text: "Can I get a quote for just one item?" },
      {
        type: "p",
        text: "Yes. One clear photo of a single sofa, mattress or appliance, with the area, floor and lift details, is usually all that's needed.",
      },
      { type: "h3", text: "What if I find more things after I've been quoted?" },
      {
        type: "p",
        text: "Send a photo of the extra items before the collection day. The price can be updated in advance, rather than on the doorstep.",
      },
    ],
  },
  {
    slug: "renovation-waste-rules-dubai",
    title: "Construction waste disposal in Dubai: rules for residents",
    description:
      "Where renovation debris can and can't go in Dubai, who is responsible for removing it, what the law and fines say, and how to handle a small DIY job.",
    date: "2026-11-14",
    updated: "2026-11-26",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Construction waste disposal in Dubai has one basic rule: renovation debris must go to a designated disposal site in an authorised vehicle. It can't go in community bins, building corridors or on empty land.",
      },
      {
        type: "p",
        text: "Under Dubai's waste law, the person who produces the waste is responsible for getting it there. On most renovations that's the contractor, so the simplest protection is to write debris removal into your contract before the work starts.",
      },
      { type: "h2", text: "What counts as construction and demolition waste" },
      {
        type: "p",
        text: "Dubai Municipality describes construction and demolition waste as the residues from building or knocking down buildings and infrastructure, mainly concrete, bricks, gypsum, wood, glass, metals and plastic. A home renovation produces a smaller version of the same thing:",
      },
      {
        type: "ul",
        items: [
          "Broken tiles, rubble and old screed",
          "Gypsum board and old false ceilings",
          "Kitchen cabinets, worktops and old sanitary ware",
          "Doors, frames, skirting and wood offcuts",
          "Cable, pipe and metal fittings",
          "Packaging from the new materials",
        ],
      },
      {
        type: "p",
        text: "Paint tins, solvents, adhesives and other chemicals are different. They can be hazardous, so keep them out of the general debris and ask your contractor how they'll be disposed of.",
      },
      { type: "h2", text: "Where it must not go" },
      { type: "h3", text: "Public places and empty land" },
      {
        type: "p",
        text: "Law No. 18 of 2024, Dubai's waste management law, says that no person may dump, discard, place or otherwise dispose of any waste in public places. The law's definition of a public place includes vacant land plots. The empty plot at the end of the road isn't a disposal site, however convenient it looks.",
      },
      { type: "h3", text: "Community and building bins" },
      {
        type: "p",
        text: "Household bins are for household waste. A few bags of rubble can split a bin and block it for everyone else. Dubai's published public hygiene penalty schedule also lists a fine for leaving goods or equipment next to a waste container.",
      },
      { type: "h3", text: "Corridors, stairwells and car parks" },
      {
        type: "p",
        text: "In a tower, bags of debris left outside the flat or in the car park are a fire and access risk, and they're the building's problem until someone moves them. Most buildings set their own rules for renovation works, so check with management before the work starts and keep debris inside the property until it's collected.",
      },
      { type: "h2", text: "Who is responsible: you or your contractor" },
      {
        type: "p",
        text: "Law No. 18 of 2024 requires a waste producer to transport the waste generated from its activities to disposal sites using authorised vehicles. Dubai Municipality's 2023 circular on sorting construction waste is addressed to contractors and engineering consultants, not homeowners.",
      },
      {
        type: "p",
        text: "In practice, when you hire a contractor, the contractor is producing the debris. When you knock out a bathroom yourself, you are. Either way, the debris has to leave by a legitimate route, and if it's dumped, the building and your neighbours will remember where it came from.",
      },
      { type: "h3", text: "Put debris removal in the contract" },
      {
        type: "p",
        text: "Before you sign, make sure the quote or contract says, in writing:",
      },
      {
        type: "ul",
        items: [
          "That removing all debris from the property is included in the price",
          "How often it will be removed, for example at the end of each stage, so it doesn't pile up",
          "Who will collect it, and where it will be taken",
          "That old fittings you want to keep, such as a vanity or light fittings, are set aside, not thrown out",
          "That corridors, lifts and shared areas will be protected and left clean",
        ],
      },
      {
        type: "p",
        text: "If your community or building requires approval for the renovation, read its conditions on debris and working hours, and give your contractor a copy.",
      },
      { type: "h2", text: "Sorting materials as Dubai Municipality describes" },
      {
        type: "p",
        text: "Dubai Municipality's Circular No. 12-10-1 of 2023 asks contractors to separate and sort construction waste on site before it's transported, for example into concrete, rebar, wood, tiles and plastic. It also asks them to remove reusable parts such as doors, windows, aluminium and cables before demolition.",
      },
      {
        type: "p",
        text: "The circular is written for construction sites, but the same idea makes a home renovation easier:",
      },
      {
        type: "ul",
        items: [
          "Keep heavy material, such as tiles and rubble, apart from bulky light material like cabinets and packaging",
          "Set aside metal, which is easy to recycle",
          "Take doors, fittings and sanitary ware out whole if someone could reuse them",
          "Keep anything hazardous completely separate",
        ],
      },
      {
        type: "p",
        text: "Sorted debris is quicker to load, and whoever collects it can see exactly what they're taking.",
      },
      { type: "h2", text: "Small DIY jobs: practical steps" },
      {
        type: "p",
        text: "Retiling a bathroom or taking out a kitchen yourself still produces a surprising amount of waste. A typical small job goes like this:",
      },
      {
        type: "ol",
        items: [
          "Check your building's or community's rules on renovation works, working hours and debris",
          "Bag rubble in strong bags, and only fill them to a weight one person can lift",
          "Keep the bags inside the property, on a protected floor, not in the corridor",
          "Book the service lift for collection day if you're in a tower",
          "Book a collection that will take it to a proper disposal site, and ask where it's going",
          "Sweep the route afterwards, so the building has nothing to complain about",
        ],
      },
      {
        type: "p",
        text: "When you send us a photo on WhatsApp for a quote, say what's in the bags. Tiles and rubble weigh far more than they look, and that affects the vehicle and the crew needed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "What is the fine for dumping debris in Dubai?" },
      {
        type: "p",
        text: "Executive Council Resolution No. 14 of 2015 lists AED 1,000 for disposing of waste in public places or on vacant land, and AED 5,000 for disposing of waste or hazardous materials outside designated sites. Law No. 18 of 2024 allows fines of up to AED 500,000, doubled for a repeat within a year, with the specific amounts set by resolution. Check the Dubai Legislation Portal for the current schedule.",
      },
      { type: "h3", text: "Can I put renovation waste in the community bin?" },
      {
        type: "p",
        text: "No. Bins are for household waste, and leaving debris next to them is a listed violation. Book a collection that takes it to a disposal site instead.",
      },
      { type: "h3", text: "Should I hire a skip?" },
      {
        type: "p",
        text: "A skip can suit a large villa project with space for it on the plot. For a flat or a small job, bagged debris collected by a crew is usually simpler, because there's nowhere to put a skip and no one to fill it.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
      { label: "Dubai Municipality: Circular No. 12-10-1 of 2023 on sorting construction waste", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/12-10-1.pdf" },
      { label: "Dubai Municipality: Technical Guidelines on Construction and Demolition Waste Collection and Transportation (2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf" },
    ],
  },
  {
    slug: "office-relocation-clearance-checklist-dubai",
    title: "Office relocation checklist for a Dubai lease handover",
    description:
      "An office relocation checklist for Dubai: what to clear and when, how to split movers from the clearance crew, and what the building and landlord need.",
    date: "2026-11-15",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "An office relocation in Dubai runs on two lists: what moves to the new office, and what has to leave the old one before the lease ends. This checklist covers the second list, from scoping the clear-out three months ahead to the walk-through on handover day.",
      },
      {
        type: "p",
        text: "Most handovers that slip do so because the clearance was planned last. The movers get booked early, then someone notices in the final week that 40 chairs, a reception desk and a storeroom of old files aren't going anywhere.",
      },
      { type: "h2", text: "12 to 4 weeks out: scope what leaves" },
      {
        type: "p",
        text: "Start with the lease, not the furniture. It says what condition the unit must be in when you hand it back. Some landlords accept the office as fitted. Others expect it returned closer to its original state. That one clause decides how much has to go.",
      },
      {
        type: "ol",
        items: [
          "Read the handover clause and note the date the keys are due back",
          "Ask the landlord or agent whether they want a pre-handover inspection, and book it",
          "Walk the office floor by floor with a plan, including storerooms, server rooms, pantries and any parking or basement storage",
          "Tag each item: moving, staying for the landlord, or leaving",
          "Photograph everything tagged as leaving and keep a simple count, such as \"22 workstations, 30 chairs, 6 pedestal units\"",
        ],
      },
      {
        type: "p",
        text: "Twelve weeks sounds generous, but furniture decisions involve several people. Finance wants to know what has resale value, IT wants its equipment handled separately, and staff want to keep their chairs. Starting early gives those conversations room.",
      },
      { type: "h2", text: "Movers vs clearance crew: split the inventory" },
      {
        type: "p",
        text: "Movers and a clearance crew do different jobs. Movers pack, protect and deliver items to the new address. A clearance crew dismantles, carries out and takes away what isn't going anywhere. Mixing the two on one list leads to movers quoting for items you plan to discard, or discarded items arriving at the new office.",
      },
      {
        type: "p",
        text: "Split the inventory into two documents before you ask anyone for a price:",
      },
      {
        type: "ul",
        items: [
          "The moving list: what goes to the new office, with the destination floor and room",
          "The clearance list: what leaves for good, with photos and counts",
          "A short note on anything uncertain, such as old archive boxes awaiting a decision",
        ],
      },
      {
        type: "p",
        text: "IT equipment needs its own line. Removal isn't data destruction, so wipe or remove drives and shred confidential paperwork before anything is collected, or use a specialist that certifies destruction.",
      },
      {
        type: "callout",
        title: "Get the clearance priced",
        body: "Send photos of everything on the clearance list on WhatsApp, with the building name, floor and handover date. We reply with a fixed price for the clearance.",
      },
      { type: "h2", text: "Building and landlord requirements" },
      {
        type: "p",
        text: "Commercial towers in Business Bay, DIFC, JLT and Dubai Silicon Oasis each have their own rules for moving goods in and out. Ask the building management office for them in writing as soon as you have dates, then share them with the movers and the clearance crew.",
      },
      { type: "h3", text: "Loading bay and goods lift bookings" },
      {
        type: "p",
        text: "Most office towers expect large items to leave through a loading bay and a goods or service lift, not the main lobby. Slots are often limited and shared with other tenants, so book early. Ask how long each slot lasts, whether there's a vehicle height limit in the basement, and whether lift walls need protecting.",
      },
      {
        type: "p",
        text: "If your movers and the clearance crew need the lift on the same day, give them separate slots. Two teams queuing for one lift slows both down.",
      },
      { type: "h3", text: "Access passes" },
      {
        type: "p",
        text: "Many buildings and free zones ask for crew names, ID details and vehicle plates before they issue a pass for contractors. Passes can take a few working days. Ask what's needed, collect the details from each contractor, and submit them together so nobody is stopped at the barrier on the day.",
      },
      { type: "h2", text: "Phased and after-hours clearance" },
      {
        type: "p",
        text: "Few businesses can stop working for a clear-out. Two approaches keep disruption small.",
      },
      {
        type: "p",
        text: "Phased clearance works zone by zone. Clear the storerooms and empty desks first, then meeting rooms, then the last occupied areas once staff have moved. Each phase is smaller, so it fits into shorter lift slots.",
      },
      {
        type: "p",
        text: "After-hours clearance happens in the evening or at the weekend, when lifts and corridors are quiet. Many commercial buildings allow it, but some restrict noisy work such as dismantling to set times. Check the building's working-hours rules before you plan around a Friday night.",
      },
      {
        type: "ul",
        items: [
          "Mark every item that leaves with a coloured sticker, and nothing else in the room",
          "Keep one contact on site, or on the phone, who can make decisions",
          "Clear corridors and fire exits as you go, because buildings check them",
          "Leave a final sweep to the end of each phase, not the end of the project",
        ],
      },
      { type: "h2", text: "Fit-out vs freestanding: what a clearance crew removes" },
      {
        type: "p",
        text: "This is the line that catches people out at handover. A clearance crew removes freestanding furniture and loose items: desks, workstations that unbolt from each other, chairs, cabinets, meeting tables, freestanding partitions, pantry appliances and boxes.",
      },
      {
        type: "p",
        text: "Fit-out is different. Fixed partitions, glass walls, raised floors, suspended ceilings, built-in joinery and lighting are part of the building works. Taking them out is a job for a fit-out contractor, and the building may need to approve that work before it starts. Once the contractor has stripped them, a clearance crew can take away the debris they leave behind.",
      },
      {
        type: "p",
        text: "If your lease requires the fit-out removed, get the contractor booked first. The clearance has to fit around their programme, not the other way round.",
      },
      { type: "h2", text: "Handover-day checklist" },
      {
        type: "p",
        text: "On the last day, walk the unit with this list before you meet the landlord or agent:",
      },
      {
        type: "ul",
        items: [
          "Every room, storeroom and cupboard is empty, unless the landlord agreed something stays",
          "The server room and comms cupboard are clear of equipment and cabling you own",
          "The pantry fridge and any water dispensers are emptied and removed",
          "Corridors, the loading bay route and fire exits are free of leftovers",
          "Floors are swept, and any marks from furniture have been photographed",
          "Access cards, keys and parking passes are counted and ready to return",
          "You have dated photos of every room as you leave it",
        ],
      },
      {
        type: "p",
        text: "The photos matter. If there's a dispute over the condition of the unit later, a time-stamped record of an empty, swept office settles it quickly.",
      },
    ],
  },
  {
    slug: "how-to-dispose-of-a-fridge-in-dubai",
    title: "How to dispose of an old fridge or freezer in Dubai",
    description:
      "How to dispose of a fridge in Dubai: retailer take-back, resale, the free municipal pickup or a crew, plus how to prepare it and why the gas matters.",
    date: "2026-11-15",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "To dispose of a fridge in Dubai, you have four realistic routes: hand it back to the retailer when you buy a new one, sell or give it away if it works, book Dubai Municipality's free bulky waste pickup, or have a crew carry it out. Whichever you choose, empty and defrost it first, and never leave it beside the bins.",
      },
      {
        type: "p",
        text: "A fridge isn't ordinary junk. It's heavy, it leaks when it thaws, and its cooling circuit holds refrigerant gas that shouldn't be released. Here's how to pick the right route and get it out of a tower or villa without damage.",
      },
      { type: "h2", text: "Your options: retailer take-back, resale, municipal pickup, crew" },
      { type: "h3", text: "Retailer take-back" },
      {
        type: "p",
        text: "If you're buying a replacement, ask the shop what happens to the old one before you pay. Some UAE electronics retailers run appliance buyback or exchange offers. Sharaf DG's home appliance buyback, for example, gives credit against a new appliance after the old one is inspected, in participating stores. Offers like these change and can be withdrawn, so check the current terms when you buy.",
      },
      { type: "h3", text: "Resale or giving it away" },
      {
        type: "p",
        text: "A working fridge in good condition can find a new home through online marketplaces or community groups. Be honest about its age and any faults, and agree who is carrying it before the buyer arrives. Keep it upright when it's moved, so it's ready to use at the other end.",
      },
      { type: "h3", text: "Dubai Municipality's bulky waste pickup" },
      {
        type: "p",
        text: "Dubai Municipality runs a free bulky waste service that covers used electrical appliances as well as furniture. You request it through the municipality's apps or website, or on 800900, and a staff member contacts you to arrange the collection. The municipality says the service isn't available in free zones or real estate development zones, and published details mention access limits for high-rise buildings.",
      },
      {
        type: "p",
        text: "It's a good option if you live in a villa in an eligible area and can get the fridge to the kerb yourself. Our guide to the free municipal pickup explains when it fits and when it doesn't.",
      },
      { type: "h3", text: "A removal crew" },
      {
        type: "p",
        text: "A crew makes sense when the fridge is on an upper floor, you're in a tower or a development outside the municipal service, you have a deadline, or the fridge is going with other items. We carry it from the kitchen, protect the floors on the way out, and direct it towards specialist recycling wherever possible.",
      },
      {
        type: "callout",
        title: "Price it from a photo",
        body: "Send us a photo of the fridge on WhatsApp, with your area, floor and whether there's a service lift. We reply with a fixed price, working or not.",
      },
      { type: "h2", text: "Preparing a fridge for collection" },
      {
        type: "p",
        text: "Whoever collects it, a little preparation makes the job faster, cleaner and safer.",
      },
      { type: "h3", text: "Defrost 24 hours ahead" },
      {
        type: "p",
        text: "Switch the fridge off and unplug it about a day before collection. Leave the doors open with towels or a tray underneath to catch the water. A freezer with thick ice can take longer, so start earlier. A defrosted fridge is lighter and won't leak in the lift or on the stairs.",
      },
      { type: "h3", text: "Empty, clean and tape doors" },
      {
        type: "ul",
        items: [
          "Take out all food, then wipe the inside so it doesn't smell when it's moved",
          "Remove loose glass shelves and drawers, or tape them in place",
          "Tape the doors shut so they can't swing open during the carry",
          "Coil the power cable and tape it to the back",
          "Check the gaps behind and beside the fridge for anything that fell down",
        ],
      },
      {
        type: "p",
        text: "If your fridge has a water dispenser or ice maker connected to the water supply, ask a plumber or your maintenance team to disconnect it first. Our crews unplug and move freestanding appliances, but we don't disconnect plumbed or gas-fed ones.",
      },
      { type: "h2", text: "Refrigerant: why a fridge is not ordinary junk" },
      {
        type: "p",
        text: "Behind the back panel is a sealed circuit of pipes, a compressor and refrigerant gas. Older fridges can contain gases that damage the ozone layer. Newer ones often use gases with a strong warming effect if they escape.",
      },
      {
        type: "p",
        text: "The UAE regulates ozone-depleting substances at federal level. Cabinet Resolution No. 26 of 2014 sets the national rules for these substances and names refrigerators and freezers among the products it covers.",
      },
      {
        type: "p",
        text: "In practice, that means two things for you. Don't cut, drill or bend the pipes at the back to make the fridge easier to carry, because that releases the gas. And don't take it apart for the metal. Let it go whole to someone who will pass it to a recycler able to handle the refrigerant.",
      },
      { type: "h2", text: "Moving a fridge through a tower safely" },
      {
        type: "p",
        text: "A large fridge is one of the hardest things to get out of an apartment. Plan the route before collection day:",
      },
      {
        type: "ul",
        items: [
          "Measure the fridge, the kitchen door and the narrowest point of the corridor. American-style fridges sometimes need their doors taken off to fit through",
          "Book the service lift if your building requires it, and ask whether the walls need protecting",
          "Ask reception where the truck can stop, and whether a pass is needed",
          "Clear a path through the flat, including rugs that could slip",
        ],
      },
      {
        type: "p",
        text: "Moving a fridge is a two-person job at least. It's top-heavy and awkward on a trolley, and a dropped fridge can crack tiles or dent a lift.",
      },
      { type: "h2", text: "Landlord-owned appliances in furnished flats" },
      {
        type: "p",
        text: "In many furnished and some unfurnished rentals, the fridge belongs to the landlord, not the tenant. If it's on the tenancy inventory, it isn't yours to throw away, even if it's broken.",
      },
      {
        type: "p",
        text: "Report the fault to your landlord or agent in writing and ask what they want done. If they agree to it being removed, get that agreement in writing before anyone carries it out. It protects you at move-out, when the inventory is checked against what's in the flat.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will anyone take a broken fridge?" },
      {
        type: "p",
        text: "Yes. Retailer buyback offers sometimes accept non-working appliances, depending on their terms, and the municipal service and removal crews take fridges whether they work or not. A broken fridge is still worth recycling for its metal and components. Just make sure it's emptied and defrosted.",
      },
      { type: "h3", text: "Is it illegal to leave a fridge by the bins?" },
      {
        type: "p",
        text: "Dubai's published public hygiene penalty schedule, Executive Council Resolution No. 14 of 2015, lists a fine for leaving goods near a waste container. A fridge left outside with its door on is also a safety risk, because a child could climb inside. Use one of the routes above instead.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (furniture and used electrical appliances)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Dubai Municipality: Waste Segregation Guide (800900 bulky waste hotline)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
      { label: "ILO NATLEX: UAE Cabinet Resolution No. 26 of 2014 on the national regime of ozone-depleting substances", url: "https://natlex.ilo.org/dyn/natlex2/r/natlex/fe/details?p3_isn=98630" },
      { label: "Sharaf DG: home appliance buyback offer (terms change, check the current page)", url: "https://uae.sharafdg.com/ha-buyback-offer/" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "leaving-dubai-for-good-furniture-and-appliances",
    title: "Leaving Dubai for good: what to do with your furniture",
    description:
      "Leaving Dubai for good? How to decide what to ship, sell, give away or clear, an eight-week plan for your furniture, and what to do if you've already gone.",
    date: "2026-11-16",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "If you're leaving Dubai for good, sort every piece of furniture and every appliance into one of four groups about eight weeks before you fly: ship it, sell it, give it away or have it cleared. Then work backwards from your flight, so the selling happens early and the clearance happens last.",
      },
      {
        type: "p",
        text: "Leaving the country is different from moving across town. You can't drop the leftovers at a friend's flat next week, and there's no second trip to fix what you forgot. This guide covers what to do with your household contents. For the general move-out timeline, permits and the handover itself, see our move-out guides.",
      },
      { type: "h2", text: "A countdown for your household contents (8 weeks to final day)" },
      {
        type: "ol",
        items: [
          "Eight weeks out: walk through every room, the storeroom, the balcony and the parking space, and put each item in one of the four groups",
          "Seven weeks out: get shipping quotes for what's going, based on volume. Seeing the cost often moves items from \"ship\" to \"sell\"",
          "Six weeks out: list the things you're selling, starting with large and valuable pieces, which take longest to sell",
          "Four weeks out: offer what didn't sell to friends, colleagues or community groups",
          "Three weeks out: book the shipping company's packing day and the clearance for the days after it",
          "Final week: live with the essentials, a bed, a kettle and a few plates, and have the rest gone",
          "Final day: walk the empty home, take dated photos and hand over the keys",
        ],
      },
      {
        type: "p",
        text: "If your notice is shorter than eight weeks, keep the order and compress the gaps. Selling is the step that suffers most from a short timeline, so decide early what you'll accept for each piece.",
      },
      { type: "h2", text: "Ship, sell, give away or clear: decision framework" },
      {
        type: "p",
        text: "For each item, ask four questions in this order:",
      },
      {
        type: "ul",
        items: [
          "Would I buy this again at the other end? If yes, and it isn't cheap to replace, it's a shipping candidate",
          "Will someone pay a fair price for it within a few weeks? If yes, list it now",
          "Is it clean and working, but not worth the effort of selling? Give it away",
          "Is it broken, worn out or unlikely to find a buyer in time? Add it to the clearance list",
        ],
      },
      {
        type: "p",
        text: "Be realistic about the second question. Second-hand furniture in Dubai sells well when it's in good condition and priced to move, but slowly when it's dated, heavy or hard to transport. Anything still listed two weeks before you fly should drop to \"give away\" or \"clear\".",
      },
      {
        type: "callout",
        title: "Know the clearance cost early",
        body: "Send us photos of everything on your clearance list on WhatsApp. We reply with a fixed price, so you know the cost before you decide how hard to chase a sale.",
      },
      { type: "h2", text: "Shipping vs replacing: what's rarely worth shipping" },
      {
        type: "p",
        text: "International shipping is priced mainly by volume, so bulky, low-value furniture costs far more to send than it's worth. These are the usual candidates to leave behind:",
      },
      {
        type: "ul",
        items: [
          "Large appliances. Fridges, washing machines and ovens bought in the UAE are built for its electricity supply and plugs, which differ from those in North America and some other countries",
          "Flat-pack furniture, which rarely survives being taken apart and rebuilt twice",
          "Mattresses and upholstered pieces that are a few years old",
          "Outdoor furniture and garden items from a villa, which take a lot of space for little value",
          "Anything sized for a Dubai home that won't fit the place you're moving to",
        ],
      },
      {
        type: "p",
        text: "What usually is worth shipping: solid wood pieces you love, items with sentimental value, artwork, and quality furniture that would be expensive to replace where you're going.",
      },
      { type: "h2", text: "Final-week clearance and handover" },
      {
        type: "p",
        text: "The final week has a set order. The shipping company packs and takes what's going first. The clearance comes after, so nothing that should travel ends up on the wrong truck. Then the home is swept, photographed and handed over.",
      },
      {
        type: "p",
        text: "A tower flat in Dubai Marina or Business Bay needs the most planning, because both the packers and the clearance crew may need a service lift slot and a move-out permit from the building. A villa in Arabian Ranches is simpler to load, but check your community's rules for vehicle passes and working hours. In older buildings, such as those in Al Nahda, ask the watchman where a truck can stop.",
      },
      {
        type: "ul",
        items: [
          "Check the landlord's inventory if the home came furnished, and leave everything that belongs to it",
          "Book the clearance for one or two days after the packers, not the same morning",
          "Keep a bag of cleaning supplies and bin bags back until the very end",
          "Empty and defrost the fridge the day before it goes, whether it's sold, given away or cleared",
          "Take dated photos of every empty room for your records",
        ],
      },
      { type: "h2", text: "If you have already left: clearing remotely" },
      {
        type: "p",
        text: "Plans change, and sometimes you're on the plane before the flat is empty. A home can still be cleared without you there, as long as someone can open the door.",
      },
      {
        type: "ol",
        items: [
          "Leave the keys with someone you trust, your agent or the building's management, and tell them who will collect them",
          "Send photos or a video of every room, so the clearance can be priced without a visit",
          "Make clear what stays: landlord-owned furniture, appliances and anything on the inventory",
          "Arrange any building permit or gate pass the crew will need",
          "Ask for photos of the empty home when the clearance is finished, before the keys go back",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can someone else hand over the flat for me?" },
      {
        type: "p",
        text: "Usually, yes, if your landlord or agent agrees. Ask them what they'll accept before you leave, such as a signed letter naming the person or a power of attorney, and agree the handover date in writing.",
      },
      { type: "h3", text: "What if a buyer pulls out in the last week?" },
      {
        type: "p",
        text: "It happens often, especially with large items. Keep your clearance booking flexible enough to add a piece or two, and send a photo of anything extra as soon as you know. A crew can price changes from a photo, so you're not left with a sofa in an empty flat on your last night.",
      },
    ],
  },
  {
    slug: "garden-waste-collection-dubai",
    title: "Garden waste collection in Dubai: what the bins take",
    description:
      "How garden waste collection works in Dubai villa communities: what goes in the bins, the municipal and community options, and when a pile needs a pickup.",
    date: "2026-11-16",
    readMinutes: 5,
    tag: "Dubai guide",
    relatedService: "garden-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Garden waste collection in Dubai depends on where you live. In many villa communities, small amounts of bagged cuttings go out with the household waste, while large piles are the resident's job to arrange. Above a few bags, you'll need your gardener, a municipal or community service, or a removal crew.",
      },
      {
        type: "p",
        text: "What you can't do is leave cuttings on the verge or in a common area. Community rules forbid it, and a pile of palm fronds by the road is the kind of thing that brings a violation notice.",
      },
      { type: "h2", text: "What counts as green waste" },
      {
        type: "p",
        text: "Green waste is anything that grew in the garden and has been cut, pulled or has died:",
      },
      {
        type: "ul",
        items: [
          "Grass clippings and leaves",
          "Hedge and shrub trimmings",
          "Palm fronds and branches",
          "Dead plants and flowers",
          "Weeds pulled from beds and paving",
        ],
      },
      {
        type: "p",
        text: "Soil, sand, stones, turf, pots and old garden furniture aren't green waste in the same sense. They're heavier, don't break down the same way and usually can't go in a household bin. They're covered below.",
      },
      { type: "h2", text: "Community and municipal options (verify per community)" },
      {
        type: "p",
        text: "There's no single Dubai-wide rule for garden waste. Your community's rules decide what goes in the bins, and they differ between master developers and even between phases of the same community.",
      },
      { type: "h3", text: "Community rules" },
      {
        type: "p",
        text: "Emaar's community rules for villas in Arabian Ranches are a typical example. They say residents are responsible for removing garden refuse and green waste, which must be packed in designated waste bags for collection by authorised contractors. Large or heavy items must be arranged separately, at the resident's own cost. The same rules prohibit dumping grass and landscape cuttings anywhere in the community.",
      },
      {
        type: "p",
        text: "Other villa areas, such as Jumeirah, Al Mizhar, JVT and DAMAC Hills, have their own arrangements. Ask your community management office or check the residents' portal for three things: whether bagged cuttings go in the household bin, how many bags count as too many, and whether there's a set collection day.",
      },
      { type: "h3", text: "Your gardener or landscaper" },
      {
        type: "p",
        text: "If someone maintains your garden, check whether removing the cuttings is in their contract. Many maintenance agreements include it. A one-off landscaping job often doesn't, so ask before the work starts, not when the pile is already in the driveway.",
      },
      { type: "h3", text: "Dubai Municipality" },
      {
        type: "p",
        text: "In 2018 Dubai Municipality announced a free service for bulk removal of green household waste, such as grass and hedge trimmings, booked on 800900. Its bulky waste service doesn't cover free zones or real estate development zones, which include many master communities. Call 800900 to check whether green waste collection is still offered at your address before you rely on it.",
      },
      { type: "h2", text: "Bagging cuttings so they get collected" },
      {
        type: "p",
        text: "Where bagged garden waste is allowed, how you bag it decides whether it's taken. A split bag or a branch sticking out of the lid is easy for a collection crew to leave behind.",
      },
      {
        type: "ul",
        items: [
          "Use heavy-duty bags, or the designated bags your community specifies",
          "Cut branches and fronds into short lengths so they sit fully inside the bag",
          "Point palm frond spines inwards, so nobody is cut lifting the bag",
          "Fill bags to a weight one person can lift, and tie them closed",
          "Put them out on your community's collection day, not days early, so they don't attract pests in the heat",
        ],
      },
      { type: "h2", text: "When a pile is too big for the bins" },
      {
        type: "p",
        text: "A full hedge trim, a palm tidy-up or clearing a neglected garden fills far more than a few bags. Signs that the bins won't cope:",
      },
      {
        type: "ul",
        items: [
          "Branches and fronds too long or spiky to bag",
          "More bags than your community allows in one collection",
          "A deadline, such as a party, a sale or the end of a tenancy",
          "Green waste mixed with broken pots, old furniture or building materials",
        ],
      },
      {
        type: "p",
        text: "Gather everything into one pile near vehicle access, keeping it off the road and away from neighbours' walls. Then take one wide photo of the pile and one close-up of anything heavy.",
      },
      {
        type: "callout",
        title: "Price the pile",
        body: "Send that photo to us on WhatsApp with your community name. We reply with a fixed price, and bag and load everything when we arrive.",
      },
      { type: "h2", text: "Soil, turf and planters: heavy loads" },
      {
        type: "p",
        text: "Relandscaping produces waste that's much heavier than it looks. A few square metres of old turf, a bed of sandy soil or a row of concrete planters can weigh more than a full load of cuttings.",
      },
      {
        type: "p",
        text: "Keep heavy material separate from green waste. Don't put soil or stones in household bins, because they can split the bin and be left uncollected. Bag soil in strong, half-filled sacks so they can be carried, and tell whoever is collecting roughly how much there is.",
      },
      { type: "h2", text: "Tree felling vs waste removal" },
      {
        type: "p",
        text: "Removing garden waste and cutting down trees are separate jobs. Felling a tall palm or a large tree needs a tree specialist with the right equipment, and your community may need to approve it first.",
      },
      {
        type: "p",
        text: "We don't cut trees. We clear what has already been cut. The usual way to handle a big job is to book the tree specialist first, then have the waste collected straight after, so the cut material isn't left lying in the garden.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you collect the same day the tree surgeon finishes?" },
      {
        type: "p",
        text: "Often, if you book ahead and send a photo of the expected pile. Same-day slots depend on availability, so the easiest way is to agree a collection for the afternoon or the morning after the cutting.",
      },
      { type: "h3", text: "Can I leave cuttings outside my gate for collection?" },
      {
        type: "p",
        text: "Only if your community's collection arrangements say so. Many community rules prohibit dumping cuttings in shared areas, and a loose pile on the verge can blow into the road. Keep it inside your plot until it's collected.",
      },
    ],
    sources: [
      { label: "Emaar Community Management: Master Community Rules, Villas, Arabian Ranches I (section 9, waste and trash management)", url: "https://www.ecm.ae/wp-content/uploads/2025/12/Emaar-Master-Community-Rules-Villas-Arabian-Ranches-I-1.pdf" },
      { label: "Gulf News (2018): Dubai Municipality will remove home garden or park trimmings", url: "https://gulfnews.com/uae/free-pick-up-for-green-waste-1.1404682" },
      { label: "Dubai Municipality: bulky waste disposal service (not available in development and free zones)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
    ],
  },
  {
    slug: "villa-clearance-checklist-dubai",
    title: "House clearance checklist for a Dubai villa, room by room",
    description:
      "A house clearance checklist for Dubai villas: tag what stays, clear each room in order, sweep for documents, arrange gate passes and run the day smoothly.",
    date: "2026-11-17",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "A house clearance goes smoothly when every decision is made before the crew arrives. Two weeks ahead, tag what stays, go through the villa room by room, take out documents and valuables, and arrange access with your community. On the day, the crew then only has to carry, load and sweep.",
      },
      {
        type: "p",
        text: "A villa holds far more than a flat. There's a majlis, a maid's room, a garage, a roof and a garden, and each fills up in its own way. This checklist takes them one at a time.",
      },
      { type: "h2", text: "Two weeks out: decide, tag and book" },
      {
        type: "p",
        text: "Start by deciding what the clearance is for. Emptying a villa for a sale, a tenancy handover or a family estate changes what has to stay. A rented villa may come with furniture listed on the landlord's inventory. A villa being sold may need to stay furnished for viewings until the last week.",
      },
      {
        type: "ol",
        items: [
          "Agree who makes the final call on each item, especially if the villa belonged to a relative",
          "Walk every room with a notepad or your phone and list the large pieces",
          "Tag each item using the sticker system below",
          "Photograph each room once it's tagged, and send the photos for a clearance price",
          "Book the date, leaving a day or two before any handover or inspection",
        ],
      },
      { type: "h3", text: "The coloured sticker system" },
      {
        type: "p",
        text: "Coloured stickers remove doubt on the day, especially if you won't be there. Buy two or three colours of round stickers and use them consistently:",
      },
      {
        type: "ul",
        items: [
          "Green: keep. This stays in the villa or goes with you",
          "Yellow: give away or sell. Someone is collecting it separately",
          "No sticker: clear. Everything untagged goes",
        ],
      },
      {
        type: "p",
        text: "Tag the item you mean, not the room. A green sticker on a wardrobe door doesn't tell anyone whether the clothes inside are staying. If the contents of a cupboard stay, put a sticker inside as well.",
      },
      { type: "h2", text: "Room-by-room checklist" },
      { type: "h3", text: "Bedrooms and wardrobes" },
      {
        type: "ul",
        items: [
          "Empty every drawer, including bedside tables and under-bed storage",
          "Check the tops of wardrobes and the backs of built-in cupboards",
          "Say whether beds and wardrobes are freestanding or fixed to the wall",
          "Bag clothes you're donating separately, and label the bags",
        ],
      },
      { type: "h3", text: "Kitchen and appliances" },
      {
        type: "ul",
        items: [
          "Empty the fridge and freezer, switch them off and leave them to defrost about a day before",
          "Have a technician disconnect anything plumbed in or gas-fed, such as a washing machine, dishwasher or cooker. Our crews move appliances but don't disconnect them",
          "Clear cupboards of food, cleaning products and anything that could leak",
          "Decide whether built-in appliances stay with the villa",
        ],
      },
      { type: "h3", text: "Majlis and living areas" },
      {
        type: "p",
        text: "The majlis and living rooms hold the heaviest furniture: long sofas and floor seating, large rugs, dining sets, display cabinets and wall units. Tell the crew which pieces are solid wood, marble or glass, and whether any have to come apart to fit through the doors. Leave curtain rails, light fittings and anything screwed into the wall unless you're sure they're yours to remove.",
      },
      { type: "h3", text: "Garage, roof and storeroom" },
      {
        type: "p",
        text: "These are the spaces most often forgotten and most often full. Open them early, because they can double the size of the job.",
      },
      {
        type: "ul",
        items: [
          "Gather paint tins, chemicals, gas cylinders and fuel in one place. They're hazardous and can't go with a general clearance, so arrange a separate disposal",
          "Check the maid's room, the laundry and any rooftop storage",
          "Look in the car park space and behind the garage door for bikes, tyres and boxes",
          "Note anything heavy, such as gym equipment or tools, and how far it is from the truck",
        ],
      },
      { type: "h3", text: "Garden" },
      {
        type: "p",
        text: "Gardens collect broken furniture, old planters, play equipment and green waste. Pile what's going near the gate if you can, and keep soil and stones apart from cuttings. Our guide to garden waste collection covers what community bins take.",
      },
      {
        type: "callout",
        title: "Price the whole villa at once",
        body: "Send photos of each room, the garage and the garden on WhatsApp, with your community name. We reply with one fixed price for the whole clearance.",
      },
      { type: "h2", text: "Documents and valuables sweep" },
      {
        type: "p",
        text: "Do this yourself, before the clearance, even in rooms you think are empty. Passports, tenancy contracts, title deeds, bank papers, jewellery and keys turn up in coat pockets, books, suitcases and the backs of drawers.",
      },
      {
        type: "ul",
        items: [
          "Check every pocket, bag and suitcase that's going",
          "Flick through books and folders before they're tagged to go",
          "Look inside sofa cushions and under mattresses",
          "Collect remote controls, spare keys and access cards for the handover",
        ],
      },
      {
        type: "p",
        text: "Once items are collected, they usually can't be recovered. A careful sweep is the only real protection.",
      },
      { type: "h2", text: "Community access and gate passes" },
      {
        type: "p",
        text: "Gated communities such as Arabian Ranches and Dubai Hills Estate usually control which vehicles can enter and when. Ask your community management office what it needs for a contractor's truck, such as crew and vehicle details or a pass booked in advance, and whether there are set hours for removals.",
      },
      {
        type: "p",
        text: "Open neighbourhoods like Jumeirah and Mirdif have no gate, but street parking can be tight. Tell the crew whether the truck can use your driveway or has to park on the road, and let neighbours know if their access might be blocked for a short time.",
      },
      { type: "h2", text: "On the day" },
      {
        type: "ul",
        items: [
          "Walk the villa with the crew lead before anything is moved, room by room",
          "Point out every green sticker, and anything fragile or fixed",
          "Keep a clear path from the front door to the truck",
          "Keep pets and children away from the loading route",
          "Do a final walk-through once the rooms are empty and swept",
          "Take dated photos of every room for your records",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I change my mind about an item on the day?" },
      {
        type: "p",
        text: "Yes, as long as you tell the crew lead before it's loaded. Once items are on the truck and collected, they usually can't be recovered, so check the tags carefully during the walk-through.",
      },
      { type: "h3", text: "What about furniture that belongs to the landlord?" },
      {
        type: "p",
        text: "If you're renting, anything on the landlord's inventory stays, even if it's worn or broken. Mark it with a green sticker and keep a copy of the inventory to hand. If you'd like something of the landlord's removed, get their agreement in writing first.",
      },
    ],
  },
  {
    slug: "skip-hire-vs-junk-removal-dubai",
    title: "Skip hire or a junk removal truck in Dubai: which fits?",
    description:
      "Skip hire in Dubai compared with a hand-loaded junk removal truck: how each works, what space and permissions they need, and which suits your job.",
    date: "2026-11-17",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Skip hire in Dubai suits long renovations that produce a steady stream of loose rubble, at a property with space to keep a container on site. A hand-loaded junk removal truck suits one-off clear-outs, bagged waste, mixed items and buildings where a skip can't be placed.",
      },
      {
        type: "p",
        text: "We don't supply skips. We run trucks and load by hand. So this comparison is meant to help you pick the right one, including when that's a skip from someone else.",
      },
      { type: "h2", text: "How skip hire works" },
      {
        type: "p",
        text: "A skip is an open steel container left at your property for an agreed period. Your contractor or you fill it, and the provider collects it and takes the waste for disposal. For a long job, the full skip is swapped for an empty one.",
      },
      {
        type: "p",
        text: "In Dubai, collecting and transporting construction and demolition waste is a licensed activity. Dubai Municipality's technical guidelines say the companies doing it need a licence for that activity, and that their vehicles must be registered in the company's name. Before you book, ask the provider to confirm it holds that licence.",
      },
      {
        type: "p",
        text: "The same guidelines set out how containers are handled. The contract should state the number, type and size of containers and who provides and maintains them. The client is responsible for preparing the containers at the agreed collection point. Containers must not obstruct pedestrians or traffic, and open containers must be covered while they're transported.",
      },
      {
        type: "p",
        text: "Placement is usually the deciding factor. A skip needs a firm, level spot the collection truck can reach, such as a driveway or a site compound. If it can't sit on your own plot, ask your community or building management where it may go before you book.",
      },
      { type: "h2", text: "How a hand-loaded truck clearance works" },
      {
        type: "p",
        text: "With a truck clearance, nothing sits on site. You send photos, agree a fixed price, and the crew arrives with a truck at a set time. They carry the waste from wherever it is, load it and leave in the same visit.",
      },
      {
        type: "p",
        text: "Because the crew does the carrying, a truck suits waste that's spread through a property, items that have to come down from upper floors, and mixed loads of furniture, boxes and bagged debris. In towers, rubble is best bagged before collection, so it can be carried through corridors and lifts.",
      },
      { type: "h2", text: "Comparison: space, permits, loading labour, volume" },
      { type: "h3", text: "Space" },
      {
        type: "p",
        text: "A skip needs somewhere to stand for days or weeks. A truck needs a place to stop while it's loaded, usually for a few hours at most. In a tower in Business Bay or JVC, there's rarely anywhere for a skip. A villa in Dubai Hills Estate with a driveway may have room for one, subject to community rules.",
      },
      { type: "h3", text: "Permissions" },
      {
        type: "p",
        text: "Whoever collects construction waste must be authorised to transport it. With a skip, also check whether your community or building allows a container on the property, and for how long. With a truck, you may need a gate pass or a lift booking for the day.",
      },
      { type: "h3", text: "Loading labour" },
      {
        type: "p",
        text: "A skip is only a container. Someone still has to carry the waste to it and load it, usually your contractor's labourers. With a truck clearance, the crew's loading is part of the job.",
      },
      { type: "h3", text: "Volume and timing" },
      {
        type: "p",
        text: "A skip absorbs waste as it's produced over weeks of work. A truck takes what's there on the day. For a renovation that generates rubble daily, that difference often decides it.",
      },
      {
        type: "callout",
        title: "Not sure which you need?",
        body: "Send a photo of the waste and tell us the floor and access. If a skip would suit the job better, we'll say so.",
      },
      { type: "h2", text: "Questions to ask before you book a skip" },
      {
        type: "p",
        text: "If a skip suits your job, a few questions up front prevent most problems:",
      },
      {
        type: "ul",
        items: [
          "Do you hold a licence for construction waste collection and transport in Dubai?",
          "What sizes do you offer, and is there a weight limit for heavy material such as tiles and concrete?",
          "What can't go in the skip? Hazardous items such as paint, chemicals and gas cylinders usually need separate disposal",
          "How long is the hire period, and how quickly can a full skip be swapped?",
          "Where exactly will it stand, and who checks that the community or building allows it there?",
          "Is the skip covered when it's taken away, and where does the waste go?",
        ],
      },
      {
        type: "p",
        text: "Get the answers in writing, along with the price, before the skip arrives.",
      },
      { type: "h2", text: "When a skip is the better choice" },
      {
        type: "ul",
        items: [
          "A villa renovation lasting weeks, producing rubble every day",
          "Large volumes of loose, heavy material such as broken tiles, concrete and sand",
          "A contractor on site whose labourers can load as they work",
          "A driveway or site area where a container can stand without blocking anyone",
        ],
      },
      { type: "h2", text: "When a truck clearance is the better choice" },
      {
        type: "ul",
        items: [
          "A one-off clear-out after a small renovation or before a handover",
          "An apartment, where there's nowhere to put a skip",
          "Bagged debris mixed with old furniture, fittings and boxes",
          "Waste on upper floors or spread around the property, which needs carrying",
          "A deadline, when you'd rather have it gone in one visit",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a skip cheaper than a truck?" },
      {
        type: "p",
        text: "It depends on the job, so compare quotes for your own situation. A skip can work out cheaper for large volumes of loose rubble when your contractor does the loading. A truck can work out cheaper for smaller or mixed loads, because you only pay for one visit and the carrying is included.",
      },
      { type: "h3", text: "Can I use both on the same renovation?" },
      {
        type: "p",
        text: "Yes, and it's common. The skip takes the daily rubble while the work goes on, and a truck clears the old furniture, fittings and leftovers at the start or the end of the job.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Technical Guidelines on Construction and Demolition Waste Collection and Transportation (2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "warehouse-clearance-dubai",
    title: "Warehouse clearance in Dubai: racking, pallets and stock",
    description:
      "How to plan a warehouse clearance in Dubai: scoping and access, racking and pallets, old stock, what needs a licensed specialist and your waste duties.",
    date: "2026-11-18",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "A warehouse clearance in Dubai starts with a scope: what's leaving, how much of it there is, and how a truck reaches it. Racking, pallets, old stock and packaging can usually go in one planned clearance. Chemicals, oils and other hazardous materials can't, and need a licensed specialist.",
      },
      {
        type: "p",
        text: "Warehouses in Al Quoz, Dubai Investments Park, Jebel Ali, Al Qusais and Dubai South get cleared for the same few reasons: a lease ending, a move to a bigger unit, a business closing or a backlog of dead stock. The steps are the same in each case.",
      },
      { type: "h2", text: "Scoping a warehouse clearance" },
      {
        type: "p",
        text: "An accurate scope is what turns a warehouse clearance into a fixed price rather than an estimate. It needs three things: photos, rough volumes and access details.",
      },
      { type: "h3", text: "Photos, volumes and access" },
      {
        type: "ul",
        items: [
          "Wide photos of each bay or aisle, taken from the end so the depth shows",
          "Close-ups of anything heavy, such as machinery, metal stock or full pallets",
          "A rough count: bays of racking, number of pallets, shelving units, desks in the office area",
          "A note of anything staying, such as racking the landlord owns or stock you're moving",
          "The mezzanine, office and staff areas, which are easy to forget",
        ],
      },
      { type: "h3", text: "Loading docks and vehicle size" },
      {
        type: "p",
        text: "Tell whoever is clearing the unit how vehicles get in. Is there a loading dock or a roller shutter at ground level? Is there a forklift on site, and someone to drive it? Are there height or width limits at the gate, and set hours for heavy vehicles in your industrial area? A dock and a forklift make heavy pallets much quicker to load.",
      },
      { type: "h2", text: "Racking, shelving and pallets" },
      {
        type: "p",
        text: "Racking is often the biggest single item in a warehouse clearance. Our crew can take down freestanding pallet racking and shelving, then load and remove it. Tell us the number of bays, the height and whether the uprights are bolted to the floor.",
      },
      {
        type: "p",
        text: "Before the racking comes down, check your lease. Floor anchors leave holes, and some landlords expect the floor made good at handover. That repair is a job for a contractor, so agree it with the landlord early.",
      },
      {
        type: "p",
        text: "Pallets come in two kinds. Sound wooden and plastic pallets often have value to pallet traders and other businesses, so it's worth offering them before the clearance. Broken pallets are waste. Stack them neatly in one place, because a loose heap takes far longer to load.",
      },
      {
        type: "callout",
        title: "Get the clearance priced",
        body: "Send photos of each bay and a rough count of racking and pallets on WhatsApp, with the area and loading access. We reply with a fixed price for the clearance.",
      },
      { type: "h2", text: "Old stock and packaging" },
      {
        type: "p",
        text: "Dead stock is the hardest part to plan, because it's tied up with decisions about money. Sort it into three groups before anyone quotes:",
      },
      {
        type: "ul",
        items: [
          "Stock to sell, return to the supplier or move to another site",
          "Stock to donate, if it's usable and you're allowed to give it away",
          "Stock for disposal: damaged, expired or obsolete goods",
        ],
      },
      {
        type: "p",
        text: "Check supplier and brand agreements first. Some require branded or returned goods to be destroyed in a set way, with a certificate. We remove and dispose of stock, but we don't issue destruction certificates, so use a specialist for anything that needs one.",
      },
      {
        type: "p",
        text: "Packaging adds up quickly. Flatten and bale cardboard where you can, and keep shrink wrap, strapping and polystyrene apart from it. Clean, sorted cardboard is easier to recycle than a mixed pile.",
      },
      { type: "h2", text: "What needs a licensed specialist" },
      {
        type: "p",
        text: "Hazardous materials don't belong in a general clearance. That includes chemicals, solvents, paints in bulk, used oils and lubricants, fuel, gas cylinders, batteries in quantity and anything with a hazard label. In Dubai, these go through companies licensed for hazardous waste collection and transport.",
      },
      {
        type: "p",
        text: "Identify hazardous items during the scope and keep them apart from everything else. A clearance crew can then work around them while the specialist handles their removal.",
      },
      { type: "h2", text: "Business waste obligations: approved collectors" },
      {
        type: "p",
        text: "As a business, you're responsible for how your waste is handled, not only for getting it out of the unit. Dubai's waste law, Law No. 18 of 2024, requires a waste producer to transport the waste from its activities to disposal sites using authorised vehicles.",
      },
      {
        type: "p",
        text: "For hazardous waste, Dubai Municipality's technical guidelines go further. They make it the waste generator's responsibility to check the transporter's credentials against the municipality's published list of approved hazardous waste transporters. They also require businesses that generate hazardous waste to get a permit or NOC from the municipality before it's transported, disposed of or recycled.",
      },
      {
        type: "ul",
        items: [
          "Ask any collector which waste types its licence covers",
          "Check hazardous waste transporters against the municipality's approved list",
          "Keep records of what was removed, when and by whom",
          "Don't let anyone leave waste on vacant land or beside the building",
        ],
      },
      { type: "h2", text: "Handing the unit back" },
      {
        type: "p",
        text: "Once the clearance is done, walk the unit before you return the keys. Check the mezzanine, the office, the toilets and the yard, as well as the main floor. Sweep the floor, note any damage from racking or forklifts, and take dated photos of every area. If the lease requires repairs, such as filling anchor holes or removing signage, book a contractor for the days after the clearance, not the same day.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you clear over several days?" },
      {
        type: "p",
        text: "Yes. Large warehouses are often cleared in phases, bay by bay, so the business can keep working or move stock out in stages. Tell us your deadline and any days the unit is unavailable, and we'll plan the visits around them.",
      },
      { type: "h3", text: "Do you take pallets that are broken?" },
      {
        type: "p",
        text: "Yes, as part of the clearance. Stack them in one place and include them in your photos, so they're counted in the price. Sound pallets are worth offering to a pallet trader first.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Municipality: Technical Guidelines on Hazardous Waste Collection and Transport", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/22-Technical-Guidelines-on-Hazardous-Waste-Collection-Transport.pdf" },
    ],
  },
  {
    slug: "how-to-dispose-sofa-in-dubai",
    title: "How to dispose of a sofa in Dubai, L-shapes included",
    description:
      "How to dispose of a sofa in Dubai: timing it around a new delivery, handling L-shapes, sofa beds and majlis seating, and what to do when it won't fit the lift.",
    date: "2026-11-18",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "sofa-removal",
    blocks: [
      {
        type: "p",
        text: "To dispose of a sofa in Dubai, sell or give it away if it's in good condition, book Dubai Municipality's free bulky waste pickup if your address qualifies, or have a crew carry it out. Plan the removal for the day before your new sofa arrives, and check before then how it will get through your doors and lift.",
      },
      {
        type: "p",
        text: "That last part is where most sofa removals go wrong. This guide covers the timing, the different kinds of sofa, and what to do when one simply won't fit.",
      },
      { type: "h2", text: "Why sofas are the hardest everyday item to get rid of" },
      {
        type: "p",
        text: "A sofa is big, heavy and awkward all at once. It's too long for most cars, too heavy for one person, and often too wide for a door once it's assembled. Many sofas came into the flat before the walls, doors or lift rules were what they are now, so the way in isn't always the way out.",
      },
      {
        type: "p",
        text: "It's also the item most likely to be replaced on a deadline. A new sofa is usually booked for a fixed delivery slot, and the old one has to be gone first.",
      },
      { type: "h2", text: "Timing removal around a new delivery" },
      {
        type: "p",
        text: "Aim to have the old sofa removed the day before the delivery, or early on the morning of it. That leaves room for the new one and avoids two teams competing for the same lift slot.",
      },
      {
        type: "ul",
        items: [
          "Confirm your delivery date before you book the removal",
          "Book the service lift for the removal if your building requires it",
          "Clear the route from the living room to the door",
          "Keep the old sofa's legs and any loose cushions together for collection",
        ],
      },
      { type: "h3", text: "Why delivery teams rarely take the old one" },
      {
        type: "p",
        text: "A delivery team is booked to drop off and place your new sofa, not to dispose of the old one. Some retailers offer to take an old piece away, sometimes for a fee, so ask when you order. If they don't, plan the removal separately, or the old sofa may still be in the way when the new one arrives.",
      },
      { type: "h2", text: "Sofa types and what each needs" },
      { type: "h3", text: "L-shaped sectionals" },
      {
        type: "p",
        text: "Most L-shaped sofas come apart into two or three sections, joined by brackets or clips underneath. Separating them makes each piece easier to carry and turn through doors. Check underneath before collection day, and keep any brackets with the sofa.",
      },
      { type: "h3", text: "Sofa beds and recliners (mechanisms)" },
      {
        type: "p",
        text: "Sofa beds hide a folding steel frame, and recliners have a metal mechanism inside. Both are much heavier than they look. Fold the bed away and close the recliner fully before moving them, so the mechanism can't spring open on the stairs. Electric recliners need unplugging, and their cables tying up.",
      },
      { type: "h3", text: "Majlis floor seating" },
      {
        type: "p",
        text: "Majlis seating is made up of long floor cushions, back cushions and sometimes low wooden bases. The cushions are light but bulky, and the bases can be heavy. Count the pieces, stack the cushions together and say whether there's a base or frame underneath when you send photos.",
      },
      {
        type: "callout",
        title: "Get a price from a photo",
        body: "Send us a photo of the sofa on WhatsApp, with your area, the floor and your delivery date. We reply with a fixed price and work around the delivery.",
      },
      { type: "h2", text: "When a sofa will not fit the lift" },
      {
        type: "p",
        text: "Measure before collection day: the sofa's length, depth and height, the inside of the lift, and the narrowest door or corridor on the way out. A sofa that won't fit standing up may still fit on its end in a taller service lift.",
      },
      {
        type: "ul",
        items: [
          "Remove the legs, which can save several centimetres",
          "Separate any sections or detachable arms",
          "Ask building management whether the service lift is larger than the passenger lift",
          "Ask whether the stairs can be used for bulky items, and how many floors that means",
        ],
      },
      {
        type: "p",
        text: "Many buildings also want the lift walls and door frames protected while bulky furniture passes through, so ask whether they supply lift pads or expect the crew to bring them. If none of that works, a sofa can be cut down so it fits, but agree that first. Never lower furniture from a balcony.",
      },
      { type: "h2", text: "Where an old sofa can go" },
      {
        type: "p",
        text: "In a tower in Downtown Dubai, getting the sofa to the ground floor is the hard part. In a townhouse in Town Square or a villa in Jumeirah or Al Mizhar, it's usually getting it out of the room and into a vehicle.",
      },
      {
        type: "ul",
        items: [
          "Sell it: worth it for good-condition, well-known brands. Expect the buyer to want help carrying it",
          "Give it away: clean, sound sofas can find a taker through community groups, but collection dates slip",
          "Municipal bulky waste pickup: free where eligible, but you'll usually need to get the sofa to an accessible point yourself",
          "A removal crew: carries it from the room, dismantles it if needed and works to your delivery date",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I sell or donate a stained sofa?" },
      {
        type: "p",
        text: "Usually not. Buyers and donation groups want sofas that are clean and free of damage. A stained, torn or sagging sofa is better treated as waste. If it has bed bugs, don't offer it to anyone, and tell whoever collects it so it can be wrapped before it's carried through the building.",
      },
      { type: "h3", text: "Can I put a sofa out for municipal pickup from a tower?" },
      {
        type: "p",
        text: "Possibly, but check first. Dubai Municipality's bulky waste service has access limits for high-rise buildings and doesn't cover free zones or real estate development zones. Where it does apply, you may need to bring the sofa down to an accessible point yourself. Never leave a sofa in a corridor or bin room while you wait.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (not available in development and free zones)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "how-to-choose-junk-removal-company-dubai",
    title: "How to choose a junk removal company in Dubai: 10 checks",
    description:
      "How to choose a junk removal company in Dubai: ten checks before you book, the red flags to walk away from, and the questions to ask on WhatsApp.",
    date: "2026-11-19",
    readMinutes: 7,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "To choose a junk removal company in Dubai, check that it's a real, licensed business, that it gives a fixed price from your photos, and that it tells you plainly what's included, where the waste goes and when you pay. A company that answers those questions clearly before the job is likely to handle the job well too.",
      },
      {
        type: "p",
        text: "Most bad experiences come from booking on price alone, through a number found on a flyer or a classified ad. These ten checks take a few minutes and filter out most of the problems.",
      },
      { type: "h2", text: "Ten checks" },
      { type: "h3", text: "1. Trade licence and business identity" },
      {
        type: "p",
        text: "Ask for the company's trade name and licence number. For a Dubai mainland company, you can look it up on the Department of Economy and Tourism website, under e-services and licence information. The record shows whether the licence is active, when it expires and which business activities it covers. A company that won't share its licence number is a company to skip.",
      },
      { type: "h3", text: "2. A fixed price from photos, not a vague range" },
      {
        type: "p",
        text: "A good company prices the job from clear photos and a few details about access. \"Between 200 and 800\" isn't a quote. Ask for one number, and ask what would change it.",
      },
      { type: "h3", text: "3. What's included: carrying, dismantling, sweep-up" },
      {
        type: "p",
        text: "Check whether the price covers carrying from the room, dismantling large pieces, loading, transport, disposal and a sweep of the space afterwards. Some quotes assume you'll bring everything down to the lobby yourself.",
      },
      { type: "h3", text: "4. Where the waste goes" },
      {
        type: "p",
        text: "Ask what happens after collection. A reasonable answer mentions reuse, recycling where possible and disposal through proper channels. Dubai's waste law forbids dumping waste in public places, including vacant land, so a vague answer here matters.",
      },
      { type: "h3", text: "5. Building access experience" },
      {
        type: "p",
        text: "In a tower in Dubai Marina or Business Bay, the job depends on service lift bookings, move permits and loading bay rules. In a community like JVC or an older building in Deira, it might be parking or stairs. Ask whether the company has worked in buildings like yours and what it needs from you.",
      },
      { type: "h3", text: "6. Payment timing" },
      {
        type: "p",
        text: "Find out when and how you pay. Paying once the job is finished and you've checked the space is a reasonable standard. Be wary of a large deposit for a small household job.",
      },
      { type: "h3", text: "7. Written confirmation" },
      {
        type: "p",
        text: "Before the day, get the price, date, time window and a list of what's going in writing. A WhatsApp message counts. It settles most disagreements before they start.",
      },
      { type: "h3", text: "8. Changes agreed before loading" },
      {
        type: "p",
        text: "Ask what happens if you add items on the day or the access turns out to be different. The answer should be that any change in price is agreed with you before anything extra is loaded.",
      },
      { type: "h3", text: "9. Honesty about what they won't take" },
      {
        type: "p",
        text: "A trustworthy company tells you what it can't take, such as chemicals, gas cylinders or medical waste, rather than accepting everything and dealing with it later.",
      },
      { type: "h3", text: "10. Realistic promises on timing" },
      {
        type: "p",
        text: "Same-day collection is often possible, but it depends on crews, traffic and your building's rules. A company that guarantees an exact time without asking about your building is guessing.",
      },
      {
        type: "callout",
        title: "Put us through the same checks",
        body: "Ask us any of these questions on WhatsApp. Send a photo and you'll get a fixed price, what's included, and when you pay, before you decide anything.",
      },
      { type: "h2", text: "Red flags before you book" },
      {
        type: "ul",
        items: [
          "No company name, only a first name and a mobile number",
          "Refusing to look at photos and insisting on cash in hand",
          "A price far below everyone else's, with no detail on what's included",
          "No answer on where the waste goes, or an offer to leave it somewhere nearby",
          "Pressure to decide on the phone before you've seen anything in writing",
          "An unmarked vehicle and a crew who don't know what job they're on",
        ],
      },
      {
        type: "p",
        text: "One red flag isn't always a reason to walk away, but two or three together usually are.",
      },
      { type: "h2", text: "Comparing two or three quotes fairly" },
      {
        type: "p",
        text: "Quotes are only comparable if every company sees the same job. Send each one the same photos, the same list of items and the same details about the floor, lift and parking. Then compare more than the final number:",
      },
      {
        type: "ul",
        items: [
          "What each price includes, line by line",
          "The date and time window offered",
          "When you pay, and whether a deposit is asked for",
          "How quickly and clearly each company answered your questions",
        ],
      },
      {
        type: "p",
        text: "A slightly higher quote that includes dismantling and carrying from the room is often better value than a lower one that leaves you to bring everything down to the lobby.",
      },
      { type: "h2", text: "Questions to ask on WhatsApp" },
      {
        type: "p",
        text: "Send your photos with these questions, and compare the answers side by side:",
      },
      {
        type: "ol",
        items: [
          "What's your company name and trade licence number?",
          "Is this a fixed price for everything in the photos?",
          "Does it include carrying from the room, dismantling and a sweep-up?",
          "What do you need from me for the lift, permit or gate pass?",
          "Where does the waste go after collection?",
          "When do I pay, and how?",
          "What happens to the price if I add something on the day?",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Should I pay upfront?" },
      {
        type: "p",
        text: "For a household clear-out, you shouldn't need to. Paying after the job, once you've checked the space, protects you if something isn't done. For very large commercial jobs, a deposit can be normal, but get the terms in writing.",
      },
      { type: "h3", text: "Is the cheapest quote a bad sign?" },
      {
        type: "p",
        text: "Not always. A low price can simply mean a crew is already nearby. It's a bad sign when it comes with no detail, no business name and no answer about where the waste goes. Compare what's included, not only the number.",
      },
    ],
    sources: [
      { label: "Khaleej Times (March 2025): Dubai trade licence types, application and verification", url: "https://www.khaleejtimes.com/life-and-living/dubai-trade-licence" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "it-asset-disposal-dubai",
    title: "IT asset disposal in Dubai: a guide for office IT teams",
    description:
      "IT asset disposal in Dubai for office IT teams: plan the inventory, deal with data first, manage collection in commercial towers and keep e-waste separate.",
    date: "2026-11-19",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "IT asset disposal in Dubai comes down to two separate jobs: dealing with the data, and moving the hardware. Do them in that order. Wipe or remove every drive, or hand them to a certified data destruction specialist, before any laptops, servers or printers leave the building.",
      },
      {
        type: "p",
        text: "This guide is for IT and facilities teams running a refresh, a downsizing or an office exit. It covers planning, data, the logistics of moving equipment out of a commercial tower, and keeping e-waste out of the general office waste.",
      },
      { type: "h2", text: "Plan the refresh: inventory, data and asset tags" },
      {
        type: "p",
        text: "Start with a list. A spreadsheet with one row per device makes every later step easier: who signs off, what gets wiped, what's collected and what's written off.",
      },
      {
        type: "ul",
        items: [
          "Asset tag or serial number, device type and location",
          "Whether it stores data: laptops, desktops, servers, network storage, phones, and printers or copiers with internal drives",
          "Whether it's leased, owned or due back to a supplier",
          "Its fate: redeploy, sell, donate, return or dispose",
          "The date it was wiped or its drive removed, and by whom",
        ],
      },
      {
        type: "p",
        text: "Check leases before anything else. Leased equipment usually goes back to the leasing company, and disposing of it by mistake is an expensive error.",
      },
      { type: "h2", text: "Data handling first" },
      {
        type: "p",
        text: "Removal isn't data destruction. A crew that collects your hardware moves it; it doesn't make the data on it unreadable. That step is yours, or a specialist's.",
      },
      {
        type: "p",
        text: "The UAE's personal data protection law, Federal Decree-Law No. 45 of 2021, expects companies that hold personal data to secure it and keep it confidential. Companies in DIFC are covered by the DIFC Data Protection Law No. 5 of 2020. Old drives full of staff and customer records are exactly the kind of data these laws are about.",
      },
      {
        type: "p",
        text: "For most devices, your IT team can wipe drives using the manufacturer's tools or remove them for separate destruction. Phones and tablets also need removing from any device-management system and the company's accounts, or the next user can't set them up. Keep a record of what was wiped, how and when, against each asset tag.",
      },
      { type: "h3", text: "When you need a certified data destruction specialist" },
      {
        type: "ul",
        items: [
          "Your policies, auditors or clients require a certificate of destruction",
          "Drives are faulty and can't be wiped",
          "Servers or storage held sensitive financial, health or client data",
          "You have too many devices to wipe and document in-house",
        ],
      },
      {
        type: "p",
        text: "In those cases, use a specialist that shreds or wipes drives and issues certificates. We don't issue data destruction certificates. We collect the hardware once the data has been dealt with.",
      },
      { type: "h2", text: "Collection logistics in commercial towers" },
      {
        type: "p",
        text: "IT equipment is heavy for its size. A rack of servers, a few multifunction printers and fifty monitors take careful handling down corridors and through lifts, and offices in DIFC, Business Bay, JLT and Dubai Silicon Oasis each have building rules to work around.",
      },
      { type: "h3", text: "Loading bays, access passes and after-hours slots" },
      {
        type: "ul",
        items: [
          "Book the loading bay and goods lift, and ask whether IT kit counts as a standard goods move",
          "Send crew and vehicle details for access passes early, because they can take days",
          "Ask whether collections are allowed after hours or at weekends, when staff and lifts are free",
          "Stage equipment near the lift on the day, labelled and with cables bundled",
        ],
      },
      {
        type: "callout",
        title: "Price the collection",
        body: "Once the data is dealt with, send us photos of the equipment and the building's loading rules on WhatsApp. We reply with a fixed price for collection.",
      },
      { type: "h2", text: "Reuse, resale and donation before disposal" },
      {
        type: "p",
        text: "Not everything on the list has to be scrapped. Once data has been dealt with, working equipment can often be used again:",
      },
      {
        type: "ul",
        items: [
          "Redeploy: newer monitors, docks and peripherals often have a second life elsewhere in the business",
          "Resell: IT resellers may buy recent laptops and network equipment in bulk",
          "Donate: schools and charities sometimes accept working, wiped devices. Ask what they can use before you deliver",
          "Return: leased devices and some vendor equipment go back to the supplier",
        ],
      },
      {
        type: "p",
        text: "Printers and copiers deserve a separate check. Many multifunction devices have internal hard drives that store scanned and printed documents, and leased copiers often belong to the supplier. Ask the supplier how the drive is handled before the device leaves.",
      },
      { type: "h2", text: "Keeping e-waste separate from general office waste" },
      {
        type: "p",
        text: "Electronics contain metals and components worth recovering, and batteries and some parts need careful handling. They shouldn't go into the office's general bins or skips.",
      },
      {
        type: "ul",
        items: [
          "Keep IT equipment in its own area, away from furniture and general waste",
          "Remove batteries from devices where you can, and tape the terminals",
          "Bundle cables and keep chargers with the devices they belong to",
          "Ask any collector where the equipment goes after collection",
        ],
      },
      { type: "h2", text: "Checklist for the day" },
      {
        type: "ol",
        items: [
          "Every device on the disposal list has a wipe or destruction record",
          "Leased and returnable equipment has been set aside",
          "The loading bay, lift and passes are confirmed",
          "Equipment is staged, labelled and counted against the inventory",
          "Someone from IT is on site to sign the equipment out",
          "The final count is checked before the vehicle leaves",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you collect servers and racks?" },
      {
        type: "p",
        text: "Yes, once the data has been dealt with and the equipment is powered down and disconnected. Tell us the number of racks, their height and whether they're bolted down, so the crew comes ready for the weight.",
      },
      { type: "h3", text: "Can we hand over drives that haven't been wiped?" },
      {
        type: "p",
        text: "We'd ask you not to. Wipe or remove drives first, or use a specialist that certifies destruction. We collect hardware, but we can't take responsibility for the data on it.",
      },
    ],
    sources: [
      { label: "UAE Government portal (u.ae): data protection laws, including Federal Decree-Law No. 45 of 2021 and DIFC Law No. 5 of 2020", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
    ],
  },
  {
    slug: "clear-dubai-property-from-abroad",
    title: "How to clear a Dubai property remotely from overseas",
    description:
      "How to clear a Dubai property remotely from overseas: who gives access, agreeing the job by photos or video call, keys and permits, and proof it's done.",
    date: "2026-11-20",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "You can clear a Dubai property remotely from overseas if three things are in place: someone in Dubai who can give the crew access, a clear agreement on what goes and what stays, and a way for you to see the result. Everything else, from the quote to payment, can be handled by message, photo and video call.",
      },
      {
        type: "p",
        text: "This is common for owners of apartments in Downtown Dubai or villas on Palm Jumeirah and in Jumeirah Golf Estates who live abroad, for families dealing with a relative's home, and for tenants whose plans changed after they flew. The steps below work whichever of those you are.",
      },
      { type: "h2", text: "Who can authorise and give access" },
      {
        type: "p",
        text: "Two roles need filling, and they can be the same person. Someone has to authorise the clearance: the owner, the tenant, or someone acting with their authority. And someone has to let the crew in on the day.",
      },
      {
        type: "ul",
        items: [
          "A property manager or letting agent who already holds keys",
          "A relative or friend living in Dubai",
          "The building's management or the community's security office, if they hold keys and agree to open up",
          "A tenant who is still in the property, if the clearance is of the owner's items",
        ],
      },
      {
        type: "p",
        text: "If someone other than you is giving instructions, make sure they really can. Building management and landlords may ask for proof, such as a signed letter from you naming that person, or a power of attorney for larger matters. Ask them what they'll accept before the day, not at the door.",
      },
      { type: "h2", text: "Agreeing scope by photos and video call" },
      {
        type: "p",
        text: "Without you there, the scope has to be clear in advance. Ask the person with access to photograph every room, cupboard, balcony, storeroom and parking space, or walk through the property on a video call. For a large villa, a video walk-through before the quote is often easier than dozens of photos.",
      },
      {
        type: "ul",
        items: [
          "List what stays: landlord-owned furniture, appliances on the inventory, and anything being kept or shipped",
          "Mark items that stay with coloured stickers, if someone can do it for you",
          "Say what should happen to documents and valuables found during the clearance",
          "Agree a cut-off: anything not on the keep list goes",
        ],
      },
      {
        type: "callout",
        title: "Get a quote without flying back",
        body: "Send photos or book a video call on WhatsApp. We reply with a fixed price, and nothing is booked until you agree it.",
      },
      { type: "h2", text: "Keys, building access and permits" },
      {
        type: "p",
        text: "Arrange the practical access a week or so before the clearance:",
      },
      {
        type: "ol",
        items: [
          "Decide who holds the keys and access cards on the day, and who gets them back afterwards",
          "Ask building management whether a move-out permit, service lift booking or contractor pass is needed, and who has to apply",
          "In a gated community, check what the security office needs for the crew and vehicle",
          "Share a contact number for the person with access, and make sure they know the time window",
        ],
      },
      {
        type: "p",
        text: "Permits are often tied to the owner or the registered tenant, so the application may need your details or a signed form even if you're abroad. Our move-out permit guide explains how the NOC and gate pass usually work.",
      },
      { type: "h2", text: "Items you want to keep" },
      {
        type: "p",
        text: "Decide what happens to anything you're keeping before the clearance day, because the crew will only take what's agreed. Small, valuable items such as documents, jewellery, photos and laptops are best collected by your contact in person. Larger pieces can go to a relative, a storage unit or a shipping company, but book that collection first, so the keep pile is gone before the clearance starts.",
      },
      {
        type: "p",
        text: "If something has to stay in the property, such as landlord-owned furniture, make it obvious. A sticker on each item, plus a written list shared with your contact and the crew, avoids any doubt.",
      },
      { type: "h2", text: "Timing it from another time zone" },
      {
        type: "ul",
        items: [
          "Work back from your deadline, such as a handover, a sale completion or a new tenant's move-in, and leave a spare day",
          "Agree a time window that suits the person with access, not only the crew",
          "Pick a time when you're awake and reachable in case a question comes up",
          "Confirm the day before: access, permits and who's meeting the crew",
        ],
      },
      { type: "h2", text: "Proof of completion: photos and handover" },
      {
        type: "p",
        text: "When you can't walk through the property yourself, photos are your proof. After the clearance, we send photos of the cleared rooms, so you can see the result before the keys go back.",
      },
      {
        type: "ul",
        items: [
          "Ask the person with access to do their own short walk-through, or a video call, too",
          "Check the rooms, storerooms and balconies you listed against the photos",
          "Keep the photos with the date, in case a landlord or buyer questions the condition later",
        ],
      },
      { type: "h2", text: "Payments and receipts" },
      {
        type: "p",
        text: "You pay after the job is finished. We agree a payment method that's easy for you when we confirm the quote, so being overseas doesn't hold anything up. Keep the quote, the confirmation and the completion photos together as your record of the job.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can my agent or a relative manage it?" },
      {
        type: "p",
        text: "Yes. Many remote clearances are run by an agent or relative who has the keys. You agree the scope and price, and they handle access on the day. Make sure building management knows they're acting for you, and tell them what's staying.",
      },
      { type: "h3", text: "What if something valuable is found during the clearance?" },
      {
        type: "p",
        text: "Agree this before the day. The usual approach is that documents, jewellery, cash or anything that looks personal is set aside, photographed and handed to the person with access, not loaded. A careful sweep beforehand is still the best protection.",
      },
    ],
  },
  {
    slug: "office-furniture-disposal-dubai",
    title: "Office furniture disposal in Dubai: reuse, resell or remove",
    description:
      "Office furniture disposal in Dubai: how to audit what you have, resale and donation routes, dismantling workstations, and clearing without stopping work.",
    date: "2026-11-20",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "Office furniture disposal in Dubai works best as three decisions, made in order: what can be reused in the business, what can be sold or donated, and what has to be removed. Settling the first two before you book a clearance usually means a smaller, cheaper removal and less going to waste.",
      },
      {
        type: "p",
        text: "This guide is for office managers, SMEs and co-working operators in places like JLT, Al Quoz and Dubai Investments Park who are downsizing, refurbishing or moving out.",
      },
      { type: "h2", text: "Audit: what is reusable, resaleable or scrap" },
      {
        type: "p",
        text: "Walk the office with a simple spreadsheet and sort every piece into one of three columns.",
      },
      {
        type: "ul",
        items: [
          "Reusable: good-condition chairs, storage and meeting tables that suit your next space",
          "Resaleable or donatable: sound furniture you won't use, especially branded task chairs, height-adjustable desks and steel storage",
          "Scrap: broken chairs, chipped laminate desks, damaged partitions and anything stained or sagging",
        ],
      },
      {
        type: "p",
        text: "Be honest in the scrap column. Worn laminate desks and old swivel chairs rarely sell, and holding onto them in the hope of a buyer often means paying to store them first and remove them later.",
      },
      {
        type: "p",
        text: "Count as you go: \"14 task chairs, 8 bench desks, 3 pedestal units\" is far more useful to a buyer or a clearance crew than \"a lot of furniture\". Photograph each type.",
      },
      {
        type: "p",
        text: "Before anything goes in a column, check who owns it. Furniture can be leased, provided with a serviced office, or left by a previous tenant and listed in your lease. None of that is yours to sell or throw away without agreement.",
      },
      { type: "h2", text: "Resale and donation routes for office furniture" },
      {
        type: "p",
        text: "Used office furniture moves best in batches. A buyer wants ten matching chairs, not one.",
      },
      {
        type: "ul",
        items: [
          "Used office furniture dealers may buy matching sets, usually collecting themselves",
          "Online marketplaces suit smaller lots and individual pieces in good condition",
          "Staff often want chairs, monitor arms and storage for home offices",
          "Schools, charities and community groups sometimes accept sound furniture, but ask what they can use and collect",
          "The building or the incoming tenant may want to keep some pieces, which saves everyone a move",
        ],
      },
      {
        type: "p",
        text: "Leave time. Selling and donating take weeks, not days, so start this at least a month before you need the space empty. Whatever hasn't gone by the cut-off date moves to the removal list.",
      },
      { type: "h3", text: "Getting furniture ready to sell" },
      {
        type: "ul",
        items: [
          "Wipe down desks and chairs, and photograph matching pieces together as a set",
          "Note the brand and model where you can find it, usually on a label under the seat or desktop",
          "Give dimensions for desks and storage, so buyers know whether it fits their space",
          "Be clear about faults, such as a broken gas lift or a missing key",
          "Set collection terms: the buyer collects, from the loading bay, during the building's permitted hours",
        ],
      },
      {
        type: "callout",
        title: "Price the leftovers",
        body: "Send photos of what's left after resale and donation on WhatsApp, with the building and floor. We reply with a fixed price for the clearance.",
      },
      { type: "h2", text: "Dismantling workstations and partitions" },
      {
        type: "p",
        text: "Most office furniture has to come apart to leave the building. Bench desks unbolt into frames and tops, cable trays and screens come off, and pedestals roll out separately. Our crews dismantle freestanding furniture on site as part of the clearance.",
      },
      {
        type: "ul",
        items: [
          "Clear desks of personal items, papers and IT equipment first",
          "Unplug and remove monitors and computers, which should be handled separately from furniture",
          "Empty filing cabinets and pedestals, and keep the keys with them",
          "Note anything bolted to the floor or wall",
        ],
      },
      { type: "h3", text: "Freestanding vs fixed partitions" },
      {
        type: "p",
        text: "Freestanding partitions and desk screens clip or bolt to the furniture and can be removed with it. Fixed partitions, glass walls and anything built into the floor or ceiling are part of the fit-out. Those need a fit-out contractor, and often the building's approval, before they come out.",
      },
      { type: "h2", text: "What happens to the furniture nobody wants" },
      {
        type: "p",
        text: "Furniture that can't be reused, sold or donated still doesn't all end up in the same place. Steel frames, filing cabinets and metal storage can be recycled for their metal. Laminate and particle board are harder to recycle and are more often disposed of. We set aside what can be reused or recycled where possible, and the rest goes for disposal through proper channels.",
      },
      {
        type: "p",
        text: "Separating as you dismantle helps. Keeping metal frames apart from desktops and cardboard apart from both makes it far more likely each part goes somewhere useful.",
      },
      { type: "h2", text: "Clearing without disrupting staff" },
      {
        type: "p",
        text: "If the office is still working, plan the clearance around the people in it.",
      },
      {
        type: "ul",
        items: [
          "Clear in zones, starting with empty desks, storerooms and unused meeting rooms",
          "Book evenings or weekends where the building allows it, so lifts and corridors are free",
          "Tell staff which day their area is cleared, and what they need to empty first",
          "Keep fire exits and corridors clear between visits",
        ],
      },
      {
        type: "p",
        text: "After the final visit, walk each zone with the clearance list. Check under desks, inside cupboards and in the storeroom for anything missed, then take dated photos of the empty space. If the office is being handed back, those photos are useful when the landlord inspects it.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you take partitions once the fit-out contractor has removed them?" },
      {
        type: "p",
        text: "Yes. Once fixed partitions, ceilings or flooring have been stripped by a contractor, we can clear the panels and debris they leave behind, along with the rest of the furniture.",
      },
      { type: "h3", text: "Is it worth selling old office chairs?" },
      {
        type: "p",
        text: "For matching sets of good branded task chairs, often yes. For mixed, worn or basic chairs, usually not. The time spent listing and arranging collections costs more than they'll sell for.",
      },
    ],
  },
  {
    slug: "donate-furniture-dubai",
    title: "Where to donate furniture in Dubai, and what's accepted",
    description:
      "How to donate furniture in Dubai: which pieces charities and groups accept, the ways to give furniture away, arranging pickup, and what to do with the rest.",
    date: "2026-11-21",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "To donate furniture in Dubai, start with its condition: clean, sound and complete pieces find a home quickly, while stained, broken or upholstered items usually don't. Then choose a route, such as a charity, a community group or a noticeboard, and confirm what they accept and who collects before you promise anything.",
      },
      {
        type: "p",
        text: "Policies on what can be donated change often, and the details passed around online go out of date quickly. So this guide doesn't list organisations. It shows you how to check what's donatable, where to offer it, and what to ask so a pickup actually happens.",
      },
      { type: "h2", text: "Is your furniture donatable? A quick condition check" },
      {
        type: "p",
        text: "Ask yourself whether you'd be happy to receive the piece as it is. If the answer is yes, it's probably donatable. A few quick checks:",
      },
      {
        type: "ul",
        items: [
          "It's clean, with no stains, smells or signs of pests",
          "It's structurally sound: no wobbly legs, split joints or broken drawers",
          "It's complete, with its shelves, handles, keys and fixings",
          "It can be moved, or taken apart and moved, by the people collecting it",
        ],
      },
      { type: "h3", text: "What most charities refuse" },
      {
        type: "ul",
        items: [
          "Broken, damaged or heavily worn furniture",
          "Pieces with missing parts that can't easily be replaced",
          "Very large, heavy items they have no space or vehicle for",
          "Flat-pack furniture that has been rebuilt several times and no longer holds together",
        ],
      },
      { type: "h3", text: "Why mattresses and upholstered pieces are often declined" },
      {
        type: "p",
        text: "Mattresses, sofas and upholstered chairs are hard to check for hygiene and pests, and hard to clean properly. Many groups won't take them at all, and some only take them nearly new. If a sofa or mattress isn't in excellent condition, plan to dispose of it rather than donate it.",
      },
      { type: "h2", text: "Ways to donate in Dubai" },
      { type: "h3", text: "Registered charities and their acceptance rules" },
      {
        type: "p",
        text: "Some UAE charities accept household furniture for families in need, but what they take and whether they collect varies, and it changes. Before you offer anything, contact the charity directly through its official website or phone line, and check three things: whether it accepts furniture at the moment, which items and in what condition, and whether it collects or you must deliver.",
      },
      {
        type: "p",
        text: "Be cautious with websites and numbers that appear only in adverts or listings. Some companies use the word \"charity\" for what is a paid removal service. A registered charity will be clear about who it is.",
      },
      { type: "h3", text: "Community groups and give-away posts" },
      {
        type: "p",
        text: "Neighbourhood and expat groups online are often the fastest way to rehome furniture. Post clear photos, the dimensions, the area and the date it must go. Free items usually attract takers within days, but expect some people not to turn up. Keep a reserve list.",
      },
      { type: "h3", text: "Workplace and building noticeboards" },
      {
        type: "p",
        text: "Colleagues, your building's residents and the community's maintenance staff may want what you're giving away. A note on the noticeboard or in the residents' group reaches people who live close by, which makes collection much easier.",
      },
      {
        type: "callout",
        title: "Clearing what's left",
        body: "Send a photo of whatever hasn't found a home on WhatsApp. We reply with a fixed price, set aside items for reuse where possible, and take the rest.",
      },
      { type: "h2", text: "Arranging pickup or drop-off" },
      { type: "h3", text: "What to ask before you book" },
      {
        type: "ul",
        items: [
          "Do you accept this item, in this condition, right now?",
          "Do you collect, and is there a charge?",
          "How many people will come, and will they carry it from the flat or only from the ground floor?",
          "Can you take it apart if it doesn't fit through the door?",
          "What happens if you can't take it on the day?",
        ],
      },
      { type: "h3", text: "Timing a donation with a move-out date" },
      {
        type: "p",
        text: "Donations take longer than people expect. Collections get rescheduled, and some items are turned down on the doorstep. Start offering furniture three or four weeks before you move out, and set a cut-off a week before the handover. Anything still there after the cut-off goes to removal, so it doesn't end up in the corridor on your last day. Keep a simple list of who is collecting what, when, and their phone number, and confirm each collection the day before.",
      },
      {
        type: "p",
        text: "In a tower, book the service lift for any collection and tell the building who is coming. In older areas like Deira and Al Qusais, check where a van can stop. For larger collections in Al Quoz and the newer communities, ask whether the group needs help loading.",
      },
      { type: "h2", text: "What to do with pieces nobody will take" },
      {
        type: "p",
        text: "Some furniture won't find a taker, however good your intentions. That doesn't mean it has to be dumped.",
      },
      {
        type: "ul",
        items: [
          "Dubai Municipality's free bulky waste service takes household furniture where your address is eligible. Request it on 800900 or through the municipality's apps",
          "Metal frames, shelving and some materials can be recycled rather than thrown away",
          "A removal crew can take the rest in one visit, carrying it from wherever it is",
        ],
      },
      {
        type: "p",
        text: "Never leave furniture beside the bins or in the corridor in the hope someone will take it. Dubai fines leaving goods near waste containers, and buildings can charge for clearing them.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do charities collect from towers?" },
      {
        type: "p",
        text: "Some do, but many only collect from the ground floor or the loading bay, and few have staff to carry heavy furniture down from upper floors. Ask before you book, and arrange the service lift yourself.",
      },
      { type: "h3", text: "Can I donate furniture for free pickup?" },
      {
        type: "p",
        text: "Sometimes. A charity or a person collecting a free item may come at no cost, but it depends on the item, the location and their capacity. If a company offers free pickup and then charges for items it says it can't use, you're dealing with a removal service, not a charity.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (furniture and used electrical appliances)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "dumping-furniture-next-to-bin-dubai-rules",
    title: "Dumping fines in Dubai: can you leave furniture by the bin?",
    description:
      "Can you leave furniture by the bin in Dubai? What the 2024 waste law says about dumping, the fines in the published schedule, and the legal alternatives.",
    date: "2026-11-21",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "No. Leaving furniture beside a bin, in a corridor or on empty land in Dubai is treated as dumping, not as a collection. Dubai's waste law forbids it, and the published penalty schedule lists fines starting at AED 500 for goods left in public places and AED 1,000 for goods left near a waste container.",
      },
      {
        type: "p",
        text: "The good news is that the legal alternatives are easy, and one of them is free. Here's what the rules say, what the fines are, and what to do instead.",
      },
      { type: "h2", text: "What Law No. 18 of 2024 says" },
      {
        type: "p",
        text: "Dubai's waste management law, Law No. 18 of 2024, sets the basic rule in Article 6, on public cleanliness: \"No Person may dump, discard, place, spill, discharge, or otherwise dispose of any Waste in Public Places or in places other than those designated for this purpose.\"",
      },
      {
        type: "p",
        text: "The law's definition of a public place is wide. It includes roads, streets, pavements, beaches, the creek, public squares and vacant land plots. A sofa left on the pavement or a wardrobe left on the empty plot at the end of the road is covered.",
      },
      {
        type: "p",
        text: "Article 6 also protects the bins themselves. It bans scattering the contents of a waste container, moving one without approval, using one for anything other than its purpose, and parking beside one in a way that blocks collection.",
      },
      { type: "h2", text: "Fines: what the published schedules show" },
      {
        type: "p",
        text: "Under the 2024 law, fines can reach AED 500,000, and the fine doubles if the same violation is repeated within a year, up to that limit. The law leaves the specific amount for each violation to a separate resolution of the Executive Council.",
      },
      {
        type: "p",
        text: "The detailed public hygiene schedule published on the Dubai Legislation Portal is Executive Council Resolution No. 14 of 2015. Its relevant entries include:",
      },
      {
        type: "ul",
        items: [
          "AED 1,000 for leaving equipment or goods near a waste container in a way that may hinder waste disposal",
          "AED 1,000 for disposing of waste in public places, on vacant land or outside designated disposal sites",
          "AED 500 for leaving goods in a public place, on a roof or on a balcony in a way that spoils the appearance of the city",
          "AED 5,000 for disposing of waste or hazardous materials in places other than designated sites",
        ],
      },
      {
        type: "p",
        text: "Amounts and schedules can be updated, so check the Dubai Legislation Portal for the current version before relying on a figure. The direction is clear either way: dumping furniture costs far more than disposing of it properly.",
      },
      {
        type: "p",
        text: "A fine isn't the only cost. Article 23 of the 2024 law requires the person responsible to put the violation right at their own expense. If they don't, Dubai Municipality can do it and charge them the cost, plus 25% as an administrative fee. Clearing a dumped sofa yourself, then paying for it twice, is the worst outcome of all.",
      },
      { type: "h2", text: "Building rules on bin rooms" },
      {
        type: "p",
        text: "Separately from the law, your building or community has its own rules. Bin rooms and chutes are for bagged household waste. A wardrobe in the bin room blocks the space for everyone, and in many towers it's against the building rules.",
      },
      {
        type: "ul",
        items: [
          "Buildings can charge residents for clearing bulky items left in bin rooms or corridors",
          "Items in corridors and stairwells can block fire exits, which building management takes seriously",
          "Communities may issue violation notices for items left on verges and shared areas",
          "Disputes over abandoned items often surface at move-out, when deposits are on the line",
        ],
      },
      {
        type: "p",
        text: "If you're not sure what your building allows, ask the management office before anything leaves the flat. The same applies in villa communities, where verges and shared areas are usually covered by community rules.",
      },
      {
        type: "callout",
        title: "Out of the flat, not by the bin",
        body: "Send a photo of what needs to go on WhatsApp. We reply with a fixed price, carry it from the room and take it away for proper disposal.",
      },
      { type: "h2", text: "Legal alternatives, free and paid" },
      { type: "h3", text: "Free: Dubai Municipality's bulky waste service" },
      {
        type: "p",
        text: "Dubai Municipality runs a free bulky waste collection for household furniture and used appliances. You request it on 800900, through the municipality's apps or website, and a staff member contacts you to arrange the pickup. The service doesn't cover free zones or real estate development zones, and it has access limits for high-rise buildings.",
      },
      { type: "h3", text: "Free: give it away" },
      {
        type: "p",
        text: "If the furniture is clean and sound, offer it to friends, neighbours, colleagues or a community group. Agree a collection date and a cut-off, so it doesn't sit in the corridor waiting. Our guide to donating furniture in Dubai explains what charities and community groups usually accept.",
      },
      { type: "h3", text: "Paid: a removal crew" },
      {
        type: "p",
        text: "A crew carries the furniture from wherever it is, dismantles it if needed and takes it away in one visit. It's the quickest option when you're in a tower, outside the municipal service area, or working to a deadline. Send photos first, so you know the fixed price before anyone arrives.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I leave items for the municipality without booking?" },
      {
        type: "p",
        text: "No. The municipal bulky waste service is booked in advance. Leaving furniture by the bins and hoping it's taken counts as leaving goods near a waste container. Book first, then put items out only when and where you're told.",
      },
      { type: "h3", text: "Is it still dumping if I put a \"free\" sign on it?" },
      {
        type: "p",
        text: "Yes. A sign doesn't change where the furniture is. Goods left beside a bin or in a public place fall under the same schedule entries, whether or not you hope someone takes them. Offer it online or on a noticeboard instead, and only put it out when a taker is on the way.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management (Articles 2, 6, 20 and 23)", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015 (public hygiene violations and penalties)", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
      { label: "Dubai Municipality: bulky waste disposal service", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "how-to-dispose-washing-machine-in-dubai",
    title: "How to dispose of a washing machine in Dubai",
    description:
      "How to dispose of a washing machine in Dubai: getting it disconnected safely, draining and securing the drum, the four ways to get rid of it, and stacked units.",
    date: "2026-11-22",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "To dispose of a washing machine in Dubai, have it disconnected from the water supply and drained first, then choose a route: an exchange when you buy a new one, a sale if it works, Dubai Municipality's free bulky waste pickup, or a crew to carry it out. The disconnection is the step people skip, and the one that causes floods.",
      },
      {
        type: "p",
        text: "A washing machine is heavy, it holds water even when it looks empty, and it's connected to both the plumbing and the electricity. Here's how to get it out without damage, in a villa or a flat.",
      },
      { type: "h2", text: "Before anything: disconnect water safely" },
      {
        type: "p",
        text: "A washing machine is connected in three places: a cold water inlet hose, a drain hose to a standpipe or the sink waste, and the power socket. Before it moves, all three need undoing, and the water supply needs closing so nothing leaks when the hose comes off.",
      },
      {
        type: "ul",
        items: [
          "Switch off and unplug the machine",
          "Close the isolation valve on the water supply behind or beside it",
          "Disconnect the inlet hose, with a towel and a bucket ready",
          "Unhook or disconnect the drain hose, which will still hold some water",
          "Check the floor and the wall behind for leaks once it's pulled out",
        ],
      },
      { type: "h3", text: "Why a technician should disconnect plumbed appliances" },
      {
        type: "p",
        text: "If the valve is stiff or old, it may not close fully, or it may leak once it's moved. In a flat, a leak can reach the unit below before anyone notices. If you're not confident, ask your building's maintenance team or a plumber to disconnect the machine and cap the supply. Our crews unplug and move appliances, but we don't disconnect anything plumbed in or gas-fed, so book the disconnection before collection day.",
      },
      { type: "h2", text: "Draining and securing the drum" },
      {
        type: "p",
        text: "Even after a spin cycle, water sits in the pump and the bottom of the drum. Most front-loaders have a small drain hose or filter cap behind a panel at the bottom front. Put a shallow tray and towels down, open it slowly and let it drain fully. This also tells you whether the filter is blocked, which is worth knowing if you're selling.",
      },
      {
        type: "p",
        text: "If the machine is going to someone who'll use it, the drum needs securing. New machines are delivered with transit bolts that lock the drum in place, and refitting them protects the drum and suspension in a van. If the bolts are long gone, wedge the drum with towels and keep the machine upright.",
      },
      {
        type: "ul",
        items: [
          "Leave the door ajar for a day afterwards so it dries out and doesn't smell",
          "Tape the door shut and coil the hoses on the back before it's moved",
          "Remove the detergent drawer if it's loose, and keep it with the machine",
        ],
      },
      { type: "h2", text: "Four ways to get rid of an old washer" },
      { type: "h3", text: "Retailer exchange" },
      {
        type: "p",
        text: "If you're buying a new machine, ask the shop whether it takes the old one away. Some retailers run exchange or buyback offers, and some delivery teams will remove the old machine, sometimes for a fee. Check before you pay, because the delivery team usually won't disconnect it for you.",
      },
      { type: "h3", text: "Resale" },
      {
        type: "p",
        text: "A working machine a few years old can sell, especially a well-known brand. Be honest about its age and any faults, include the model number, and agree who carries it before the buyer arrives.",
      },
      { type: "h3", text: "Municipal pickup" },
      {
        type: "p",
        text: "Dubai Municipality's free bulky waste service covers used electrical appliances. You request it on 800900 or through the municipality's apps or website. The service doesn't cover free zones or real estate development zones and has access limits for high-rise buildings, so it suits villas in eligible areas best.",
      },
      { type: "h3", text: "A removal crew" },
      {
        type: "p",
        text: "A crew carries the machine from the laundry or kitchen, protects the floors on the way out and directs it towards recycling where possible. It's the easiest option on an upper floor, from a tower, or when the machine is going with other items.",
      },
      {
        type: "callout",
        title: "Price it from a photo",
        body: "Once it's disconnected, send a photo of the washing machine on WhatsApp, with your area and floor. We reply with a fixed price, working or not.",
      },
      { type: "h2", text: "Washer-dryers and stacked units" },
      {
        type: "p",
        text: "A combined washer-dryer is moved like a washing machine, but it's usually heavier. A vented tumble dryer also has a vent hose to remove, and a condenser dryer has a water container to empty.",
      },
      {
        type: "p",
        text: "Stacked units, with a dryer on top of a washer, are common in Dubai flats where space is tight. The dryer is usually held by a stacking kit, a bracket or strap fixed to the washer. Never try to move the pair together. Separate them first, lift the dryer down with two people, then move each machine on its own.",
      },
      {
        type: "ul",
        items: [
          "Check whether the units sit in a cupboard with a door frame that has to come off",
          "Measure the cupboard opening and the route to the lift",
          "Ask whether the washer is built in under a worktop, which may need a fitter to release it",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Who disconnects the washer if the crew doesn't?" },
      {
        type: "p",
        text: "Your building's maintenance team, your landlord's maintenance contractor or a plumber. Many buildings handle it as a small maintenance request. Book it for the day before or the morning of the collection, and ask them to cap the water supply.",
      },
      { type: "h3", text: "Is the washing machine mine to dispose of?" },
      {
        type: "p",
        text: "Check first if you rent. In many furnished flats, and some unfurnished ones, the washing machine belongs to the landlord and is on the inventory. If it's broken, report it rather than replacing and disposing of it yourself.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (furniture and used electrical appliances)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "moving-out-sale-dubai",
    title: "Moving-out sale in Dubai: what sells and what doesn't",
    description:
      "How to run a moving-out sale in Dubai: plan it three to four weeks out, price and bundle well, follow building rules, and book clearance for the leftovers.",
    date: "2026-11-22",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "A moving-out sale in Dubai works best as a short, planned event: list everything three to four weeks before you leave, price to sell rather than to recover what you paid, and set a hard end date. Book the clearance for whatever's left before the sale starts, not after it ends.",
      },
      {
        type: "p",
        text: "This guide is about selling a whole home's contents in one go, against a deadline. For selling individual pieces when you're not in a hurry, the approach is different.",
      },
      { type: "h2", text: "Plan the sale 3 to 4 weeks out" },
      {
        type: "ol",
        items: [
          "Four weeks out: walk through every room and list what's for sale, what's moving with you and what's staying with the landlord",
          "Three weeks out: photograph and list everything, and post the sale in your building and community groups",
          "Two weeks out: hold collection days or viewing slots, and drop prices on anything with no interest",
          "One week out: stop selling large items, so buyers aren't collecting while your movers pack",
          "Final days: clear the leftovers and hand over a swept, empty home",
        ],
      },
      {
        type: "p",
        text: "Keep a simple list of what's sold, to whom, for how much and when they're collecting. With twenty items and a dozen buyers, it's the only way to stay on top of it.",
      },
      { type: "h2", text: "Pricing, bundling and listing photos" },
      {
        type: "p",
        text: "Buyers at a moving-out sale expect a bargain, because they know you're leaving. Price for a quick sale, not for what the item cost new. If something hasn't had a single message in a few days, it's priced too high.",
      },
      {
        type: "ul",
        items: [
          "Bundle related items: a bed with its mattress, a dining table with its chairs, a desk with its chair",
          "Group small things into a single \"kitchen lot\" or \"kids' bundle\" rather than listing each one",
          "Photograph each piece in daylight, in the room, with any marks or faults shown honestly",
          "Give dimensions for every piece of furniture, since buyers need to know it will fit",
          "Say clearly when the item must be collected and that the buyer handles carrying",
        ],
      },
      { type: "h3", text: "Show appliances working" },
      {
        type: "p",
        text: "Appliances sell far more easily when buyers can see them work. Keep the fridge, washing machine and microwave connected until the buyer collects, and offer to switch them on during a viewing. Note the model number in the listing, and agree who disconnects plumbed-in appliances before the buyer arrives with a van.",
      },
      { type: "h2", text: "Getting paid and handing over" },
      {
        type: "p",
        text: "A moving-out sale means a lot of short meetings with strangers, often in the evening. A few habits keep them simple and safe:",
      },
      {
        type: "ul",
        items: [
          "Agree the price and payment method in writing before the buyer travels",
          "Take payment before the item leaves the flat, and check a transfer has arrived rather than trusting a screenshot",
          "Be wary of buyers who offer to pay more than the asking price, or ask you to send money back",
          "Have someone else at home for evening collections where you can",
          "Mark each item as sold in your listing straight away, so you don't sell it twice",
        ],
      },
      { type: "h2", text: "Building rules: buyers, visitors and lift use" },
      {
        type: "p",
        text: "In a tower in JLT, Motor City or Dubai Sports City, a stream of buyers collecting furniture needs some planning. Ask building management before you start:",
      },
      {
        type: "ul",
        items: [
          "Whether visitors need registering at reception",
          "Whether furniture can go down in the passenger lift, or only the service lift",
          "Whether the service lift has to be booked for each collection",
          "Where buyers can park and load",
        ],
      },
      {
        type: "p",
        text: "Group collections into set slots, such as two evenings and a weekend morning, rather than letting buyers turn up whenever they like. It's easier on you, on the building and on your neighbours.",
      },
      { type: "h2", text: "What never sells" },
      {
        type: "p",
        text: "Some things are hard to sell however low the price. Plan to clear them rather than spend your last weeks answering messages about them:",
      },
      {
        type: "ul",
        items: [
          "Used mattresses and pillows",
          "Worn or stained sofas and upholstered chairs",
          "Flat-pack furniture that has been taken apart and rebuilt before",
          "Old, heavy televisions and outdated electronics",
          "Half-used paint, cleaning products and toiletries",
          "Large items that only fit your current home, such as built-to-measure wardrobes",
        ],
      },
      {
        type: "p",
        text: "Offer the near-misses free in your community group before you give up on them. Free items often go within a day, as long as the taker collects.",
      },
      {
        type: "callout",
        title: "Book the leftovers early",
        body: "Send photos of what you expect to be left on WhatsApp, with your move-out date. We reply with a fixed price, and you can add or remove items as the sale goes on.",
      },
      { type: "h2", text: "Book clearance for the leftovers before the sale ends" },
      {
        type: "p",
        text: "However well the sale goes, something will be left. The mistake is waiting until the last day to deal with it, when the service lift is booked for your movers and buyers are still messaging.",
      },
      {
        type: "ul",
        items: [
          "Book the clearance when you start the sale, for a day or two before handover",
          "Send updated photos as items sell, so the price matches what's actually left",
          "Agree a cut-off: anything unsold by then goes with the clearance",
          "Keep the clearance day separate from your packers' day if you can",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can buyers collect on handover day?" },
      {
        type: "p",
        text: "It's best not to. Handover day is for the final walk-through with your landlord or agent, and the building may need the lift for other moves. Set your last collection at least a day before, so anything unclaimed can go with the clearance.",
      },
      { type: "h3", text: "Should I take a deposit from buyers?" },
      {
        type: "p",
        text: "For large items with a collection date a few days away, a small deposit reduces no-shows. Agree it in writing on WhatsApp, and say what happens if the buyer doesn't collect by the agreed time.",
      },
    ],
  },
  {
    slug: "sell-used-furniture-dubai",
    title: "Where to sell used furniture in Dubai, and when to skip it",
    description:
      "Where to sell used furniture in Dubai: what sells second-hand, your selling options, pricing and hand-over, and when to stop selling and clear the rest.",
    date: "2026-11-23",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "The best places to sell used furniture in Dubai are online classifieds and marketplace groups, used-furniture buyers who collect, and your own building's resident groups. Good-condition, well-known pieces sell. Worn, bulky or dated ones often don't, and knowing which is which saves you weeks of messages.",
      },
      {
        type: "p",
        text: "This guide is for selling individual pieces, whether you're upgrading, moving or clearing a furnished unit. We don't buy furniture ourselves. We clear what doesn't sell, so we see both sides.",
      },
      { type: "h2", text: "What actually sells second-hand in Dubai" },
      {
        type: "p",
        text: "Dubai has a lot of second-hand furniture on offer, because people move often. That means buyers can be choosy. What sells is what they'd struggle to find cheaper elsewhere.",
      },
      { type: "h3", text: "Brands and condition buyers ask about" },
      {
        type: "ul",
        items: [
          "Well-known brands, where buyers can look up the price new",
          "Solid wood pieces rather than particle board",
          "Clean, unstained sofas and armchairs in neutral colours",
          "Dining sets with all their chairs",
          "Home office furniture, such as desks and good task chairs",
          "Children's furniture and outdoor sets in good condition",
        ],
      },
      {
        type: "p",
        text: "Expect the first questions to be about age, condition, smoke and pets, and exact dimensions. Have the answers ready in your listing.",
      },
      { type: "h3", text: "Items that rarely sell" },
      {
        type: "ul",
        items: [
          "Used mattresses",
          "Stained or sagging upholstery",
          "Flat-pack furniture that has been moved before",
          "Very large wardrobes and wall units made for one particular room",
          "Dated glass and veneer pieces",
        ],
      },
      {
        type: "p",
        text: "If a piece is on this list, don't spend weeks trying to sell it. Offer it free in a community group, and if nobody takes it within a few days, add it to the clearance.",
      },
      { type: "h2", text: "Your selling options" },
      { type: "h3", text: "Online classifieds and marketplace groups" },
      {
        type: "p",
        text: "Classifieds sites and online marketplace groups reach the most buyers. They also bring the most time-wasters, so be ready for questions, haggling and buyers who don't turn up. List the item clearly once, and repost it if it slips down the feed.",
      },
      { type: "h3", text: "Used-furniture buyers who collect" },
      {
        type: "p",
        text: "Some second-hand dealers buy furniture and collect it themselves. You'll usually get less than a private sale, but it can be one visit for several pieces. Ask for a price from photos first, agree what they're taking, and confirm they'll carry it from the room.",
      },
      { type: "h3", text: "Building noticeboards and resident groups" },
      {
        type: "p",
        text: "Your neighbours are the easiest buyers of all. In towers in JLT or Business Bay, or a community like Dubai Hills Estate, a post in the residents' group reaches people who can collect without a van. It's often the quickest way to sell a dining table or a bookcase.",
      },
      { type: "h2", text: "Pricing a piece and handing it over" },
      {
        type: "p",
        text: "Check what a similar item sells for second-hand, not what you paid. A piece a few years old in good condition often sells for a fraction of its price new. Start a little high if you have time, and drop the price if there's no interest within a week.",
      },
      {
        type: "ul",
        items: [
          "Photograph the piece in daylight from the front and the side, plus any marks",
          "Give the dimensions, the brand and, where possible, the model name",
          "Say clearly that the buyer collects and carries, and from which floor",
          "Take payment before the item leaves, and confirm any transfer has arrived",
        ],
      },
      {
        type: "p",
        text: "In a tower, the buyer will need the service lift. Agree a collection time that matches a lift slot, and tell reception who's coming.",
      },
      {
        type: "callout",
        title: "For what doesn't sell",
        body: "Send photos of the pieces that haven't found a buyer on WhatsApp. We reply with a fixed price to carry them out and take them away.",
      },
      { type: "h2", text: "Selling stock from furnished units" },
      {
        type: "p",
        text: "Landlords refreshing furnished flats often have several matching sets to sell at once: beds, sofas, dining sets and white goods. That changes the approach.",
      },
      {
        type: "ul",
        items: [
          "Sell by room or by unit as a lot, rather than piece by piece",
          "Ask used-furniture dealers to price the whole lot from photos, since they buy in volume",
          "Time the sale so buyers collect before the new furniture is delivered",
          "Keep the tenancy inventory to hand, so nothing listed for the next tenant is sold by mistake",
        ],
      },
      { type: "h2", text: "The cut-off: when to stop selling and clear the rest" },
      {
        type: "p",
        text: "Selling furniture takes time, and time is often what you don't have before a move. Set a cut-off date before you start.",
      },
      {
        type: "ul",
        items: [
          "If a piece hasn't had a serious enquiry in two weeks, drop the price or offer it free",
          "If it still hasn't gone a week before you need the space empty, stop selling it",
          "Book the clearance early, and add or remove items as they sell",
          "Don't leave unsold furniture in the corridor in the hope a buyer turns up",
        ],
      },
      {
        type: "p",
        text: "It's easy to underrate the cost of a slow sale: evenings answering messages, rearranged viewings and a last-minute scramble. For a low-value piece, giving it away or clearing it is often the better deal.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do used furniture buyers pay for broken items?" },
      {
        type: "p",
        text: "Rarely. Dealers and private buyers want furniture they can use or resell straight away. Broken, stained or incomplete pieces are usually refused, or taken only as part of a larger deal. Plan to dispose of them instead.",
      },
      { type: "h3", text: "Who books the service lift when a buyer collects?" },
      {
        type: "p",
        text: "Usually you do, as the resident. Many buildings only take lift bookings from the tenant or owner. Book the slot, give the buyer the time, and tell reception their name and vehicle so they're let in.",
      },
      { type: "h3", text: "Is a sofa I paid a lot for worth selling?" },
      {
        type: "p",
        text: "Often, if it's clean, a known brand and a few years old at most. What you paid matters less than its condition and how easy it is to collect. A large, heavy sofa that needs dismantling to leave the flat sells more slowly than a smaller one, so price it with that in mind.",
      },
    ],
  },
  {
    slug: "free-zone-office-clearance-dubai",
    title: "Free zone office clearance in Dubai: passes and handover",
    description:
      "Clearing an office in a Dubai free zone: why access takes extra steps, what crews and vehicles must supply, lead times for passes, and handover.",
    date: "2026-11-23",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "Clearing an office in a Dubai free zone takes the same work as anywhere else, plus one extra layer: access. Free zones control who and what comes in through their own permit and pass systems, so a clearance has to be planned around them. Start the pass process a week or more before the clearance, not the day before.",
      },
      {
        type: "p",
        text: "This guide covers what to expect in free-zone office clusters such as JLT, DIFC, Dubai Silicon Oasis, Jebel Ali and Dubai South. Each authority runs its own system, so use it as a checklist and confirm the details with yours.",
      },
      { type: "h2", text: "Why free-zone buildings have extra access steps" },
      {
        type: "p",
        text: "A free zone is run by its own authority, which licenses the companies inside it and controls access to its areas and buildings. On top of the building's own rules, there's often a zone-level pass for people and vehicles. Two documented examples show how this works.",
      },
      {
        type: "p",
        text: "At Jebel Ali Free Zone, gate passes are handled through Tasreeh, an online gate pass system. The visitor creates an account and selects the company they're visiting, and the pass is issued once that company accepts the request. Passes range from day and weekly passes to temporary and longer-term ones.",
      },
      {
        type: "p",
        text: "In JLT, the tenant handbook for retail units issued by DMCC says contractors and suppliers must get temporary access permits from Security. Fit-out contractors must submit trade licences, insurance certificates and staff lists before they're allowed on site. Goods move through designated loading bays and service corridors.",
      },
      {
        type: "p",
        text: "Other zones, including DIFC and Dubai Silicon Oasis, have their own procedures, often run through the building's property manager. Ask them early, in writing.",
      },
      { type: "h2", text: "Information crews and vehicles usually need to supply" },
      {
        type: "p",
        text: "Requirements vary, but most pass and permit requests ask for some combination of:",
      },
      {
        type: "ul",
        items: [
          "The contractor's company name and trade licence",
          "Names and ID details for each crew member",
          "Vehicle registration numbers, and sometimes vehicle type and size",
          "The date, time window and purpose of the visit",
          "The host company, meaning you, approving or sponsoring the request",
          "Insurance certificates, for some buildings and types of work",
        ],
      },
      {
        type: "p",
        text: "Collect the details from every contractor involved, including movers, the clearance crew and any IT or fit-out contractor, and submit them together. A missing name or plate number can leave a truck waiting at the barrier.",
      },
      {
        type: "callout",
        title: "Crew and vehicle details on request",
        body: "Send photos of the office and your building's access rules on WhatsApp. We reply with a fixed price and supply the crew and vehicle details your free zone or landlord needs.",
      },
      { type: "h2", text: "Lead times for passes and loading bays" },
      {
        type: "p",
        text: "Pass approvals, loading bay bookings and service lift slots all take time, and they depend on each other. Work back from the clearance date:",
      },
      {
        type: "ol",
        items: [
          "Two weeks out: ask the building and the free zone what they need, and how long approval takes",
          "Ten days out: collect crew and vehicle details from every contractor",
          "One week out: submit pass requests and book the loading bay and service lift",
          "Two or three days out: confirm the approvals have come through and share them with each contractor",
          "The day before: check vehicle sizes against any loading bay height limits",
        ],
      },
      {
        type: "p",
        text: "If your building only allows removals after hours or at weekends, check that passes are valid for those times too.",
      },
      { type: "h2", text: "Handover expectations" },
      {
        type: "p",
        text: "Leaving a free-zone office usually involves more than returning keys. Read your lease and the building's exit procedure for what's required, which often includes some of the following:",
      },
      {
        type: "ul",
        items: [
          "Removing all furniture, equipment and waste, unless the landlord agrees otherwise",
          "Restoring the unit to the condition set out in the lease, which may need a fit-out contractor",
          "A joint inspection with the landlord or building management",
          "Returning access cards, parking permits and keys",
          "Settling service charges and utility accounts before deposits are released",
        ],
      },
      {
        type: "p",
        text: "Your free zone licence may have its own exit or relocation steps too. Those are separate from the physical clearance, so check them with the authority as early as possible.",
      },
      {
        type: "p",
        text: "Treat IT equipment as its own job. Wipe or remove drives before anything leaves, keep laptops, servers and printers apart from furniture, and keep a record of what went where. A clearance crew moves hardware, but dealing with the data on it is your responsibility.",
      },
      { type: "h2", text: "Why free municipal bulky pickup may not apply" },
      {
        type: "p",
        text: "Dubai Municipality's free bulky waste service is aimed at households, and the municipality says it isn't available in free zones or real estate development zones. Business waste also has its own rules, so an office clearance in a free zone almost always needs a private collector. Our guide to the free municipal pickup explains where it does and doesn't reach.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you work weekends in a free zone tower?" },
      {
        type: "p",
        text: "Yes, where the building and the free zone allow it. Many office towers prefer removals outside working hours, but some restrict weekend access or need a separate approval. Tell us the rules when you ask for a quote, and we'll plan the visit around them.",
      },
      { type: "h3", text: "Who applies for the passes, us or the clearance company?" },
      {
        type: "p",
        text: "Usually the tenant company hosts or sponsors the request, and the contractor supplies its details. At Jebel Ali Free Zone, for example, the company being visited accepts the gate pass request. Agree early who submits what, so nothing is missed.",
      },
      { type: "h3", text: "Can the clearance happen in phases while we're still working?" },
      {
        type: "p",
        text: "Yes. Large offices are often cleared zone by zone, starting with storerooms and empty desks. Each visit needs its own pass and lift booking, so plan the dates together and ask whether the free zone will issue a pass covering several days.",
      },
    ],
    sources: [
      { label: "Jafza: How to apply for a Jafza gate pass (Tasreeh)", url: "https://www.jafza.ae/resource-centre/guides/informative/how-to-apply-for-a-jafza-gate-pass/" },
      { label: "JLT / DMCC: Retail Tenant Handbook (access, contractors and loading bays)", url: "https://jlt.ae/hubfs/JLT/Community%20Governance%20web/Retail%20Tenant%20Handbook%20R4.pdf" },
      { label: "Dubai Municipality: bulky waste disposal service (not available in free zones)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
    ],
  },
  {
    slug: "wardrobe-disposal-dubai",
    title: "Wardrobe disposal in Dubai: getting it out of an apartment",
    description:
      "Wardrobe disposal in Dubai: tell freestanding from built-in, measure the lift and corridor, take it apart safely and choose where the parts should go.",
    date: "2026-11-24",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Wardrobe disposal in Dubai usually means taking the wardrobe apart in the bedroom, carrying the panels out through the service lift, and then selling, giving away or disposing of them. A freestanding or flat-pack wardrobe can be dismantled. A built-in one is part of the room, and removing it is a different job.",
      },
      {
        type: "p",
        text: "Most wardrobes arrived as flat boxes and were assembled in place, so they were never meant to leave in one piece. This guide covers how to tell which type you have, what to measure, and how to take one down without hurting yourself or the walls.",
      },
      { type: "h2", text: "Freestanding, flat-pack or built-in: know which you have" },
      {
        type: "p",
        text: "Look at the top, the sides and the back before you do anything else.",
      },
      {
        type: "ul",
        items: [
          "Freestanding: there's a gap between it and the walls or ceiling, and it has its own back and sides. It may still be strapped to the wall to stop it tipping",
          "Flat-pack: the panels are joined with cam locks, dowels and screws, usually hidden under small plastic caps, with a thin back panel pinned on",
          "Built-in: it runs wall to wall or up to the ceiling, with filler strips or trim closing the gaps, and often no back or sides of its own",
        ],
      },
      {
        type: "p",
        text: "A wall strap doesn't make a wardrobe built-in. It's a safety fixing, and it comes off with one or two screws.",
      },
      { type: "h3", text: "Why built-in units are a fit-out job" },
      {
        type: "p",
        text: "A built-in wardrobe is fixed to the walls, floor or ceiling, and the plaster, skirting, flooring and lighting are often finished around it. Taking it out can leave damage that needs making good. That's work for a carpenter or a fit-out contractor, and your landlord or building may have to agree to it first. Once it's been taken down, a removal crew can clear the pieces.",
      },
      { type: "h2", text: "Measure before you book" },
      {
        type: "p",
        text: "Dismantling solves most problems, but not all of them. The long side panels, the doors and the mirrors stay full length, so measure those first.",
      },
      { type: "h3", text: "Lift door and cabin dimensions" },
      {
        type: "p",
        text: "Measure the height and width of the lift door opening, then the height and depth of the cabin. A panel taller than the cabin may still fit leaning corner to corner, so measure that diagonal too. Do this for the service lift, not only the passenger lift. In Dubai Marina, bulky items normally leave by a goods lift. Many buildings in International City don't have a large lift, so the stairs may be the route.",
      },
      { type: "h3", text: "Corridor turns and stairwells" },
      {
        type: "p",
        text: "Walk the whole route with a tape measure, from the bedroom door to the truck. The tightest points are usually the bedroom doorway, the turn out of the flat and the landing on the stairs. Note any low ceilings, fire doors that don't stay open, and railings that stick out.",
      },
      { type: "h2", text: "Dismantling safely" },
      {
        type: "p",
        text: "Two people is the minimum. A tall side panel or a door can fall the moment its last fixing comes out, and a half-dismantled wardrobe isn't stable.",
      },
      { type: "h3", text: "Tools and order of work" },
      {
        type: "ol",
        items: [
          "Empty it completely and take out the drawers, rails and loose shelves",
          "Lift off the doors, starting at the top hinge while someone holds the weight",
          "Remove the back panel, which is usually pinned or slotted in. The frame can lean once it's gone, so keep holding it",
          "Undo the wall strap only when someone is steadying the frame",
          "Take off the top panel, then separate the sides and the base",
          "Stack the panels flat on a blanket, longest at the bottom",
          "Bag the screws, cams and hinges, and tape the bag to a panel if anyone will reuse it",
        ],
      },
      {
        type: "p",
        text: "A screwdriver, hex keys, a rubber mallet, gloves and a step stool cover most flat-pack wardrobes. Don't kick or lever the joints apart. Particle board breaks into sharp edges, and the pieces are harder to carry.",
      },
      { type: "h3", text: "Mirrors and sliding doors" },
      {
        type: "p",
        text: "Sliding doors hang from a track and are often the heaviest parts, especially with mirrors. Look for a release clip or an adjusting screw on the bottom wheels. Lift the door up into the top track, swing the bottom out and bring it down with two people. Tape a large cross over any mirror, wrap it in a blanket and carry it upright, never flat.",
      },
      {
        type: "callout",
        title: "Rather not do it yourself?",
        body: "Send a photo of the wardrobe with the doors open, plus your floor and lift details, on WhatsApp. We reply with a fixed price, and our crew takes it apart and carries it out.",
      },
      { type: "h2", text: "Building rules for moving bulky pieces" },
      {
        type: "p",
        text: "Taking a wardrobe apart doesn't change the building's rules. A stack of two-metre panels still counts as bulky.",
      },
      {
        type: "ul",
        items: [
          "Ask whether you need a permit or a service lift booking, and how far ahead",
          "Check the hours for noisy work, since dismantling involves some knocking",
          "Ask whether the lift walls and corridor need protecting",
          "Don't store panels in the corridor, even for an hour",
        ],
      },
      {
        type: "p",
        text: "Rules vary between buildings. In JVC, mid-rise blocks rarely need elaborate permits, while Marina towers often want the goods lift booked a day or two ahead.",
      },
      { type: "h2", text: "Disposal options for the parts" },
      {
        type: "ul",
        items: [
          "Sell it complete: possible for solid wood or a good-condition branded wardrobe, if it can be rebuilt. Photograph it before you dismantle it",
          "Give it away: keep every fixing together, or nobody will be able to put it back up",
          "Dubai Municipality's free bulky waste pickup: takes household furniture where your address is eligible. It doesn't cover free zones or real estate development zones, and high-rise access is limited",
          "A removal crew: takes the parts from the bedroom, whole or already dismantled",
        ],
      },
      {
        type: "p",
        text: "Particle board swells when it gets wet and loosens each time it's rebuilt, so an older flat-pack wardrobe is usually at the end of its life once it's been down.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can a wardrobe be rebuilt after it's been taken apart?" },
      {
        type: "p",
        text: "Solid wood and well-made wardrobes usually can. Flat-pack ones often manage it once, but the holes loosen and the back panel tears. If you plan to rebuild it, number the panels with masking tape, take photos as you go and keep the fixings in labelled bags.",
      },
      { type: "h3", text: "Is a landlord's wardrobe mine to remove?" },
      {
        type: "p",
        text: "No, not without their agreement. Built-in wardrobes almost always belong to the property, and freestanding ones may be on the inventory of a furnished flat. Ask in writing before you take anything down, and keep the reply for your move-out.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (not available in development and free zones)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "garage-clearance-dubai",
    title: "Garage clearance in Dubai villas and townhouses",
    description:
      "Garage clearance in Dubai villas and townhouses: why garages fill up, the five piles to sort into, what crews can't take, and how to keep the space clear.",
    date: "2026-11-24",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "A garage clearance in a Dubai villa or townhouse goes fastest when you sort everything into five piles first: keep, give away or sell, recycle, clear and hazardous. Four of those can leave in a normal week. The fifth, which is paint, fuel, gas and chemicals, has to be dealt with separately.",
      },
      {
        type: "p",
        text: "The same method works for a storeroom, a maid's room that has turned into storage, or the space under the stairs. Here's how to do it in a morning or two, and how to stop it filling up again.",
      },
      { type: "h2", text: "Why garages fill up in Dubai" },
      {
        type: "p",
        text: "Garages here collect things for reasons that have little to do with cars. Families arrive with more than the house can hold, children outgrow bikes and play equipment, and outdoor furniture goes indoors for the summer and never comes back out. Boxes from the last move stay sealed because nobody needed what was in them.",
      },
      {
        type: "ul",
        items: [
          "In Arabian Ranches, villas with a decade or more of family life often have packed garages",
          "In Al Furjan, clearing out townhouse garage storage is a regular job",
          "In JVT, some larger villas have a converted garage or maid's room used as overflow storage",
          "In Umm Suqeim, faded outdoor lounges and outgrown trampolines end up beside the car",
        ],
      },
      {
        type: "p",
        text: "Heat adds to the problem. A closed garage gets very hot in summer, and cardboard, rubber, adhesives and batteries don't age well in it. Things put away to be used again often can't be.",
      },
      { type: "h2", text: "Sort into five piles" },
      {
        type: "p",
        text: "Start early, open the door and bring everything out onto the driveway in sections, so you're never looking at the whole garage at once. Mark five areas with tape or chalk.",
      },
      {
        type: "ol",
        items: [
          "Keep: used in the past year, or genuinely needed. It has to earn a place on a shelf",
          "Give away or sell: clean and working, such as bikes, prams, tools and garden furniture",
          "Recycle: flattened cardboard, metal and old electronics, kept apart from each other",
          "Clear: broken, worn out or incomplete, with no realistic taker",
          "Hazardous: paint, fuel, gas, chemicals and batteries, kept in the shade and away from everything else",
        ],
      },
      {
        type: "p",
        text: "Open every sealed box before it goes in a pile. Documents, photos and spare keys turn up in boxes labelled \"cables\". If you can't decide about something in a minute, put it in a sixth spot and come back at the end. That spot should be empty by the time you finish.",
      },
      {
        type: "callout",
        title: "Price the clear pile",
        body: "Once it's sorted, send one wide photo of the clear pile and a close-up of anything heavy on WhatsApp. We reply with a fixed price, and our crew carries it from the garage.",
      },
      { type: "h2", text: "Hazardous leftovers: paint, fuel and gas" },
      {
        type: "p",
        text: "Our crews can't take hazardous waste, including chemicals, paint in bulk, gas cylinders, asbestos, fuel and medical waste. Those materials don't belong in household bins or drains either, and they shouldn't be hidden inside a general load.",
      },
      {
        type: "ul",
        items: [
          "Keep liquids in their original containers, with the lids closed and the labels readable",
          "Never mix products together to save space, and don't pour anything down a drain",
          "Stand gas cylinders upright, valves closed, outside and out of the sun, and ask the supplier whether they'll take them back",
          "Keep fuel away from anything that sparks, including chargers and power tools",
          "Tape the terminals of loose batteries, and keep damaged or swollen ones away from everything else",
        ],
      },
      {
        type: "p",
        text: "For disposal, contact Dubai Municipality on 800900 and ask what applies to the items and quantities you have. Arrangements change, so it's better to ask than to rely on an old list.",
      },
      { type: "h2", text: "Bikes, toys, tools and boxes" },
      { type: "h3", text: "Bikes and scooters" },
      {
        type: "p",
        text: "Pump up the tyres before you decide. Tyres go flat in storage, and a bike that looks finished may only need air. Clean, rideable children's bikes are easy to pass on. For electric scooters and bikes, tell whoever collects them about the battery, and never hand one over if the battery is swollen or leaking.",
      },
      { type: "h3", text: "Toys and play equipment" },
      {
        type: "p",
        text: "Check for missing parts and for plastic that has gone brittle in the sun. Trampolines and climbing frames need taking apart first, and they take more time than people allow. Keep the bolts in a labelled bag if the frame is going to another family.",
      },
      { type: "h3", text: "Tools and equipment" },
      {
        type: "p",
        text: "Test power tools before giving them away. Drain petrol-powered equipment, such as a mower or a pressure washer, and put the fuel with the hazardous pile. Mention anything very heavy, such as a multi-gym or a workbench, when you ask for a price.",
      },
      { type: "h3", text: "Boxes and paperwork" },
      {
        type: "p",
        text: "Set aside anything with personal details on it, and shred it rather than adding it to the cardboard. Check the bottoms of old boxes before lifting them, because damp and pests weaken the card.",
      },
      { type: "h2", text: "Keeping it clear afterwards" },
      {
        type: "ul",
        items: [
          "Put shelving along one wall and keep the floor for the car and large items",
          "Use clear boxes with lids, labelled on the side you can see",
          "Give each family member one box for things they can't decide about",
          "Deal with the packaging from new furniture and appliances the same week",
          "Choose one date a year, such as before the summer, to check every shelf",
        ],
      },
      {
        type: "p",
        text: "If you're in a gated community, check its rules before you put anything on the driveway for more than a day. Piles left outside overnight can bring a complaint, and cuttings or boxes can blow into the road.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you take old paint tins?" },
      {
        type: "p",
        text: "Not paint in bulk, and paint can't go in a mixed load with everything else. If you've only a tin or two, show them in your photo and tell us what's in them, so we can say before the day whether they have to stay behind.",
      },
      { type: "h3", text: "Can you clear a garage while the car is still in it?" },
      {
        type: "p",
        text: "It's better to move the car out first. The crew needs room to turn long items, and nobody wants a wardrobe panel carried past a car door. If the car doesn't run, tell us when you send photos so we can plan the route around it.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (800900 contact line)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
    ],
  },
  {
    slug: "movers-vs-junk-removal-dubai",
    title: "Movers vs junk removal in Dubai: which do you need?",
    description:
      "Movers vs junk removal in Dubai: what each crew does, how to book both on the same day, and why paying to move items you will bin makes no sense.",
    date: "2026-11-25",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "When you're deciding between movers vs junk removal in Dubai, the difference comes down to where the items are going. Movers pack, protect and transport what you're keeping to your new home; a junk removal crew takes away everything you're leaving behind so the old place is empty for handover.",
      },
      {
        type: "p",
        text: "We're a junk removal crew, not a moving company, so we don't move belongings from one address to another. Many moves need both teams, and knowing where one job stops and the other starts saves you from paying twice.",
      },
      {
        type: "callout",
        title: "Need the leftover items cleared?",
        body: "Send a wide photo of what's staying behind on WhatsApp. We'll reply with a fixed price before anything moves, with no call-out fee and payment after the job.",
      },
      { type: "h2", text: "What movers do and don't take" },
      {
        type: "p",
        text: "A moving company is set up to protect furniture, pack boxes into a closed truck and rebuild beds and tables at your next address. Their crew works on the assumption that everything they touch needs to arrive undamaged.",
      },
      {
        type: "ul",
        items: [
          "Pack, wrap and load furniture, boxes and appliances going to your new flat or villa",
          "Dismantle beds and dining tables and reassemble them at the other end",
          "Charge based on the volume they're transporting and the crew hours involved",
          "Won't usually dispose of broken furniture, loose bags of clutter or renovation offcuts",
          "Won't clear out a balcony, storeroom or bin-room pile you want thrown away",
        ],
      },
      {
        type: "p",
        text: "Even when a moving company agrees to take a few unwanted pieces to the tip, it's rarely their main job and often ends up priced as an extra stop.",
      },
      { type: "h2", text: "What a junk removal crew does" },
      {
        type: "p",
        text: "A junk removal crew works in the opposite direction. Nothing needs wrapping for a new living room, and our focus is clearing the space cleanly so you pass the landlord's inspection.",
      },
      {
        type: "ul",
        items: [
          "Carries out old sofas, mattresses, broken wardrobes, boxes and mixed household junk from any floor",
          "Takes apart freestanding flat-pack furniture that won't fit through doorways or lifts",
          "Sorts usable items for reuse and recycling where possible, and disposes of the rest responsibly",
          "Sweeps the cleared rooms once the truck is loaded",
          "Doesn't transport items to your new home, and doesn't disconnect plumbed or gas appliances",
        ],
      },
      {
        type: "p",
        text: "Because we don't pack fragile belongings or reassemble anything, the crew can clear a room quickly once you've pointed out what's going.",
      },
      { type: "h2", text: "Using both on the same day" },
      {
        type: "p",
        text: "If you're moving out of a tower in Business Bay, JVC or Dubai Creek Harbour, the simplest approach is to clear what you don't want first, or book both crews around the same move-out window.",
      },
      { type: "h3", text: "One lift booking, two crews" },
      {
        type: "p",
        text: "Most towers and master communities require a move-out permit and a service lift reservation before bulky items can leave the building. Trying to squeeze two uncoordinated trucks into one loading bay causes delays and can cost you your lift slot.",
      },
      {
        type: "ol",
        items: [
          "Walk through the flat three to five days before moving day and mark what's staying behind",
          "Book the junk removal slot for the morning before the movers, or the afternoon once the movers finish",
          "If both crews must share the same day, tell building security both vehicle details on your move-out permit",
          "Keep everything you're keeping in one room or clearly labelled so neither crew loads the wrong piece",
          "Check the balcony, maid's room and storage cage before the removal crew locks the door",
        ],
      },
      {
        type: "p",
        text: "Clearing the unwanted items a day ahead is usually calmer. The movers have space to work, and nothing gets packed onto the moving van by mistake.",
      },
      { type: "h2", text: "Paying to move items you won't keep" },
      {
        type: "p",
        text: "It's common to pack half a storeroom or a worn-out guest bed because there wasn't time to sort it before moving day. The problem is that you pay twice: once to have movers wrap, carry and haul it across Dubai, and a second time to get rid of it when it still doesn't fit the new flat.",
      },
      {
        type: "p",
        text: "Before the movers arrive, walk through the heavy pieces: the sagging sofa, the spare mattress, the flat-pack wardrobe that won't survive another rebuild, and the boxes that stayed sealed since your last move. Leaving them out of the moving quote keeps the move smaller and faster.",
      },
      {
        type: "p",
        text: "Our pricing page explains how truck space, weight and building access set a removal quote, and why one photo on WhatsApp is enough to agree a fixed price before either crew turns up.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can junk removal take items to my new home?" },
      {
        type: "p",
        text: "No. We're a junk removal and clearance service, not a moving company. We collect items you no longer want for reuse, recycling or disposal, and we don't transport belongings between addresses.",
      },
      { type: "h3", text: "Should junk removal come before or after the movers?" },
      {
        type: "p",
        text: "Before, if you can. Clearing the unwanted furniture first gives the movers room to pack and ensures you aren't paying them to work around things you're throwing away. If that isn't possible, book us for the afternoon once the movers have cleared out.",
      },
      { type: "h3", text: "What if movers leave behind boxes or broken furniture?" },
      {
        type: "p",
        text: "Send us a photo on WhatsApp once the movers are done. We're open Saturday to Thursday 7am–10pm and Friday 9am–10pm, and we can often fit in a same-day pickup when slots are available, though same-day isn't guaranteed.",
      },
    ],
  },
  {
    slug: "old-kitchen-removal-dubai",
    title: "Kitchen removal in Dubai: who strips it out, who takes it",
    description:
      "Kitchen removal in Dubai: why a contractor must strip cabinets and disconnect plumbing, gas and electrics first, and how a crew clears the debris.",
    date: "2026-11-25",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Kitchen removal in Dubai is a two-stage job: your renovation contractor strips the old cabinets, worktops and appliances off the walls and disconnects the services, and a junk removal crew collects the dismantled debris afterwards. We don't carry out fit-out stripping or disconnect plumbing, gas or electrics.",
      },
      {
        type: "p",
        text: "That boundary matters in Dubai villas and apartments, because a kitchen is tied into water, drainage, gas lines and hardwired sockets. Knowing who does what stops your new kitchen fitting from stalling with the old one still sitting in the garage.",
      },
      {
        type: "callout",
        title: "Got a stripped kitchen waiting to go?",
        body: "Send a photo of the stacked cabinets, worktops and bagged debris on WhatsApp. We'll agree a fixed price before anything moves, with payment after the job.",
      },
      { type: "h2", text: "Strip-out is a contractor job: plumbing, gas and electrics" },
      {
        type: "p",
        text: "Removing a fitted kitchen isn't like moving a freestanding table. Wall units are anchored into blockwork or gypsum, base units sit around water supply valves and floor drains, and hobs or ovens are connected to gas or high-load electrical spurs.",
      },
      {
        type: "ul",
        items: [
          "Shutting off and capping water supply lines and sink waste pipes",
          "Disconnecting gas hobs or ovens safely",
          "Isolating hardwired cookers, extractor hoods and under-cabinet lighting",
          "Unbolting wall cabinets, tall pantry units and island frames",
          "Removing fixed tiles, backsplash and adhesive without damaging hidden pipes",
        ],
      },
      {
        type: "p",
        text: "Your kitchen supplier or fit-out contractor should handle all of that as part of the strip-out. Once everything is detached, isolated and stacked, our crew can clear the lot in one visit.",
      },
      { type: "h2", text: "After strip-out: cabinets, worktops and sinks" },
      {
        type: "p",
        text: "Once the contractor has finished stripping the room, the debris usually divides into bulky carcass panels, heavy worktop slabs and bagged offcuts. Asking the contractor to stack it cleanly saves time on collection day.",
      },
      {
        type: "ul",
        items: [
          "Cabinet doors, drawers and carcass boards, ideally with protruding screws or nails knocked flat",
          "Laminate, quartz, granite or marble worktop sections",
          "Old stainless steel or ceramic sinks and taps once disconnected",
          "Bagged plaster, tile and grout rubble in heavy-duty sacks that won't split when lifted",
        ],
      },
      {
        type: "p",
        text: "Tell us in advance if there are long stone or marble worktop slabs, because they're much heavier than wood and need extra hands to carry safely.",
      },
      { type: "h2", text: "Appliances from the old kitchen" },
      {
        type: "p",
        text: "A kitchen remodel often means replacing the fridge, dishwasher, washing machine or cooker at the same time. We can take those in the same load, provided they're ready to move.",
      },
      {
        type: "ol",
        items: [
          "Have your contractor or technician disconnect plumbed dishwashers, washing machines and gas cookers first",
          "Switch off, empty and defrost fridges and freezers 24 hours before collection so they don't leak in corridors or lifts",
          "Keep integrated appliance doors or panels with the unit so nothing is left behind",
        ],
      },
      {
        type: "p",
        text: "If an appliance is still working and in clean condition, let us know when you send your photo so we can keep it separate for reuse where possible.",
      },
      { type: "h2", text: "Staging debris in garages and parking bays" },
      {
        type: "p",
        text: "In villa areas such as Al Barsha, Mirdif and JVT, contractors often stack the old kitchen in the garage or driveway while the new units are installed. In apartment buildings, space is tighter and building rules are stricter.",
      },
      { type: "h3", text: "Building rules and bin rooms" },
      {
        type: "p",
        text: "Old kitchen cabinets, worktops and bagged tiles count as renovation waste under Dubai waste rules and can't be placed in household community bins, building corridors or on open land. Most apartment towers also require a work permit or gate pass and a service lift booking before any renovation debris is brought down.",
      },
      {
        type: "p",
        text: "Keep stacked panels inside your garage, utility area or designated loading zone until collection, and ask your building management whether a permit is needed for the removal truck.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you remove a kitchen from the wall?" },
      {
        type: "p",
        text: "No. Fixed fit-out stripping, including unbolting wall cabinets and disconnecting plumbing, gas or electrics, is a contractor job. Book us once the kitchen has been stripped out and disconnected.",
      },
      { type: "h3", text: "Can old kitchen cabinets go in the community bin?" },
      {
        type: "p",
        text: "No. Kitchen cabinets, worktops and tiles are renovation debris and aren't accepted in household bins. Under Dubai's waste management rules, renovation waste must go to an approved disposal site through an authorised collection.",
      },
      { type: "h3", text: "Will you take a stone or marble worktop?" },
      {
        type: "p",
        text: "Yes, once it's detached from the base units and sink. Show the worktop in your WhatsApp photo and mention the floor and lift access so we send enough crew to carry it safely.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "wipe-laptop-before-recycling-dubai",
    title: "Laptop recycling in Dubai: how to wipe it first",
    description:
      "Laptop recycling in Dubai starts with wiping your drive. Follow the Mac and Windows reset steps, sign out of accounts, and pick the right disposal route.",
    date: "2026-11-26",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Before any laptop recycling in Dubai, back up what you want to keep, sign out of cloud and device-lock accounts, and run a full factory reset—or physically remove the drive if the machine won't turn on. Deleting files or emptying the bin leaves data recoverable on the disk.",
      },
      {
        type: "p",
        text: "We collect old electronics through our [e-waste collection service](/services/e-waste-removal), but we don't wipe drives or issue data destruction certificates. Handling the data yourself first keeps your banking, Emirates ID scans, saved passwords and photos off someone else's workbench.",
      },
      {
        type: "callout",
        title: "Need old laptops and cables collected?",
        body: "Once your drives are wiped or removed, send a photo of the devices on WhatsApp. We'll agree a fixed price before anything moves, with payment after the job.",
      },
      { type: "h2", text: "Back up and sign out before you reset" },
      {
        type: "p",
        text: "A factory reset can't be undone, and skipping account sign-outs can leave the laptop locked to your Apple Account or Microsoft profile even after the drive is cleared. Spend ten minutes checking these off first:",
      },
      {
        type: "ul",
        items: [
          "Copy documents, photos and browser bookmarks to an external drive or cloud storage",
          "Export or unlink two-factor authenticator apps and password managers",
          "Sign out of cloud drives, email clients and licensed software you plan to install on a new computer",
          "Unplug USB receivers, SD cards and external drives left in the ports",
        ],
      },
      { type: "h2", text: "How to wipe a MacBook" },
      {
        type: "p",
        text: "Apple's steps depend on how old the Mac is. Newer models include a built-in tool that wipes your data and signs you out of iCloud in one pass.",
      },
      { type: "h3", text: "Macs with Apple silicon or an Apple T2 chip" },
      {
        type: "p",
        text: "On macOS Ventura or later, open the Apple menu, go to System Settings, select General, choose Transfer or Reset, and click Erase All Content and Settings. On macOS Monterey, open System Preferences and choose Erase All Content and Settings from the menu bar.",
      },
      {
        type: "p",
        text: "Follow the prompts to enter your administrator password and sign out of your Apple Account. That turns off Find My and removes Activation Lock automatically. When the Mac restarts to the welcome screen, hold the power button to shut it down.",
      },
      { type: "h3", text: "Older Intel Macs without a T2 chip" },
      {
        type: "ol",
        items: [
          "Sign out of iCloud, iMessage and iTunes or Apple Music account authorisations manually",
          "Shut down the Mac, then turn it on while holding Command and R to open macOS Recovery",
          "Open Disk Utility, select the internal drive (usually Macintosh HD) and erase it",
          "Quit Disk Utility and reinstall macOS if you plan to donate or sell the laptop",
        ],
      },
      { type: "h2", text: "How to wipe a Windows laptop" },
      {
        type: "p",
        text: "Windows 10 and Windows 11 both include Reset this PC. If your drive is encrypted with BitLocker, make sure your recovery key is backed up to your Microsoft account before you start.",
      },
      {
        type: "ol",
        items: [
          "Open Start, go to Settings, then System and Recovery (or Update and Security, then Recovery on older Windows 10 builds)",
          "Next to Reset this PC, select Get started (or Reset PC)",
          "Choose Remove everything rather than Keep my files",
          "Open the additional settings screen and turn on Clean data so Windows overwrites the drive rather than just deleting file pointers",
          "Confirm the reset and leave the laptop plugged into power until it finishes",
        ],
      },
      {
        type: "p",
        text: "Turning on Clean data makes the reset take longer, but it makes deleted files much harder to recover. Microsoft notes that this consumer reset doesn't meet strict government or industry data sanitisation standards, so if the laptop held sensitive business or client records, use a certified data destruction specialist or remove the drive.",
      },
      { type: "h2", text: "What if the laptop won't turn on?" },
      {
        type: "p",
        text: "A dead screen, broken charger or swollen battery stops you running a software reset. In that case, the storage drive itself is what holds your data.",
      },
      {
        type: "ul",
        items: [
          "On older laptops with an access panel underneath, unscrew the cover and slide out the 2.5-inch HDD, SATA SSD or M.2 NVMe drive",
          "Put the removed drive in an inexpensive USB enclosure and wipe it from another computer, or keep it locked away",
          "If the storage is soldered to the motherboard—common on modern ultrabooks and recent MacBooks—and the machine won't boot, take it to a repair shop or data destruction specialist rather than handing it over intact",
          "Never puncture or bend a swollen lithium battery while opening the case; leave the case closed and tell your collector",
        ],
      },
      { type: "h2", text: "Where wiped laptops go in Dubai" },
      {
        type: "p",
        text: "Once the data is gone, how you dispose of the laptop depends on whether it still works and how many items you have. Our [Dubai e-waste disposal guide](/blog/e-waste-disposal-dubai) covers the broader options for household electronics.",
      },
      {
        type: "ul",
        items: [
          "Resell or pass on: a working, wiped laptop that's only a few years old still has value locally, especially with its charger",
          "Drop-off recycling points: single dead laptops and tangled chargers can go to small e-waste collection points or Dubai Municipality Smart Sustainability Oasis stations",
          "Private collection: when you're clearing a home office, moving out, or have several old laptops, monitors, printers and cables together, book our crew to collect the lot in one visit",
        ],
      },
      {
        type: "p",
        text: "We keep laptops and other electronics separate from general household junk so they can be directed towards recycling rather than mixed waste. You can check how volume and access affect a collection on our [junk removal prices](/pricing) page.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you wipe my laptop or remove the hard drive for me?" },
      {
        type: "p",
        text: "No. We collect hardware once your data has been wiped or the drive has been removed, and we don't offer data wiping or destruction certificates.",
      },
      { type: "h3", text: "Do I need to include the charger and cables?" },
      {
        type: "p",
        text: "If you still have the power brick and cables, bundle them with the laptop. Working chargers help if the machine can be reused, and damaged cables can be recycled with the rest of your e-waste.",
      },
      { type: "h3", text: "What if the laptop battery is swollen?" },
      {
        type: "p",
        text: "Don't try to force the battery out, don't plug it in to wipe it, and don't put it in a household bin. Keep the laptop away from flammable items and mention the swollen battery when you message us on WhatsApp.",
      },
    ],
    sources: [
      { label: "Apple Support: Erase your Mac and reset it to factory settings", url: "https://support.apple.com/en-us/102664" },
      { label: "Apple Support: What to do before you sell, give away, trade in, or recycle your Mac", url: "https://support.apple.com/en-us/102773" },
      { label: "Microsoft Support: Reset your PC in Windows", url: "https://support.microsoft.com/en-us/windows/reset-your-pc-0ef73740-b927-549b-b7c9-e6f2b48d275e" },
    ],
  },
  {
    slug: "dubai-recycling-centres-guide",
    title: "Recycling centres in Dubai: what each one accepts",
    description:
      "Where to find a recycling centre in Dubai, what Dubai Municipality Smart Sustainability Oasis stations accept, and when to book a pickup instead.",
    date: "2026-11-26",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "If you're looking for a recycling centre in Dubai for sorted household items, Dubai Municipality's Smart Sustainability Oasis stations are the main public drop-off network. They run 24 hours a day and take up to 18 types of clean, sorted recyclables, though they don't accept bulky furniture, large appliances or renovation rubble.",
      },
      {
        type: "p",
        text: "Knowing what fits in a public drop-off compartment—and what needs a specialist facility or a collection truck—saves you driving across town with a boot full of items that won't fit through the chute.",
      },
      {
        type: "callout",
        title: "Too bulky for a drop-off station?",
        body: "If you have large TVs, broken office kit, old furniture or a full room to clear, send a photo on WhatsApp for a fixed-price pickup.",
      },
      { type: "h2", text: "Dubai Municipality Smart Sustainability Oasis stations" },
      {
        type: "p",
        text: "Dubai Municipality operates solar-powered Smart Sustainability Oasis hubs across residential neighbourhoods, parks and municipal centres. Each station has separate slots for sorted household streams rather than one mixed bin.",
      },
      { type: "h3", text: "What they accept" },
      {
        type: "ul",
        items: [
          "Paper and flattened cardboard boxes",
          "Clean plastic bottles and household plastic containers",
          "Glass bottles and jars, and metal or aluminium cans",
          "Used clothes, textiles, fabric scraps, leather and rubber",
          "Small wooden items",
          "Small electronics (phones, cables, chargers) and household batteries",
        ],
      },
      { type: "h3", text: "Where to find them" },
      {
        type: "p",
        text: "Stations are spread across parks and community hubs including Al Barsha 2 Pond Park, Al Karama Park, Al Manara Centre in Al Safa, Al Twar Centre, Al Satwa Park, Umm Suqaim Park, Mirdif Park, Al Rashidiya Park, Al Nahda 2 Pond Park, Nadd Al Hamar Park, Muhaisnah 1 Park, The Quranic Park in Al Khawaneej and Hatta Centre.",
      },
      {
        type: "p",
        text: "Because stations can occasionally be full or under maintenance, check Dubai Municipality's channels or Makani location details before making a special trip with a large boot load.",
      },
      { type: "h2", text: "Specialist e-waste and community drop-offs" },
      {
        type: "p",
        text: "Public park stations are built for everyday household sorting and small gadgets, not heavy electronics or commercial volumes. For dedicated e-waste streams, Dubai has larger specialist options.",
      },
      {
        type: "ul",
        items: [
          "Enviroserve's The Recycling Hub in Dubai Industrial City handles e-waste and specialised equipment at scale; check its current public drop-off or collection terms before visiting",
          "Retailer and mall collection points sometimes take small electronics, dead cables and household batteries—our [e-waste disposal guide](/blog/e-waste-disposal-dubai) explains how to prepare devices first",
          "Community recycling bins inside gated estates and apartment towers usually cover paper, plastic and cans only, not electronics or textiles",
        ],
      },
      { type: "h2", text: "What recycling centres in Dubai won't take" },
      {
        type: "p",
        text: "Most wasted trips happen when people assume a recycling hub works like a tip. Public drop-off centres have tight slot sizes and strict rules on what can go in:",
      },
      {
        type: "ul",
        items: [
          "Bulky furniture such as sofas, wardrobes, dining tables and mattresses",
          "Large white goods including fridges, freezers, washing machines and cookers",
          "Big-screen TVs, heavy printers and server racks that don't fit small e-waste chutes",
          "Construction and renovation debris such as tiles, rubble, gypsum board and kitchen cabinets",
          "Garden green waste in bulk, soil, and liquid paint, solvents or gas cylinders",
        ],
      },
      {
        type: "p",
        text: "Leaving oversized items beside a recycling kiosk counts as illegal dumping and risks a fine, so bring anything that doesn't fit straight back home.",
      },
      { type: "h2", text: "Drop-off vs municipal pickup vs private collection" },
      {
        type: "p",
        text: "Pick the route that matches the size and urgency of what you're clearing:",
      },
      {
        type: "ol",
        items: [
          "Use a Smart Sustainability Oasis when you have a couple of bags of sorted paper, plastics, clothes, small cables or batteries and a car to drop them off",
          "Use Dubai Municipality's free bulky waste service (800900) if you live in an eligible villa, aren't in a hurry, and can place a few bulky items outside",
          "Book a private crew like our [e-waste collection](/services/e-waste-removal) or general clearance team when you're in a tower, a free zone, need items carried from inside, or have a mixed load of electronics, furniture and boxes",
        ],
      },
      {
        type: "p",
        text: "If you're comparing what a pickup costs against driving multiple loads yourself, our [junk removal prices](/pricing) page explains how load size and building access set a fixed quote from one WhatsApp photo.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Are Smart Sustainability Oasis stations open at night?" },
      {
        type: "p",
        text: "Yes. Dubai Municipality's Smart Sustainability Oasis stations are solar-powered and designed for 24-hour public access, though individual park gates or parking areas may have their own access hours.",
      },
      { type: "h3", text: "Can I drop off an old microwave or large TV at a park recycling station?" },
      {
        type: "p",
        text: "No, large TVs and bulky appliances won't fit in the small e-waste compartments. Check specialist e-waste facilities or book a collection crew to pick them up from your home.",
      },
      { type: "h3", text: "Do I need to sort items before arriving?" },
      {
        type: "p",
        text: "Yes. Each station has separate compartments for different material streams, and items should be clean, dry and flattened where possible—especially cardboard boxes and plastic bottles.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Smart Sustainability Oasis and waste services", url: "https://www.dm.gov.ae/" },
      { label: "Dubai Industrial City: Enviroserve's recycling plant", url: "https://dubaiindustrialcity.ae/media/press-release/enviroserve-launches-world-largest-integrated-e-waste-and-specialised-recycling-plant" },
      { label: "Dubai Municipality: bulky waste disposal service (800900)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
    ],
  },
  {
    slug: "security-deposit-dubai-move-out-items",
    title: "Dubai move-out security deposit: items left behind",
    description:
      "Why items left behind cost tenants part of their security deposit when they move out in Dubai, and how to clear, check and photograph the flat first.",
    date: "2026-11-27",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "Your security deposit should come back in full when you move out in Dubai, less any genuine damage or unpaid dues. Anything you leave behind gives the landlord a reason to deduct the cost of removing it, so the simplest protection is an empty flat, checked against the inventory and photographed on handover day.",
      },
      {
        type: "p",
        text: "This guide covers the leftovers that cause deductions, how to tell your things from the landlord's, the spaces tenants forget, and what to do if you disagree with a deduction. It's general information, not legal advice.",
      },
      {
        type: "callout",
        title: "Leftovers you don't want to move?",
        body: "Send one photo of what's staying behind on WhatsApp. We reply with a fixed price and clear it within your building's lift slot, before the inspection.",
      },
      { type: "h2", text: "Why left-behind items lead to deductions" },
      {
        type: "p",
        text: "Dubai's tenancy law lets a landlord take a security deposit to cover maintenance of the property, and requires the landlord to refund it, or whatever remains of it, when the lease ends. That's Article 20 of Law No. 26 of 2007. Article 21 asks the tenant to hand the property back in the condition it was received, apart from ordinary wear and tear.",
      },
      {
        type: "p",
        text: "A flat with someone else's furniture still in it isn't in the condition it was let in. Clearing it costs the landlord or the agent time and money, and that cost is easy to take from a deposit they already hold.",
      },
      { type: "p", text: "The items that cause most trouble are rarely the big ones:" },
      {
        type: "ul",
        items: [
          "A mattress or bed frame left \"for the next tenant\"",
          "Bags of rubbish and packing waste in the kitchen or the bin room",
          "A fridge, washing machine or TV you bought yourself and didn't want to move",
          "Shelving, curtain rails or wall hooks you put up during the tenancy",
          "Plants, pots and furniture on the balcony",
        ],
      },
      {
        type: "p",
        text: "Leaving something because the next person might want it rarely works out. Unless the landlord agrees in writing, treat everything you brought in as yours to remove.",
      },
      { type: "h2", text: "Check the inventory: what's yours vs the landlord's" },
      {
        type: "p",
        text: "In a furnished flat, the inventory you signed at move-in decides what stays. Get it out before you start clearing, not on the last day.",
      },
      {
        type: "ol",
        items: [
          "Walk each room with the inventory and tick off every listed item",
          "Mark anything you added during the tenancy, such as a second wardrobe, a desk or an extra fridge",
          "Put back any landlord items you moved, for example into a storage cage, where the inventory lists them",
          "Note anything listed that's broken or missing, and decide whether to repair or replace it before handover",
        ],
      },
      {
        type: "p",
        text: "Fridges, washing machines, wardrobes and bed frames are the items most often mixed up. If you replaced a landlord's broken appliance with your own, keep the message or receipt that shows which is which.",
      },
      {
        type: "p",
        text: "In an unfurnished flat the rule is simpler. The property should be empty apart from the fittings that were there when you arrived. Built-in wardrobes and kitchen units stay, and freestanding furniture goes.",
      },
      {
        type: "callout",
        title: "Don't throw away the landlord's items",
        body: "If a listed item is worn out, ask the landlord or agent in writing before getting rid of it. Removing something on the inventory without agreement can cost more than leaving it.",
      },
      {
        type: "p",
        text: "For the wider plan, from selling furniture to booking the lift, see our [move-out checklist](/blog/dubai-move-out-junk-checklist).",
      },
      { type: "h2", text: "Clearing storage cages, balconies and parking bays" },
      {
        type: "p",
        text: "A move-out inspection doesn't stop at the front door. Agents check the spaces tenants use least, and that's where items get left.",
      },
      { type: "h3", text: "Storage cages and storerooms" },
      {
        type: "p",
        text: "Some towers, including many in [Dubai Marina](/areas/dubai-marina) and JLT, come with a basement storage cage or storeroom. Old suitcases, paint tins and broken chairs collect there for years. Ask building management where yours is and whether reception holds the key.",
      },
      { type: "h3", text: "Balconies" },
      {
        type: "p",
        text: "Clear plants, pots, drying racks and outdoor furniture, then sweep the floor. Some buildings restrict what can be kept on balconies, so a cluttered one can also draw a note from building management.",
      },
      { type: "h3", text: "Parking bays" },
      {
        type: "p",
        text: "Bicycles, tyres and boxes left in an allocated bay are easy to forget once the car has gone. Check the bay on your last day.",
      },
      {
        type: "p",
        text: "Our [move-out clearance](/services/move-out-clearance) crew clears balconies, storage cages and parking spaces in the same visit as the flat. If your building needs a move-out permit before anything bulky leaves, sort that first. Our [move-out permit guide](/blog/move-out-permit-dubai) explains how the NOC and gate pass work.",
      },
      { type: "h2", text: "Photo evidence at handover" },
      {
        type: "p",
        text: "Photos are your record that the flat was empty and clean when you returned the keys. Take them after the last item has gone and before you hand over.",
      },
      {
        type: "ul",
        items: [
          "Take a wide shot of every room from the doorway, then each corner",
          "Open the wardrobes, kitchen cupboards and fridge, and photograph inside",
          "Photograph the balcony, storage cage and parking bay",
          "Capture the meter readings and any marks you reported at move-in",
          "Keep the files with their original date and time, and don't edit them",
        ],
      },
      {
        type: "p",
        text: "Compare them with any photos or condition report from the start of the tenancy. Wear from normal use isn't damage under Article 21, and before-and-after photos are the clearest way to show the difference.",
      },
      {
        type: "p",
        text: "If a clearance crew empties the flat, ask for completion photos. We send them once a clearance is finished, which helps when you've already left and someone else is handing over the keys.",
      },
      {
        type: "p",
        text: "Finally, get the handover in writing: a signed inspection report, an email from the agent, or a message confirming they received the keys and access cards.",
      },
      { type: "h2", text: "If there is a dispute" },
      {
        type: "p",
        text: "If the landlord deducts for items or damage you disagree with, start in writing. Ask for an itemised list of deductions and the evidence behind each one, then reply with your photos and the signed inventory.",
      },
      {
        type: "p",
        text: "If that doesn't settle it, rental disputes in Dubai go to the Rental Disputes Center at the Dubai Land Department. Law No. 26 of 2007 sends disputes about the property's condition at handover to a tribunal, and Decree No. 26 of 2013 set up the centre to take over that role. A claim needs a tenancy contract registered with Ejari, so keep a copy of yours.",
      },
      {
        type: "p",
        text: "Check the Dubai Land Department's current guidance on fees and how to file before you start. We can clear the property, but we can't advise on a dispute.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can the landlord charge for removing my junk?" },
      {
        type: "p",
        text: "If you leave items that aren't on the inventory, the landlord has a reason to claim the cost of clearing them from the deposit. Avoid it by clearing everything before the inspection and keeping dated photos of the empty flat.",
      },
      { type: "h3", text: "Can I leave furniture for the next tenant?" },
      {
        type: "p",
        text: "Only if the landlord agrees in writing, ideally by adding it to the inventory. Without that, it counts as something you left behind.",
      },
      { type: "h3", text: "What if I've already left Dubai?" },
      {
        type: "p",
        text: "Someone you trust, or your agent, can let a crew in. Send photos of what's left, agree the price and how you'll pay, and we send completion photos once the flat is empty.",
      },
    ],
    sources: [
      {
        label: "Dubai Legislation Portal: Law No. 26 of 2007 regulating the relationship between landlords and tenants (Articles 4, 20 and 21)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
      {
        label: "Dubai Legislation Portal: Decree No. 26 of 2013 concerning the Rental Disputes Center",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2013/Decree%2026%20of%202013.html",
      },
    ],
  },
  {
    slug: "palm-frond-disposal-dubai",
    title: "Palm fronds in Dubai: how to bundle and dispose of them",
    description:
      "Palm fronds in Dubai are too long and spiky for most bins. How to handle date palm spines safely, bundle fronds for collection and plan a pickup.",
    date: "2026-11-27",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "garden-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Palm fronds in Dubai rarely fit a household bin: a mature date palm frond is often several metres long, and the spines near its base tear through bags and thin gloves. Cut them into short lengths, bundle them with the spines facing inwards, then use your community's garden waste arrangement or book a collection.",
      },
      {
        type: "p",
        text: "This guide is for villa owners with mature palms, in areas such as [Jumeirah](/areas/jumeirah), Umm Suqeim, Al Safa and Mirdif. For grass, hedge cuttings and general green waste, see our [garden waste collection guide](/blog/garden-waste-collection-dubai).",
      },
      {
        type: "callout",
        title: "Pile too big to bundle?",
        body: "Send one wide photo of the fronds on WhatsApp with your community name. We reply with a fixed price, then bag and load everything when we arrive.",
      },
      { type: "h2", text: "Why fronds don't fit the bin" },
      {
        type: "p",
        text: "Most garden waste breaks down into something that fits a bag. Palm fronds don't. Each one is a long, stiff midrib lined with leaflets, and on date palms the lower part carries hard spines.",
      },
      {
        type: "ul",
        items: [
          "Length: an uncut frond won't fit in a wheelie bin or a standard bag",
          "Spines: they puncture bin bags and can injure whoever lifts them",
          "Volume: trimming a few palms can fill more space than months of grass cuttings",
          "Weight: freshly cut fronds are much heavier than dry ones, so bundles get heavy quickly",
        ],
      },
      {
        type: "p",
        text: "That's why many villa communities treat a large pile of fronds as the resident's job to remove. Emaar's community rules for Arabian Ranches, for example, ask residents to pack garden waste in designated bags and to arrange large items separately, at their own cost. Check your own community's rules before the trim.",
      },
      {
        type: "p",
        text: "Don't leave fronds on the verge or beside a community bin. A loose pile can blow into the road, and leaving waste in shared areas breaks most community rules.",
      },
      { type: "h2", text: "Safe handling: spines and gloves" },
      {
        type: "p",
        text: "Date palm spines are sharp and stiff enough to go through thin gloves and trainers. Handle them the way you would handle broken glass.",
      },
      {
        type: "ul",
        items: [
          "Wear thick, thorn-resistant gloves, long sleeves and closed shoes",
          "Wear safety glasses when cutting, because leaflets and spines can flick back",
          "Lift fronds by the leafy end, away from the spiny base",
          "Keep children and pets away from the pile until it's bundled",
          "Never leave fronds where people walk barefoot, such as beside a pool",
        ],
      },
      {
        type: "p",
        text: "If a spine breaks off in the skin, or a puncture becomes red or swollen, get medical advice rather than waiting for it to settle.",
      },
      { type: "h2", text: "Bundling for collection" },
      {
        type: "p",
        text: "Bundled fronds are quicker to load and less likely to be left behind, whoever collects them. This matters most when the bins or your community's contractor are doing the collecting.",
      },
      {
        type: "ol",
        items: [
          "Cut each frond into lengths of about one metre with loppers or a pruning saw",
          "Cut off the spiny base section separately, and keep those pieces together",
          "Stack the lengths in one direction, with the spines pointing inwards",
          "Tie each bundle at both ends with strong twine or cable ties, at a weight one person can carry",
          "Put the spiny base sections in heavy-duty bags, doubled if needed",
          "Keep the bundles inside your plot, near vehicle access, until collection day",
        ],
      },
      {
        type: "p",
        text: "If a crew is collecting, one neat pile near the gate is enough. Our [garden waste removal](/services/garden-waste-removal) crew bags and loads fronds as part of the job, along with any branches, dead plants or old planters from the same tidy-up.",
      },
      { type: "h2", text: "Trimming season and booking ahead" },
      {
        type: "p",
        text: "Palms aren't trimmed every week, so the waste tends to arrive all at once, often after a gardener or tree specialist has done several trees in a day. Plan the collection when you book the trim, not after the pile appears.",
      },
      {
        type: "ul",
        items: [
          "Ask whoever trims the palms whether taking the fronds away is in their price",
          "Agree a collection for the afternoon of the trim or the next morning, so the spiny pile isn't left in the garden",
          "Tell us how many palms are being trimmed and send a photo of one, if you want a price in advance",
          "Avoid trimming just before a party, a viewing or a handover unless the collection is already booked",
        ],
      },
      {
        type: "p",
        text: "Healthy green fronds feed the palm, and removing too many can weaken it. Leave the decision about how much to cut to the person trimming the tree.",
      },
      {
        type: "p",
        text: "Same-day collection is sometimes possible when a slot is free, but it isn't guaranteed. Book ahead if the date matters.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you trim palms?" },
      {
        type: "p",
        text: "No. Trimming and felling palms is a job for a tree specialist with the right equipment, especially for tall palms that need work at height. We clear the fronds once they're on the ground, and can come straight after the trimming.",
      },
      { type: "h3", text: "Can palm fronds go in with green waste?" },
      {
        type: "p",
        text: "In some communities, short, bagged lengths of frond go out with the household garden waste. Others ask residents to remove larger amounts separately. Ask your community management office how many bags count as too many.",
      },
      { type: "h3", text: "How is palm frond removal priced?" },
      {
        type: "p",
        text: "By the size of the pile and how far it is from the truck. Send a photo for a fixed price. Our [junk removal prices](/pricing) page explains what goes into a quote.",
      },
    ],
    sources: [
      {
        label: "Emaar Community Management: Master Community Rules, Villas, Arabian Ranches I (section 9, waste and trash management)",
        url: "https://www.ecm.ae/wp-content/uploads/2025/12/Emaar-Master-Community-Rules-Villas-Arabian-Ranches-I-1.pdf",
      },
      {
        label: "UF/IFAS Gardening Solutions: pruning palms (why green fronds should be left on the tree)",
        url: "https://gardeningsolutions.ifas.ufl.edu/care/pruning/pruning-palms.html",
      },
    ],
  },
  {
    slug: "bed-frame-disposal-dubai",
    title: "Bed frame disposal in Dubai: dismantle, prepare, collect",
    description:
      "Bed frame disposal in Dubai: how to take apart metal, wood, storage and bunk beds, deal with a divan base, and choose sell, give away or a crew.",
    date: "2026-11-28",
    readMinutes: 7,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Bed frame disposal in Dubai means taking the frame apart in the bedroom, then deciding whether the pieces are worth selling, giving away or having collected. A metal frame, a wooden frame, a storage bed and a bunk each come apart differently, and a whole bed rarely fits a doorway once it's built.",
      },
      {
        type: "p",
        text: "The mattress is a separate decision. How to deal with that is in our guide on [how to get rid of an old mattress in Dubai](/blog/how-to-dispose-of-a-mattress-in-dubai). This page is only about the frame, the base and the headboard.",
      },
      {
        type: "callout",
        title: "Rather not take it apart?",
        body: "Send a photo of the bed from the side on WhatsApp, so the frame type shows, plus your floor and whether there's a lift. We reply with a fixed price, and the crew dismantles it and carries it out.",
      },
      { type: "h2", text: "Bed frames and mattresses are different jobs" },
      {
        type: "p",
        text: "A mattress is a soft, heavy slab. A frame is rails, legs, slats and sometimes a box full of storage. They leave the room by different methods, and they shouldn't be booked as if they were the same object.",
      },
      {
        type: "p",
        text: "If both are going, book them together. One visit means one trip down the stairs or one service-lift slot, and [mattress removal](/services/mattress-removal) can include the frame on the same call. If you're keeping the mattress, say so in the photo so it isn't taken.",
      },
      { type: "h2", text: "Taking a bed apart" },
      {
        type: "p",
        text: "Clear the room first. Bedding, lamps and anything under the bed should be out of the way before a bolt is undone. Two people is the sensible minimum once the mattress is off, because a rail can drop as soon as its last bolt comes out.",
      },
      { type: "h3", text: "Metal frames" },
      {
        type: "p",
        text: "Most metal frames are a headboard, a footboard, two side rails and a set of slats or a wire grid. The joints are bolts or brackets, sometimes with an Allen key, sometimes with a spanner.",
      },
      {
        type: "ol",
        items: [
          "Take the mattress off and stand it somewhere it won't fall",
          "Lift out the slats or unclip the grid, and stack them",
          "Support a side rail while you undo it, then the other",
          "Unscrew the legs only if they stop the pieces fitting through the door",
          "Put every bolt in a bag if the frame might be rebuilt",
        ],
      },
      {
        type: "p",
        text: "A metal frame looks light and isn't, once the rails are long. Carry them on their edge, not flat, so they don't bow.",
      },
      { type: "h3", text: "Wooden and storage beds" },
      {
        type: "p",
        text: "A plain wooden frame comes apart like a metal one, with screws into the posts. A flat-pack frame uses cam locks under plastic caps. Don't kick the joints. Particle board splits, and the pieces get harder to carry.",
      },
      {
        type: "p",
        text: "A storage bed, sometimes called an ottoman, is a box with a lifting mattress base. Empty it completely before anyone lifts the base. The lid is held by gas struts. Close it fully before you disconnect anything, and don't lean into the box while a strut is loose. If you can't see how the struts release, leave them attached and let the crew deal with them.",
      },
      {
        type: "p",
        text: "The timber box is the heavy part, and it doesn't fold. Measure it against the bedroom door before you assume it will leave in one piece.",
      },
      { type: "h3", text: "Bunk beds and loft beds" },
      {
        type: "p",
        text: "Take the top down before you touch the bottom. Remove the ladder and any guard rail, then the upper slats, then the upper frame, and only then the lower bunk. A half-dismantled bunk is unstable, and it isn't something to leave standing while you fetch a tool.",
      },
      {
        type: "p",
        text: "The long rails are what cause trouble on the way out. In a townhouse, the tight point is usually the turn on the stairs, not the bedroom door. In [Town Square](/areas/town-square), upper floors are reached by stairs that can be narrow, so say so when you send photos and include a shot of the stair turn.",
      },
      {
        type: "p",
        text: "Children's rooms collect toys on the floor. Clear them before you start, including anything under the lower bunk.",
      },
      { type: "h2", text: "Divan bases and headboards" },
      {
        type: "p",
        text: "A divan is an upholstered base, often in two halves held by clips or bolts underneath, with drawers in one or both sides. Pull every drawer out before you move the base. A drawer left in will jam on the door frame, and it's the first thing to fall on the stairs.",
      },
      {
        type: "p",
        text: "The two halves are still heavy, and the fabric makes them awkward to grip. Slide them on a blanket if the floor allows, rather than dragging the fabric across tile.",
      },
      {
        type: "p",
        text: "Headboards come in two kinds. One is part of the frame and leaves with it. The other is screwed to the wall, and taking it down leaves holes and plugs. In a rented flat, check the inventory before you unscrew a headboard that may belong to the landlord.",
      },
      { type: "h2", text: "Sell, give away, municipal pickup or a crew" },
      {
        type: "p",
        text: "A complete frame in good condition can be sold or given away. Photograph it made up, before you dismantle it, and keep every slat and fixing together. A frame with missing slats or no centre rail is rarely worth a buyer's time, because the mattress won't be supported.",
      },
      {
        type: "p",
        text: "Buyers often expect help with the carry, and collection dates slip. If a handover or a new bed delivery is already booked, don't wait on a buyer past the day the room has to be clear.",
      },
      {
        type: "p",
        text: "Dubai Municipality runs a free bulky waste pickup for household furniture where the address is eligible. Published details say it doesn't cover free zones or real estate development zones, and that high-rise access is limited. Where it does apply, you usually have to get the pieces to an accessible point yourself. Don't leave a frame in the corridor or beside the bins while you wait.",
      },
      {
        type: "p",
        text: "A crew is the option when the frame is upstairs, heavy, or needed gone on a set day. Our [furniture removal](/services/furniture-removal) crew dismantles beds, carries them from any floor and sweeps up. The price is fixed from your photo before work starts, and you pay after the job. Same-day collection is sometimes possible when a slot is free. It isn't guaranteed, so book ahead if a delivery or a handover depends on it.",
      },
      { type: "h2", text: "Do the mattress at the same time" },
      {
        type: "p",
        text: "If the mattress is going too, say so in the same photos. Wrapping a mattress and breaking down a frame in one visit is simpler than booking two crews and two lift slots.",
      },
      {
        type: "p",
        text: "If the mattress is staying, protect it. Don't lean it on a sharp tile edge, and don't stand it where it blocks the only way out. Decide where it will live before dismantling day, in case the new frame arrives first.",
      },
      {
        type: "p",
        text: "Bed bugs change the advice. Don't offer an infested mattress or frame to a buyer or a charity. Tell whoever is collecting the frame before they arrive. The mattress guide covers what to do with the mattress itself.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can a bed with bed bugs be collected?" },
      {
        type: "p",
        text: "Don't sell it, don't give it away, and don't put it out by the bins. Infested pieces can't be reused. Tell the crew before you book, so they can say whether they'll take that frame for disposal. If you're not sure the problem is gone, ask a pest-control company before anything is carried through a shared corridor.",
      },
      { type: "h3", text: "Do I need to keep the screws?" },
      {
        type: "p",
        text: "Keep them if anyone might rebuild the frame. A small bag taped to the headboard is enough, with the slats stacked and counted. If the frame is being disposed of, the fixings can go with it so they aren't left in a drawer. The slats and the centre support matter more than the bolts. Without them, the bed won't hold a mattress.",
      },
      { type: "h3", text: "Will a divan base fit in a lift in one piece?" },
      {
        type: "p",
        text: "Sometimes, if you split it into its two halves and the lift is a goods lift rather than a small passenger lift. Measure one half, the lift door and the cabin before collection day. In a walk-up, the stairs are the route, and each half is a two-person carry.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: bulky waste disposal service (not available in development and free zones)", url: "https://www.dm.gov.ae/35-increase-in-requests-for-dubai-municipality-bulky-waste-disposal-service/" },
      { label: "Khaleej Times: free bulk waste removal via WhatsApp", url: "https://www.khaleejtimes.com/uae/dubai-offers-free-bulk-waste-removal-service-via-whatsapp" },
    ],
  },
  {
    slug: "shop-clearance-dubai",
    title: "Shop clearance in Dubai before a refit or handover",
    description:
      "Shop clearance in Dubai before a refit or handover: clear stock and fittings first, then the strip-out debris, and plan street or mall access before you book.",
    date: "2026-11-28",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "A shop clearance in Dubai is two jobs, not one. Clear the stock, the freestanding fittings and the back room before the refit contractor starts, then book a separate collection for the debris once the strip-out is finished.",
      },
      {
        type: "p",
        text: "Treating it as a single morning is how a unit misses its handover. The contractor needs an empty shop to work in, and the debris doesn't exist until that work is done.",
      },
      {
        type: "callout",
        title: "Price the load that's actually ready",
        body: "Send a wide photo of the shop floor and one of the back room on WhatsApp, and say whether the unit is on a street or inside a mall. We reply with a fixed price. If the strip-out comes later, send a second photo and we'll price that visit on its own.",
      },
      { type: "h2", text: "Before the refit contractor arrives" },
      {
        type: "p",
        text: "Walk the unit and split what you see into three groups: things you will take to the next shop, things a crew can collect, and things a contractor has to disconnect or strip.",
      },
      {
        type: "ul",
        items: [
          "Stock, hangers, mannequins, loose signage and the contents of the back room",
          "Freestanding shelves, tables and display units that aren't bolted to the slab or wired in",
          "Anything on the landlord's inventory, photographed before it moves, so it isn't taken by mistake",
        ],
      },
      {
        type: "p",
        text: "Fridges, coffee machines and any gas appliance need a technician first. We don't disconnect live gas or electrical supplies. A cold room is the same: once it's empty, isolated and safe to move, the panels can be collected. Until then, they stay.",
      },
      {
        type: "p",
        text: "Leave a clear path from the shop floor to the door, and don't stack the outgoing pile where the contractor will need to bring materials in.",
      },
      {
        type: "p",
        text: "On a street, access is the other half of the plan. In [Deira](/areas/deira), souk lanes are often pedestrian, so pieces may need carrying to the nearest point a vehicle can legally stop. Tell us that distance. In [Al Karama](/areas/al-karama), many shops sit under flats reached by stairs, and the pavement fills once neighbouring shops open. An early slot, with a photo of the stair and the stopping point, avoids a crew that can't load.",
      },
      { type: "h2", text: "Shelving, counters and display units" },
      {
        type: "p",
        text: "Freestanding shelving comes apart, and our crews take it down, then load and remove it. Empty every shelf first. A loaded bay is heavier than it looks, and it isn't stable once the first upright is loose.",
      },
      {
        type: "ol",
        items: [
          "Clear the shelves completely, including the stock on the very top",
          "Lift the shelves off, then the brackets",
          "Undo the uprights once nothing is hanging on them",
          "Bag the fixings and tape them to a shelf if the run will be reused",
          "Number the bays with tape if someone else has to rebuild them",
        ],
      },
      {
        type: "p",
        text: "Glass counters and anything with a stone top need a mention in the photos. They're heavy, they break on a stair edge, and they need an extra person. Don't slide glass across tile.",
      },
      {
        type: "p",
        text: "A unit bolted through the floor, fixed into the ceiling grid, or tied into the shop's lighting and electrics is fit-out, not furniture. Taking that out is the contractor's work. We collect what they leave behind. Pulling it down yourself is how the slab and the services get damaged, which is what a landlord inspects at handover.",
      },
      { type: "h2", text: "Working around mall and street access rules" },
      {
        type: "p",
        text: "Malls and managed retail centres set their own rules for who can enter, which dock to use and which hours are allowed. Those rules aren't the same from one centre to the next, so ask centre management, in writing, before you promise anyone a time.",
      },
      {
        type: "p",
        text: "What they usually ask for is straightforward, even when the form isn't: the date, a vehicle description, and the names of the people coming. Send us whatever they need as soon as you have it. A dock booking can take longer than the clearance itself.",
      },
      {
        type: "p",
        text: "Around Mall of the Emirates, Friday afternoons are slow, so a weekday morning is an easier time for a truck in Al Barsha. Shops there often want the work outside trading hours. At Dubai Festival City, retail clearances usually avoid opening hours, and loading is from the podium or the service side rather than the promenade. Book the bay with the building, then send us the reference and how long it's yours.",
      },
      {
        type: "p",
        text: "We work Saturday to Thursday from 7am to 10pm, and Friday from 9am to 10pm. Book inside those hours. The price is fixed from the photos before we start, and you pay after the job. Same-day clearance is sometimes possible when a slot is free. It isn't guaranteed.",
      },
      {
        type: "p",
        text: "Keep stock, shelves and debris inside the unit until the vehicle is there. Law No. 18 of 2024 says no person may dump or discard waste in public places, so the pavement and a vacant plot are not a holding area for shop fittings.",
      },
      { type: "h2", text: "Fit-out debris after the strip-out" },
      {
        type: "p",
        text: "Once the contractor has taken out fixed joinery, ceiling grid, flooring or old counters, what's left is construction waste. It doesn't belong in the shop's bins or in a mall corridor. Who is responsible, and where it has to go, is set out in our guide to [construction waste disposal in Dubai](/blog/renovation-waste-rules-dubai).",
      },
      {
        type: "p",
        text: "For the collection itself, [renovation debris removal](/services/construction-debris-removal) covers bagged rubble, broken tiles, old counters and similar strip-out waste. Send a new photo after the strip-out. The pile is rarely the size people expect from the empty shop they photographed a week earlier.",
      },
      {
        type: "ul",
        items: [
          "Stack timber, metal and bagged rubble in separate piles if the contractor hasn't already",
          "Keep paint tins, solvents, adhesives and gas cylinders out of the pile. We can't take hazardous waste",
          "Leave debris inside the unit, not in the service lobby",
          "Tell us if a dock booking covers only a short window, so the crew is sized for it",
        ],
      },
      {
        type: "p",
        text: "We sweep the floor we've cleared. Making good the walls, the floor and the ceiling is the contractor's job. A handover inspection looks for that, not for a swept slab alone.",
      },
      {
        type: "p",
        text: "If the keys go back on a fixed morning, book the debris collection for the day before. That leaves time if the dock slips or the pile is bigger than the photo.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can clearance happen overnight?" },
      {
        type: "p",
        text: "No. We finish by 10pm and start at 7am, or 9am on Friday. Many malls want the work outside trading hours, which usually means early morning or the evening after closing, still inside those times. Agree that window with the centre first, then book it with us. We don't work through the night.",
      },
      { type: "h3", text: "Can you clear the shop while it's still trading?" },
      {
        type: "p",
        text: "Only if you want that, and only with a path that keeps customers out of the way of a carry. Most shops close for the day, or for good, and the crew comes once the shutters are down. If staff will still be in the back room, say so, and mark what has to stay.",
      },
      { type: "h3", text: "Who clears the back room?" },
      {
        type: "p",
        text: "We do, when it's in the photos. Stockrooms hold more than the shop floor: flattened boxes, broken hangers, a spare counter and last season's fittings. Include that room in the wide shot, or it won't be in the price.",
      },
    ],
    sources: [
      {
        label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
      },
    ],
  },
  {
    slug: "where-to-dispose-batteries-in-dubai",
    title: "Where to dispose of batteries in Dubai, swollen ones too",
    description:
      "Where to dispose of batteries in Dubai: Smart Sustainability Oasis drop-offs, swollen lithium cells, and why they never belong in the household bin.",
    date: "2026-11-29",
    readMinutes: 7,
    tag: "Recycling",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Where to dispose of batteries in Dubai depends on the cell, not on the nearest bin. Ordinary household batteries go to a Dubai Municipality Smart Sustainability Oasis, or to an approved e-waste processor. A swollen, leaking or hot battery needs extra care, and it still does not go in the household rubbish.",
      },
      {
        type: "p",
        text: "That covers the AA cells in a drawer, a dead power bank, and the pack inside a scooter or a laptop. This page is only about batteries. For TVs, cables and whole devices, use our [e-waste guide](/blog/e-waste-disposal-dubai).",
      },
      {
        type: "callout",
        title: "A swollen battery in a larger clear-out?",
        body: "Tell us on WhatsApp before you book, and send a photo of the device. We reply with a fixed price for the items we can take. Damaged lithium batteries are a fire risk and are not part of a mixed load.",
      },
      { type: "h2", text: "Why batteries never go in household bins" },
      {
        type: "p",
        text: "A battery thrown into general waste can be crushed in a truck or a compactor. Lithium cells are the ones that worry fire crews, because a damaged cell can heat up and ignite. Even alkaline cells don't belong with food waste and plastic bags.",
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide, issued in December 2024, treats batteries and lamps as their own stream. It says they can go to a Smart Sustainability Oasis, or the household can contact an approved e-waste processing company. It does not list the general waste bin as an option.",
      },
      {
        type: "p",
        text: "The same guide gives used batteries their own colour code for sites that sort into more than the basic bins. Don't assume your building already has that container. Many villas and towers still have only general waste, and sometimes a mixed recycling bin. If you can't see a battery slot, hold the cells and take them to an Oasis.",
      },
      { type: "h2", text: "Drop-off options" },
      {
        type: "p",
        text: "For a household quantity, a few cells up to a small bag, the published route is a municipal drop-off. A business with crates of batteries is a different job, covered at the end of this section.",
      },
      { type: "h3", text: "Dubai Municipality recycling centres" },
      {
        type: "p",
        text: "Smart Sustainability Oasis stations take household batteries along with other sorted recyclables. They are solar-powered kiosks, not tips, and the slots are small. A bag of loose cells fits. A scooter, a car battery or a pallet of packs does not.",
      },
      {
        type: "p",
        text: "The December 2024 guide names stations at Al Twar Centre, the Quranic Garden in Al Khawaneej, Mirdif Park and Nadd Al Hamar Park, and points to the wider network. Parks in Al Karama, Umm Suqeim and Al Barsha are on that wider list. Addresses and what else each station takes are in our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide). Check Dubai Municipality on 800900 or its channels before a special trip, because a slot can be full or a kiosk can be closed for maintenance.",
      },
      {
        type: "ul",
        items: [
          "Tape the terminals of intact loose cells so they can't touch each other in the bag",
          "Keep alkaline, button cells and lithium cells in separate bags if you have more than a handful",
          "Don't include leaking or swollen cells in the same bag as ordinary ones",
          "Bring them in a clear bag, not buried inside a box of mixed junk",
        ],
      },
      { type: "h3", text: "Retail collection boxes" },
      {
        type: "p",
        text: "Dubai Municipality's segregation guide does not list a standing network of shop collection boxes. Some retailers and malls put a battery tube by the entrance, and some remove it without notice. If you use one, read the label on that box. If the tube isn't there, don't leave batteries on a counter or beside a bin.",
      },
      {
        type: "p",
        text: "A shop or office with more than a household quantity should not rely on a park kiosk. Dubai Municipality's technical guideline on battery recycling is written for licensed recycling facilities and for waste generators sending batteries to them, not for a kitchen drawer. Ask an approved e-waste processor, and keep the cells out of the general waste in the meantime.",
      },
      { type: "h2", text: "Lithium-ion, power banks and e-scooters" },
      {
        type: "p",
        text: "Most rechargeable batteries in phones, laptops, power banks, e-scooters and cordless tools are lithium-ion. They store more energy than a remote-control cell, and they are the ones that fail dramatically when crushed, pierced or left on charge after they have started to swell.",
      },
      {
        type: "p",
        text: "A power bank is a battery with a case. Treat it as a battery, not as a harmless gadget. An e-scooter pack is larger still, and it is often bolted into the deck. Don't open the pack, don't puncture it, and don't put the scooter in a household bin because the battery is awkward to remove.",
      },
      { type: "h3", text: "Signs a battery is swollen or damaged" },
      {
        type: "ul",
        items: [
          "The case is domed, split, or no longer sits flat in its compartment",
          "A phone or laptop won't close, or the trackpad has lifted",
          "You can smell something sweet or chemical, or you can see liquid or white residue",
          "The cell is hot when it isn't being charged",
          "It won't hold a charge, and it gets hot as soon as you plug it in",
        ],
      },
      {
        type: "p",
        text: "Stop using it. Unplug it if you can do that without forcing the case. Don't charge it again, and don't try to flatten a swollen cell.",
      },
      { type: "h3", text: "Safe temporary storage" },
      {
        type: "p",
        text: "You may need to keep a damaged cell for a day or two while you ask where it can go. Put it on a hard surface, away from curtains, paper, sofas and direct sun. A hot parked car is a bad place for it. Keep it away from anything you wouldn't want near a small fire, including the charger it came with.",
      },
      {
        type: "p",
        text: "Tape is for the terminals of intact loose batteries, so they don't short in a bag. Don't tape over a leak, and don't wrap a swollen pack so tightly that the case is squeezed. Call Dubai Municipality on 800900 before you travel, and ask whether that particular cell can go in an Oasis slot. A public compartment is set up for ordinary household batteries. A leaking or swollen one may be refused, and you don't want to be standing in a park with it.",
      },
      { type: "h2", text: "Batteries inside devices you are throwing out" },
      {
        type: "p",
        text: "If a cover slides or unscrews without tools, take the cells out. Remotes, toys, clocks and some cameras are like this. Bag the cells for the Oasis, and the empty device can go with other small electronics.",
      },
      {
        type: "p",
        text: "Phones, laptops and tablets usually have a built-in battery. Don't pry a swollen one out of a laptop. Leave the case closed, don't plug it in to wipe the drive, and say so when you arrange collection. How to wipe a machine that still turns on is in our guide to [laptop recycling in Dubai](/blog/wipe-laptop-before-recycling-dubai).",
      },
      {
        type: "p",
        text: "A working phone or laptop can be sold or passed on after it's reset. A device with a swollen battery should not be. Nobody should inherit that fire risk.",
      },
      {
        type: "p",
        text: "When the electronics are too many to carry, or they're part of a flat clear-out, our [e-waste collection](/services/e-waste-removal) crew can take the devices from the room. Take ordinary loose batteries out first and drop those off yourself. Tell us about any pack that is swollen or leaking so it isn't loaded with the rest.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will a junk removal crew take batteries?" },
      {
        type: "p",
        text: "Not as a bag of cells mixed in with the furniture. Household batteries belong at a drop-off. We also can't take hazardous waste, and a swollen or leaking lithium battery is a fire risk, so it stays out of the truck. We can still collect the other items. Remove the loose cells you can reach safely, and mention any device whose battery won't come out.",
      },
      { type: "h3", text: "Can I store batteries until I have a full bag?" },
      {
        type: "p",
        text: "Intact ones, yes, for a short while. Keep them dry, tape the terminals, and don't leave them on a balcony in the sun or in a drawer with keys and coins. Damaged or swollen cells shouldn't wait. Ask 800900, and move them on.",
      },
      { type: "h3", text: "What about car batteries?" },
      {
        type: "p",
        text: "A car battery is heavy, full of acid, and not a household dry cell. Don't put it in an Oasis slot meant for AA batteries, and don't leave it beside a community bin. Ask the garage that sold the replacement, or Dubai Municipality on 800900, where a lead-acid battery should go.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), batteries and lamps",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
      {
        label: "Dubai Municipality: Technical Guidelines on Battery Recycling (version 1.0, 22 August 2024)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/5-Battery-Recyling.pdf",
      },
    ],
  },
  {
    slug: "what-does-junk-removal-include",
    title: "What does junk removal include? From lifting to sweep-up",
    description:
      "What does junk removal include? Lifting, dismantling, loading and a sweep-up, plus what crews won't take and whether you need to be home.",
    date: "2026-11-29",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "What does junk removal include? On the day, the crew lifts the items from the room they're in, takes apart anything that won't fit through the door, loads the truck and sweeps the space they've cleared. You don't have to drag it to the kerb first.",
      },
      {
        type: "p",
        text: "The visit starts earlier than the doorbell. The price is agreed from photos before anyone sets out, and it covers that carrying, dismantling, loading and sweep-up. Here's the sequence, what stays behind, and what we need from you.",
      },
      {
        type: "callout",
        title: "See the load before you book",
        body: "Send photos of everything that's going on WhatsApp, with your area, floor and lift. We reply with a fixed price. Nothing is booked until you agree it.",
      },
      { type: "h2", text: "Step by step: from photo to sweep-up" },
      {
        type: "p",
        text: "The photos are the job description. What to include in them, including the route out and the place the truck can stop, is in our guide to [a junk removal quote from one photo](/blog/junk-removal-quote-from-photo). Once the price is agreed, the day itself runs like this.",
      },
      {
        type: "ol",
        items: [
          "You clear a path and empty drawers, cupboards and bags that are going. Full drawers are heavier, and it's easy to lose something you meant to keep",
          "If the building wants a service lift or a permit, you book it and tell us the slot. We can supply crew and vehicle details when reception asks",
          "The crew arrives in the agreed window. You, or someone you've authorised, shows what goes and what stays",
          "They dismantle beds, flat-pack units and freestanding shelving that won't leave in one piece, then carry everything from the room, including upper floors",
          "They load the truck. If something on site wasn't in the photos, they stop and agree any change to the price before it goes on",
          "They sweep the area they've cleared and send completion photos. You pay after the job",
        ],
      },
      {
        type: "p",
        text: "Same-day collection is sometimes possible when a slot is free. It isn't guaranteed. If a handover or a delivery depends on the room being empty, book ahead.",
      },
      { type: "h2", text: "What crews take and what they don't" },
      {
        type: "p",
        text: "A normal visit is a mixed household or light commercial load: furniture, bags and boxes, appliances that are already disconnected, rugs, shelving that stands on its own, and the odd things that collect in a storeroom. That mixed load is what [junk collection](/services/junk-removal) is for.",
      },
      {
        type: "p",
        text: "We don't take hazardous waste. That means chemicals, paint in bulk, gas cylinders, asbestos, fuel and medical waste. Don't hide those in a bag to get them out of the flat. Say what they are, and we'll tell you they have to go another way. Our [questions page](/faq) keeps the short version of that limit.",
      },
      {
        type: "ul",
        items: [
          "Loose household batteries: take them to a municipal drop-off rather than mixing them into the load",
          "A swollen or leaking lithium battery: leave it out of the truck and tell us, because it's a fire risk",
          "Anything still connected to gas, water or electrics: a technician disconnects it first. We collect it once it's safe to move",
          "Built-in kitchens, fitted wardrobes and shop fit-out fixed to the slab: a contractor strips those. We take the pieces afterwards",
          "Items that belong to the landlord: check the inventory before they go on the list",
        ],
      },
      {
        type: "p",
        text: "One item is a normal job, not a favour. A single sofa, mattress or appliance is often all there is. Show it clearly, and the price is for that piece.",
      },
      { type: "h2", text: "Do you need to be home?" },
      {
        type: "p",
        text: "You need someone who can open the door, walk the crew through what goes, and stay until the price still matches the room. That person doesn't have to be you.",
      },
      {
        type: "p",
        text: "In a tower, security often wants a resident, a tenant or a named representative on the list. An agent, a family member or building staff can do it if you've agreed the load with us already and they've been told what must stay. We send completion photos when the space is clear, so you can see the result if you're elsewhere. We don't promise a paper receipt.",
      },
      {
        type: "p",
        text: "If nobody can be there, don't assume the concierge will let a crew in on a WhatsApp message alone. Sort access before the day, including any ID the building wants, or the slot is wasted.",
      },
      { type: "h2", text: "What happens to your items" },
      {
        type: "p",
        text: "After the truck leaves, usable pieces are set aside for reuse where their condition allows it. Material that can be recycled is separated when the load makes that practical. The rest is taken for disposal. Loads are not dumped on open ground or beside a community bin.",
      },
      {
        type: "p",
        text: "We can't give you a percentage, or name a single yard that every item reaches. A stained sofa and a solid wood table don't have the same next step. If a particular piece matters, say so before collection and we'll tell you honestly whether it can be reused.",
      },
      {
        type: "p",
        text: "Broken, wet or infested items aren't passed on. That's a condition of reuse, not a slogan.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I add items on the day?" },
      {
        type: "p",
        text: "Yes, if you point them out before they're loaded and there's room on the truck. The crew agrees any change to the price with you first. If the extra won't fit, it stays for another visit rather than being squeezed on.",
      },
      { type: "h3", text: "Do I need to dismantle furniture myself?" },
      {
        type: "p",
        text: "No. Taking apart beds, flat-pack units and freestanding shelves is part of the visit. Tell us if something is screwed to the wall. A built-in wardrobe or a fitted kitchen is a carpenter's or contractor's job first.",
      },
      { type: "h3", text: "Is there a minimum amount?" },
      {
        type: "p",
        text: "No. We collect a single item or a full load. The photo sets the price for what you actually have, and quotes are free. You pay after the work, not for the visit itself.",
      },
    ],
  },
  {
    slug: "heavy-furniture-removal-without-lift-dubai",
    title: "Furniture removal without a lift in Dubai walk-ups",
    description:
      "Furniture removal without a lift in Dubai: how stairs, narrow landings and street parking change a walk-up job, and what to send before the crew quotes.",
    date: "2026-11-30",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Furniture removal without a lift in Dubai means the crew carries the pieces down the stairs, usually after taking them apart in the room. The floor, the width of the landings and where the truck can stop matter more than they do in a tower with a goods lift.",
      },
      {
        type: "p",
        text: "Walk-ups and small lifts are normal in older parts of the city, including Al Satwa, Al Karama, Deira and Bur Dubai. This guide is about that carry. It isn't about booking a service lift, which is a different problem.",
      },
      {
        type: "callout",
        title: "Quote it from the stairs, not just the sofa",
        body: "Send a photo of the furniture and one of the stair, including the tightest turn, plus the floor number, on WhatsApp. We reply with a fixed price before anyone climbs.",
      },
      { type: "h2", text: "Why stairs change the job" },
      {
        type: "p",
        text: "A sofa that rolls out of a goods lift has to be walked, turned and rested on a staircase. Each landing is a second move. Heat, narrow steps and a neighbour coming the other way all slow it down.",
      },
      { type: "h3", text: "Crew size and time" },
      {
        type: "p",
        text: "A mattress from the first floor and a marble-top table from the fourth are not the same job. Tell us the floor when you ask. We send enough people to carry it safely, and the time on the stairs is part of the visit, not an extra surprise after we've arrived.",
      },
      {
        type: "p",
        text: "Our crews carry from any floor. Same-day collection is sometimes possible when a slot is free. It isn't guaranteed, so book ahead if a new tenant or a delivery is waiting on an empty room.",
      },
      { type: "h3", text: "Narrow stairwells and turns" },
      {
        type: "p",
        text: "The piece often fits the bedroom and fails on the half-landing. Older blocks in [Al Satwa](/areas/al-satwa) and [Al Karama](/areas/al-karama) have tight turns, and some Bur Dubai buildings have spiral stairs or a mezzanine. A long wardrobe side, a sofa with the arms still on, or a table top that won't tilt is what gets stuck.",
      },
      {
        type: "ul",
        items: [
          "Measure the narrowest landing, not only the stair width",
          "Note a low ceiling, a railing that sticks out, or a door that won't stay open",
          "Say if the only route is an external steel stair, and who holds the key",
          "Photograph the turn, because a description of \"a normal stair\" rarely is",
        ],
      },
      { type: "h2", text: "What to tell the crew when you ask for a quote" },
      {
        type: "p",
        text: "The photos of the furniture show the weight and the shape. The stair photos show whether that shape can leave. Send both, or the price is a guess.",
      },
      {
        type: "ul",
        items: [
          "The floor, and whether any lift exists but is too small to use",
          "What each large piece is made of: solid wood, glass, marble or flat-pack",
          "Whether it is freestanding or fixed to the wall",
          "Where a vehicle can pause without blocking the lane",
          "A pin, because older streets often share similar building names",
        ],
      },
      {
        type: "p",
        text: "In Deira, souk lanes can be pedestrian, so the carry may continue past the building door to the nearest place a truck can legally stop. Say how far that is. In Bur Dubai, an older lift may be too small for an assembled wardrobe, so plan on the stairs even if a lift cab is there.",
      },
      { type: "h2", text: "Dismantling to make pieces carryable" },
      {
        type: "p",
        text: "Most pieces that won't turn a landing will, once they're in parts. Taking them apart is part of [furniture removal](/services/furniture-removal). You don't have to do it before we arrive, though an empty wardrobe and a clear stair help.",
      },
      {
        type: "ul",
        items: [
          "Sofa legs and loose arms come off, and an L-shape usually splits into sections",
          "Bed frames come apart into rails, slats and a headboard. A divan is often two heavy halves",
          "A freestanding wardrobe comes down into panels. A built-in one is fixed to the room, and a carpenter takes that out first",
          "Glass and marble need an extra person and shouldn't be slid on tile",
          "Keep the fixings in a bag if anyone might reuse the piece",
        ],
      },
      {
        type: "p",
        text: "Don't kick flat-pack joints apart. Particle board splits into sharp edges, and the panels become harder to hold on a stair.",
      },
      { type: "h2", text: "Street parking and loading in older neighbourhoods" },
      {
        type: "p",
        text: "The stair is only half the exit. The truck still has to stand somewhere legal, close enough that the crew isn't carrying a sofa the length of the block.",
      },
      {
        type: "p",
        text: "In Al Satwa, parking is tight and early mornings are the calm window, before the lane fills. A bay kept free for the truck is worth more than a hopeful arrival at noon. In Al Karama, inner roads are narrow and the pavement gets busy once the shops open, so a weekday morning and a photo of the stopping point keep the load off the road.",
      },
      {
        type: "p",
        text: "Don't leave pieces on the pavement or in the stair while you wait for the truck. The stair is a fire route, and furniture left outside is not a collection point. We load when the vehicle is there, and we sweep the space we've cleared.",
      },
      { type: "h2", text: "Safety: why DIY carrying goes wrong" },
      {
        type: "p",
        text: "A wardrobe or a sofa is an awkward weight on a slope. One person on the lower step takes most of it if the other slips, and a tight turn hides the next step.",
      },
      {
        type: "ul",
        items: [
          "Two people is the minimum for anything long. A third is sensible above the second floor",
          "Don't carry what you can't see past. If the landing is blind, stop and reset",
          "Don't lower furniture from a balcony or a window",
          "Clear shoes, plants and bicycles off the steps before anyone starts",
          "Tell neighbours if the stair is the only way out, so nobody is trapped behind a sofa",
        ],
      },
      {
        type: "p",
        text: "If a piece still won't turn after it's in parts, we stop and agree what to do. Cutting something down is a last resort, and only if you've said yes. We don't force it through a railing.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Does no lift mean a higher price?" },
      {
        type: "p",
        text: "It can change the quote, because the floor and the stairs change how many people and how long the carry takes. It isn't a fixed surcharge we publish. The price is agreed from your photos and the floor number before work starts, and you pay after the job. What goes into a quote is on our [pricing page](/pricing).",
      },
      { type: "h3", text: "Will you carry a single item down four floors?" },
      {
        type: "p",
        text: "Yes. One sofa, mattress or appliance is a normal job. Say the floor so we send enough people the first time.",
      },
      { type: "h3", text: "The building has a lift, but it's tiny. Does that count?" },
      {
        type: "p",
        text: "If the piece won't fit the cab, we use the stairs. Tell us the lift door size if you know it, and send the stair photo anyway. A lift that's out of service on the day is the same situation, so it's worth saying so before we set out.",
      },
    ],
  },
  {
    slug: "landlord-property-clearance-dubai",
    title: "Landlord property clearance between tenants in Dubai",
    description:
      "Landlord property clearance in Dubai between tenants: the turnaround, the inventory, belongings left behind, and mattresses to swap before the next let.",
    date: "2026-11-30",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "move-out-clearance",
    blocks: [
      {
        type: "p",
        text: "A landlord property clearance in Dubai is the clear-out between one long-let tenant leaving and the next moving in. Walk the unit against the inventory first, and don't throw a tenant's belongings away until you know they have given them up.",
      },
      {
        type: "p",
        text: "This is the ordinary handover, not a holiday-let refresh and not a guide to managing a property from overseas. It's general information, not legal advice. If you're already in a dispute, the Rental Disputes Centre is the place that decides it.",
      },
      {
        type: "callout",
        title: "Price the flat that's actually empty",
        body: "Send a wide photo of each room that's being cleared, plus the floor and whether there are stairs, on WhatsApp. We reply with a fixed price. You pay after the job, and we send completion photos.",
      },
      { type: "h2", text: "The turnaround window and why it matters" },
      {
        type: "p",
        text: "The useful gap is the time between the old keys coming back and the new tenant's move-in. Cleaning, painting and a snagging visit all need an empty flat. Furniture still in the bedroom blocks every one of them.",
      },
      {
        type: "p",
        text: "Book the clearance for the day the keys are returned, or the morning after, and keep it before the cleaner. If the dates overlap, say so. A crew can't clear a room the new tenant is unpacking into.",
      },
      {
        type: "p",
        text: "In [International City](/areas/international-city), low-rise clusters turn over often, and many buildings have stairs rather than a large lift, so the floor and the cluster name belong in the first message. In [Arjan](/areas/arjan), a typical let is a mid-rise apartment, and the previous tenant's first-flat furniture is often what we collect. Muhaisnah and Al Nahda see the same pattern: a landlord with several units, and a mattress or a bed frame left when a contract ends.",
      },
      { type: "h2", text: "Inventory check: what belongs to the unit" },
      {
        type: "p",
        text: "The check-in inventory is the list the next tenant will be held to. Before anything leaves, walk it with the keys in your hand.",
      },
      {
        type: "ol",
        items: [
          "Tick every item you are supposed to provide, and note what's missing or damaged",
          "Separate what the tenant added: a second fridge, a desk, extra shelving, their own curtains",
          "Leave built-in wardrobes and the fitted kitchen unless you have agreed a strip-out with a contractor",
          "Photograph each room before the crew starts, so you can show what was there",
        ],
      },
      {
        type: "p",
        text: "A furnished unit should match that list when the new tenant collects the keys. An unfurnished one should be empty apart from the fittings that were there at the start. If you replaced a broken landlord appliance with another, keep the note that says so, or the next inventory will be wrong.",
      },
      { type: "h2", text: "Belongings a tenant left behind" },
      {
        type: "p",
        text: "Law No. 26 of 2007, Article 21, says the tenant must hand the property back in the condition they received it, apart from ordinary wear and tear or damage outside their control. If you disagree about that condition, the same article says the dispute goes to the Tribunal. It does not give a landlord a number of days after which leftover furniture becomes rubbish.",
      },
      {
        type: "p",
        text: "On a normal end of lease, when the keys are back and the tenant has gone, ask them in writing what they are leaving. A short reply that they don't want the listed items is enough to clear those items. Bags of rubbish, a broken chair and a mattress they already told you to take are the usual case.",
      },
      {
        type: "p",
        text: "Stop if they don't answer and the items look valuable, if they say something is missing, or if the lease has not actually ended. Article 34 says a landlord must not cut off services or disturb the tenant's use of the property. Awards about vacating the property are carried out through the Tribunal, under the procedures that apply to those awards, not by changing the locks and emptying the flat yourself.",
      },
      {
        type: "callout",
        title: "Not a disposal deadline",
        body: "Don't rely on a fixed number of days. The sections of Law No. 26 of 2007 that cover handover and vacating don't state one. If you're unsure, take advice before anything is removed.",
      },
      {
        type: "p",
        text: "When the items are clearly unwanted and you're ready for them to go, our [move-out clearance](/services/move-out-clearance) crew collects them from the rooms, including upper floors and buildings with only stairs. We don't remove belongings while a tenant is disputing them.",
      },
      { type: "h2", text: "Replacing mattresses and worn furniture" },
      {
        type: "p",
        text: "A furnished let often needs one or two pieces swapped, not a full strip. Sagging or stained mattresses are the usual ones, then a sofa the last tenant sat through a summer, then a wardrobe door that no longer shuts.",
      },
      {
        type: "p",
        text: "Collect the old piece before the new one is delivered, or the bedroom holds both. [Mattress removal](/services/mattress-removal) can take the old mattress from the room, and the bed frame can go in the same visit if that's worn out too. Say if the building has no lift.",
      },
      {
        type: "p",
        text: "Don't pass a mattress with bed bugs to the next tenant, and don't ask us to. Tell us before the day if you suspect an infestation. Infested pieces aren't reused. We can still talk about the rest of the flat.",
      },
      { type: "h2", text: "Recurring clearances for portfolios" },
      {
        type: "p",
        text: "If you look after more than one unit, send a separate set of photos for each, with the building name, the unit number and the date the keys come back. One mixed message for three flats is how a price gets attached to the wrong door.",
      },
      {
        type: "ul",
        items: [
          "In International City, name the cluster. Block numbers repeat",
          "In Arjan, name the building and say if the lift is small",
          "In Muhaisnah, say whether it's a villa street or an accommodation block, because the truck and the permission are different",
          "In Al Nahda, older walk-ups need the floor. Shared flats need a list of which items are actually leaving",
        ],
      },
      {
        type: "p",
        text: "Units on the same morning can sometimes share a route. Each one is still priced from its own photos. Same-day isn't guaranteed. Completion photos are sent after each clear-out, which is the record most landlords keep for the next check-in.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can a clearance happen with a key handover only?" },
      {
        type: "p",
        text: "Yes, if someone can open the door and has been told what goes and what stays. That can be you, your agent or the building manager. You don't have to be in the room. We send completion photos when it's done. If security wants names or ID before they let a crew in, send those ahead, or the keys alone won't get anyone upstairs.",
      },
      { type: "h3", text: "Can you clear two flats on the same day?" },
      {
        type: "p",
        text: "Ask, and send both sets of photos. If the buildings are close and a slot is free, we can often do them in one run. Each flat keeps its own price. It isn't something we promise for a date you haven't booked.",
      },
      { type: "h3", text: "The tenant is still inside. Can you come anyway?" },
      {
        type: "p",
        text: "No. We clear a unit we're given access to, of items the person in charge has said can go. We don't remove someone's belongings while they are there and objecting, and we don't change locks.",
      },
    ],
    sources: [
      {
        label: "Dubai Legislation Portal: Law No. 26 of 2007 Regulating the Relationship between Landlords and Tenants (Articles 21 and 34, and execution of vacating awards)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007.pdf",
      },
    ],
  },
  {
    slug: "moving-boxes-packing-waste-dubai",
    title: "Cardboard box disposal in Dubai after a move",
    description:
      "Cardboard box disposal in Dubai after a move: reuse boxes, flatten the rest for recycling, and collect wrap and foam that will not fit.",
    date: "2026-12-02",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Cardboard box disposal in Dubai after a move is a flattening job first, and a collection only for what will not fit a recycling slot or the building's bins. A new flat can hold more empty boxes than the bin room was built for, especially when the furniture arrived flat-packed.",
      },
      {
        type: "p",
        text: "Break the pile into three: boxes someone else can use, clean cardboard for a recycling drop-off, and the plastic, foam and pallets that are not cardboard. This is the unpacking week, not the day you leave.",
      },
      {
        type: "callout",
        title: "A balcony full of boxes?",
        body: "Send one wide photo on WhatsApp, with your building and floor. We reply with a fixed price, carry the pile from the flat, and you pay after the job.",
      },
      { type: "h2", text: "Reuse first: who wants your boxes" },
      {
        type: "p",
        text: "A sturdy box is worth more to the next person moving than it is as recycling. Offer clean, dry cartons in your building before you flatten them. New towers fill with people unpacking and packing in the same month.",
      },
      {
        type: "ul",
        items: [
          "Keep a few of the strongest boxes if you expect another move. Store them inside the flat, not in the corridor",
          "Pass on boxes with lids and no oil stains. A crushed or damp carton is not a gift",
          "Take your name, unit number and any old labels off before you hand them over",
          "Don't leave a stack by the lift as a free-for-all. It blocks the landing, and anything still there at night is your problem",
        ],
      },
      {
        type: "p",
        text: "If nobody collects them within a day or two, stop waiting. Boxes left in a hallway are a fire-route issue, and they get wet or filthy fast.",
      },
      { type: "h2", text: "Recycling cardboard in Dubai" },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide, December 2024, treats corrugated cardboard and paperboard boxes as recyclable. Take-away containers, plastic-coated cartons and anything oily or food-soiled are not. Empty the box, pull off tape if it peels easily, and flatten it.",
      },
      {
        type: "p",
        text: "Flattened cardboard takes a fraction of the space of a made-up box. In [Dubai Creek Harbour](/areas/dubai-creek-harbour), a move-in can fill a balcony with flat-pack cartons. Flattening them before a collection fits more into one trip. The same applies in [Dubai South](/areas/dubai-south) and in JVC, where new homes often arrive with polystyrene and cartons together.",
      },
      { type: "h3", text: "Municipality recycling centres" },
      {
        type: "p",
        text: "Smart Sustainability Oasis stations take paper and flattened cardboard, along with other sorted household recyclables. The slots are small. A boot-load of flat sheets can work. A room of unbroken boxes will not go through the slot, and leaving the surplus beside the kiosk is dumping.",
      },
      {
        type: "p",
        text: "Where those stations are, and what else they accept, is in our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide). Most of them sit in parks and community centres, not in the newest towers, so Creek Harbour, Dubai South and JVC residents usually drive. Check Dubai Municipality on 800900 before a special trip, in case a slot is full.",
      },
      { type: "h2", text: "Plastic wrap, foam and pallets" },
      {
        type: "p",
        text: "The segregation guide lists bubble wrap, packing foam and expanded polystyrene as plastics that are not recycled with ordinary household packaging. Don't hide them inside a cardboard bundle and call it recycling. They clog the cardboard and they don't belong in the paper slot.",
      },
      {
        type: "ul",
        items: [
          "Bag bubble wrap and foam separately from cardboard, and keep the bags closed so pieces don't blow off a balcony",
          "Break large foam inserts so they stack. They look light and fill a truck faster than boxes do",
          "A wooden pallet or a stack of them is not a cardboard drop-off. Small clean wood may fit a station slot. A pile of pallets will not",
          "Stretch film from a furniture delivery goes with the plastic, not with the boxes",
        ],
      },
      {
        type: "p",
        text: "If the foam is taller than the cartons, say so in the photos. Volume, not weight, is what sets that part of the job.",
      },
      { type: "h2", text: "Building bin-room rules for large volumes" },
      {
        type: "p",
        text: "A few flattened boxes in a building's recycling bin, where one exists, is normal household waste. The cartons from an entire move are not. Bin rooms and chutes are sized for daily rubbish, and a wall of boxes blocks the door and the chute.",
      },
      {
        type: "p",
        text: "Rules differ by building. Ask management before you use the bin room as storage. Many towers, including new ones around the creek, want packaging kept inside the apartment until it leaves, and they want the goods lift booked if you are moving a large load. Don't stack boxes in the corridor, even overnight.",
      },
      {
        type: "p",
        text: "Don't leave them beside the community bins or on a vacant plot. That is not a collection point. Law No. 18 of 2024 prohibits disposing of waste in public places.",
      },
      { type: "h2", text: "When a pickup is easier" },
      {
        type: "p",
        text: "Book a crew when you have no car, the Oasis slot won't take the volume, or the pile includes foam, wrap and boxes together. Our [junk collection](/services/junk-removal) carries it from the room. You don't have to flatten every box first, though flat cardboard is quicker to load and easier to price.",
      },
      {
        type: "ul",
        items: [
          "One photo of the whole pile, plus a close-up if foam or pallets are mixed in",
          "The floor, and whether a goods lift is booked or the route is stairs",
          "Whether the boxes are only cardboard, or still full of wrap and foam",
          "The day the pile has to be gone, if a viewing or a handover is fixed",
        ],
      },
      {
        type: "p",
        text: "The price is fixed from those photos before we start. Same-day collection is sometimes possible when a slot is free. It isn't guaranteed. Quotes are free, and you pay after the work.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I leave flattened boxes in the bin room?" },
      {
        type: "p",
        text: "Only if your building allows it, and only in a quantity that fits the bin. A move's worth of cartons does not. Keep them in the apartment until they are reused, dropped at a recycling station, or collected. Don't block the chute, the door or the stairs.",
      },
      { type: "h3", text: "Do I have to remove the tape?" },
      {
        type: "p",
        text: "Peel off what comes away easily, and any plastic windows or foam glued inside. A little tape left on a flattened box is less of a problem than food, grease or a plastic liner. If the box is soaked or stained with food, it isn't recycling. It goes with general waste or with the collection.",
      },
      { type: "h3", text: "Can the boxes go out with the old furniture?" },
      {
        type: "p",
        text: "Yes. If a sofa or a bed is already being collected, add the packaging to the same photos and it can leave in the same visit. Say so before the price is agreed, not after the truck is full.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), cardboard and non-recyclable plastics",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
      {
        label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
      },
    ],
  },
  {
    slug: "how-to-bag-rubble-for-collection",
    title: "How to bag rubble and tiles for collection in Dubai",
    description:
      "How to bag rubble for collection in Dubai: which sacks to use, how full to fill them, and how to keep tiles, dust and wood out of the lift.",
    date: "2026-12-02",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "How to bag rubble for collection in Dubai comes down to the sack, the weight and where the bags wait. Use strong sacks, fill each one so one person can lift it, and keep the bags inside the flat until the crew is at the door.",
      },
      {
        type: "p",
        text: "This is the practical job after a small renovation: broken tiles, plaster, brick and offcuts. The rules on who must take construction waste to a proper site, and why it cannot go in the building bins, are in our guide to [construction waste disposal in Dubai](/blog/renovation-waste-rules-dubai). We don't supply skips. When a skip is the better tool, that comparison is separate.",
      },
      {
        type: "callout",
        title: "Show the bags, not a guess",
        body: "Send a photo of the pile or the stacked bags on WhatsApp, with the floor and whether a goods lift is booked. We reply with a fixed price. If the rubble is still loose, say so and we can include bagging in that price.",
      },
      { type: "h2", text: "Why buildings insist on bagged debris" },
      {
        type: "p",
        text: "Loose tiles and dust don't stay on a trolley. They grind into lift floors, mark corridor walls and get walked through the lobby. Most towers in Business Bay, Dubai Marina and Al Barsha want debris in bags before it leaves the apartment, and many will stop a crew that arrives to shovel a loose pile through a passenger lift.",
      },
      {
        type: "p",
        text: "Bags also make the volume obvious. A photo of twenty sacks is a price. A photo of a dusty room is a guess. Bagging before the day, or agreeing that we bag on site, is what keeps the quote from changing when we see the floor.",
      },
      { type: "h2", text: "Bag type, fill weight and stacking" },
      {
        type: "p",
        text: "Use strong woven sacks. Thin black bin liners split on the first stair, and the tiles end up in the lift anyway. If the only bags you have are light, double them.",
      },
      {
        type: "ol",
        items: [
          "Put a board or a sheet down if the floor you care about is staying",
          "Fill each sack so one person can lift it by the neck. If you have to drag it, it is too heavy",
          "Stop before the bag is stretched tight. A full-to-the-brim sack of tiles bursts at the seam",
          "Tie or tape the neck closed. An open bag spills when it tilts in the lift",
          "Stack them inside the apartment, no higher than you can see over, and not against a door you still need",
        ],
      },
      {
        type: "p",
        text: "There is no single weight that suits every sack. The test is whether the bag survives a carry, and whether the person on the lower step can still take the stairs. Broken tiles are heavier than plaster in a bag that looks the same size.",
      },
      {
        type: "p",
        text: "Keep the stack off the corridor. A bag parked outside the flat is a trip hazard and, in many buildings, a reason for security to complain before the truck arrives.",
      },
      { type: "h2", text: "Protecting lifts and corridors" },
      {
        type: "p",
        text: "Ask the building what it wants before the collection day. Some towers book a goods lift and supply covers. Others expect the crew to protect the walls and to finish inside a set window. Send us that answer with the photos.",
      },
      {
        type: "ul",
        items: [
          "Book the service lift if the building requires it, and tell us the slot",
          "Don't wedge a lift door open with a rubble bag",
          "Sweep the lift and the landing after the last bag, not only the room you cleared",
          "Don't stage bags in the lobby or the car park while you wait for the truck",
          "If the only route is the passenger lift, say so. The crew size and the timing both change",
        ],
      },
      {
        type: "p",
        text: "A villa is simpler. Bags, or a contained pile on the driveway, can be loaded from the gate. Still keep rubble off the street. In a tower there is nowhere else for it to go except back inside until the vehicle is there.",
      },
      { type: "h2", text: "Separating tiles, gypsum, wood and metal" },
      {
        type: "p",
        text: "Dubai Municipality's Circular No. 12-10-1 of 2023 asks contractors to separate construction waste before it is transported, for example concrete, wood, tiles and metal. You don't need a perfect sort for a small flat, but mixed bags are slower and dustier.",
      },
      {
        type: "ul",
        items: [
          "Tiles and masonry in one set of sacks. They are the heavy ones",
          "Gypsum board in its own bags. It crumbles and coats everything if it shares a sack with rubble",
          "Wood offcuts, door frames and skirting stacked or tied, not thrown on top of tile dust",
          "Metal, such as studs and frames, kept together so it isn't buried",
          "Paint tins, solvents and adhesives kept out entirely. We can't take those in a debris load",
        ],
      },
      {
        type: "p",
        text: "If you suspect asbestos in an older ceiling or floor, stop and speak to a specialist. It is not ordinary rubble, and it cannot travel in these bags.",
      },
      {
        type: "p",
        text: "Our [renovation debris removal](/services/construction-debris-removal) collects bagged rubble, tiles, gypsum, old cabinets and similar offcuts from homes and small offices. Heavy demolition and a site full of loose rubble are a different job. We don't place skips. The choice between a skip and a hand-loaded truck is in our [skip and truck comparison](/blog/skip-hire-vs-junk-removal-dubai).",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take loose rubble?" },
      {
        type: "p",
        text: "In a tower, bag it before we arrive. Loose rubble spills, and most buildings will not let it through the lift. On a villa driveway, show the loose pile in the photos. We can quote to bag it on site and then load it. A large loose volume, with no space to bag it, is when a skip from a company that supplies one is the better fit.",
      },
      { type: "h3", text: "How many bags fit a visit?" },
      {
        type: "p",
        text: "As many as the photos show and the truck can take. Count them, or send a wide shot of the stack, rather than guessing \"about ten\". If you add bags on the day, we agree any change to the price before they are loaded.",
      },
      { type: "h3", text: "Can the bags go in the building skip or the bin?" },
      {
        type: "p",
        text: "No, unless building management has given you a skip that is explicitly for your renovation and still has room. Household bins and the chute are not for tiles and plaster. Bagged debris waits in the flat for a collection that takes it away.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Circular No. 12-10-1 of 2023 on sorting construction waste",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/12-10-1.pdf",
      },
      {
        label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
      },
    ],
  },
  {
    slug: "ac-unit-disposal-dubai",
    title: "AC disposal in Dubai: after the technician removes it",
    description:
      "AC disposal in Dubai after the technician takes the unit down: what happens to the gas, the indoor and outdoor pieces, and how to book the collection.",
    date: "2026-12-03",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "AC disposal in Dubai starts after an AC technician has recovered the refrigerant and taken the unit off the wall or out of the window. We collect the pieces once they are down. We don't unbolt a split system, and we don't cut the pipes.",
      },
      {
        type: "p",
        text: "That split is the whole job. The technician handles the gas and the disconnection. A removal crew carries the indoor unit, the outdoor compressor and any loose covers that are already on the ground. If either piece is still fixed in place, it isn't ready.",
      },
      {
        type: "callout",
        title: "Only once it's on the ground",
        body: "Send a photo of each piece where it sits now, on WhatsApp, and say whether it is still on the wall. We reply with a fixed price for units that are already down. You pay after the collection.",
      },
      { type: "h2", text: "Why the AC technician comes first" },
      {
        type: "p",
        text: "A split system is two boxes joined by copper pipes that hold refrigerant under pressure. Taking it off the wall means closing those pipes down, recovering the gas, and then disconnecting the power and the drain. That is air-conditioning work, not a furniture carry.",
      },
      {
        type: "p",
        text: "Book the technician before you book the collection. Ask them to leave both pieces somewhere they can be lifted, not hanging on a bracket or sitting on a roof you can't reach. In villa areas such as Mirdif, Jumeirah and Al Rashidiya, the outdoor unit is often on a side wall, a roof slab or a bracket above head height.",
      },
      { type: "h3", text: "Refrigerant handling" },
      {
        type: "p",
        text: "Dubai's green building rules say the venting or direct discharge of any refrigerant during equipment maintenance is prohibited, and that recovery, reclamation, recycling and reuse must be practised. That is regulation 701.05 of Al Sa'fat, the Dubai Green Building System. Cutting a charged pipe to make the unit easier to carry releases the gas. Don't do it, and don't ask a removal crew to do it.",
      },
      {
        type: "p",
        text: "The same idea applies to a window unit that still has a sealed cooling circuit. If it slides out in one piece, leave that circuit closed, the way you would leave a fridge whole. If the pipes have to be opened to get it out of the wall, that is the technician's step, done with recovery equipment, before anyone treats it as junk.",
      },
      {
        type: "p",
        text: "Companies that handle waste refrigerants, or equipment that still contains them, need consent from the authority before disposal. A household replacing one or two units doesn't run that process. You hire a technician who already works to those rules, then you arrange for the empty casings to be taken away.",
      },
      { type: "h2", text: "Indoor units, outdoor units and pipework" },
      {
        type: "p",
        text: "Count the pieces before you send photos. A single split is usually one indoor head and one outdoor compressor. A villa often has several. Each pair is its own weight.",
      },
      {
        type: "ul",
        items: [
          "The indoor head is lighter, but it is wide and it leaks condensate if it wasn't drained. Stand it so the drain side can drip onto a tray, not onto wood floors",
          "The outdoor compressor is the heavy part. Once it is off the bracket it is an awkward box of metal, not something to roll down stairs on its side if the pipes are still open",
          "Copper lines, trunking and the bracket can stay on the wall. Removing those is part of the technician's make-good, or a separate handyman job. We take what is already detached",
          "A window unit is one box. Don't drill the coils to 'let the gas out'",
        ],
      },
      {
        type: "p",
        text: "In [Mirdif](/areas/mirdif), outdoor compressors from long-lived villas are a common extra on a clear-out. Photograph each one on the ground, and say if any is still mounted. A unit left on a roof is not a collection we can make from the driveway.",
      },
      { type: "h2", text: "Scrap value and recycling" },
      {
        type: "p",
        text: "An old condenser looks like free copper. Cutting it open to strip the metal is how the gas gets vented, and it leaves a sharp, oily mess that is harder to carry than the whole unit. Leave it intact.",
      },
      {
        type: "p",
        text: "We don't buy scrap, and we don't pay you for the metal. [Appliance removal](/services/appliance-removal) collects the dismounted unit and directs it towards recycling where that is possible, the same way as a fridge or a washing machine. If the clear-out also includes televisions, computers and cables, those are [e-waste](/services/e-waste-removal), and they can be listed in the same photos so they aren't mixed into a bag of general rubbish.",
      },
      {
        type: "p",
        text: "A working unit that someone else will reuse is a different path. Only offer it if the technician says the gas system is intact and you are comfortable passing it on. A unit that was cut off the wall without recovery is not a gift.",
      },
      { type: "h2", text: "Booking a collection for dismounted units" },
      {
        type: "p",
        text: "Wait until the technician has finished, then photograph what is actually leaving. A picture of the unit still on the wall is not a picture of the job we can do.",
      },
      {
        type: "ul",
        items: [
          "One photo of each indoor head and each outdoor compressor, on the floor or the ground",
          "How many there are, and whether any were left on a roof or a high bracket",
          "The floor, the stairs, and where a truck can stop. Villa gates in Mirdif and Jumeirah are usually a driveway load. An apartment needs the lift or the stair",
          "Whether power is already isolated. We don't disconnect a live outdoor unit",
          "The day the space has to be clear, if a new unit is being fitted into the same spot",
        ],
      },
      {
        type: "p",
        text: "The price is fixed from those photos before we start. Same-day collection is sometimes possible when a slot is free. It isn't guaranteed, so if the technician is coming in the morning and the new unit in the afternoon, book the collection ahead rather than hoping for a gap.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will a junk crew take an AC off the wall?" },
      {
        type: "p",
        text: "No. Removing a split system from the wall, and recovering the refrigerant, is work for an AC technician. We collect the indoor and outdoor pieces after they have been taken down and left where they can be carried. If a photo shows the unit still mounted, we'll say so before anyone is booked.",
      },
      { type: "h3", text: "Can the old unit and the new installation happen the same day?" },
      {
        type: "p",
        text: "Often, if the technician finishes first and the pieces are down before we arrive. Tell both of us the times. We don't wait all day for a disconnection, and we don't stand the new unit aside while we hunt for a compressor that is still on the roof.",
      },
      { type: "h3", text: "Is a window unit the same as a split?" },
      {
        type: "p",
        text: "Not quite. A window unit is one sealed box. If it comes out without opening the pipes, treat it like a fridge: don't cut into it. If it has to be disconnected from pipework, the technician does that first. Either way, we carry it once it is out of the opening.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Al Sa'fat, Dubai Green Building System, 2nd edition (January 2023), regulation 701.05",
        url: "https://dmpmedia.dm.gov.ae/uploads/2023/01/Al-Safat-%E2%80%93-Dubai-Green-Building-System-2nd-editionJan2023.pdf",
      },
      {
        label: "UAE Ministry of Climate Change and Environment: Decree No. 138 of 2023 on hydrofluorocarbons",
        url: "https://www.moccae.gov.ae/en/media-center/news/15/5/2023/ministry-of-climate-change-and-environment-issues-a-ministerial-decree-on-the-regulation-of-hydroflu",
      },
    ],
  },
  {
    slug: "junk-removal-truck-load-size-guide",
    title: "Junk removal truck load size: quarter, half or full?",
    description:
      "Junk removal truck load size in Dubai: single item, quarter, half and full truck, judged by volume. The price still comes from a photo.",
    date: "2026-12-03",
    readMinutes: 5,
    tag: "Pricing",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Junk removal truck load size is a way to picture volume before you ask for a price. We use four sizes, from a single item up to a full truck. None of them is a published fare. The quote is still fixed from photos of what you actually have.",
      },
      {
        type: "p",
        text: "Use the sizes to see whether you are clearing a corner or a flat. Then send the pictures. What the price includes, and what can change it, is on our [pricing page](/pricing). This guide does not list any amounts in dirhams.",
      },
      {
        type: "callout",
        title: "The photo beats the label",
        body: "Send a wide photo of everything that's going, on WhatsApp, with the floor and the access. We reply with a fixed price for that load, whether it sits neatly in one of these sizes or falls between them.",
      },
      { type: "h2", text: "The four load sizes" },
      {
        type: "p",
        text: "These are the same four sizes shown on the pricing page. They describe space on the truck, not a menu of fees.",
      },
      {
        type: "ul",
        items: [
          "Single item: one bulky piece, such as a sofa, a fridge or a mattress",
          "Quarter truck: a small room's worth, such as a bed, a wardrobe and a few boxes",
          "Half truck: a one-bedroom's worth, such as a living room set, appliances and bags",
          "Full truck: a two-bedroom's worth or more, such as a flat clearance or a garage emptied",
        ],
      },
      {
        type: "p",
        text: "A name is a starting point. Two sofas are not a single item, and a 'small room' of marble tables is not the same as a small room of empty boxes. If you're unsure, don't pick a size and hope. The pictures decide.",
      },
      { type: "h2", text: "Visual examples by room" },
      {
        type: "p",
        text: "Match the room to the list, then look at what's actually in it. These are typical shapes, not a promise that your flat will land on the same line.",
      },
      {
        type: "ul",
        items: [
          "A studio or a spare room in International City, with a bed, a small wardrobe and some bags, is often around a quarter truck",
          "A one-bedroom in JVC, with a sofa, a dining set, appliances and the boxes from the move, is often around half a truck",
          "A two-bedroom flat, or a garage in Dubai Hills Estate that has filled over years, is often a full truck, and sometimes more than one trip",
          "One sofa, one mattress or one fridge, and nothing else, stays a single item even if the room around it is large",
        ],
      },
      {
        type: "p",
        text: "Stairs, a missing lift and a long carry don't change the name of the size. They change the work. Say the floor when you send the photos. How to photograph a load so the size is obvious is in our guide to [a quote from one photo](/blog/junk-removal-quote-from-photo).",
      },
      { type: "h2", text: "Weight vs volume: soil, rubble and books" },
      {
        type: "p",
        text: "Volume is how much of the truck the pile fills. Weight is how hard it is to lift and how the disposal of that material works. A few bags can look like a quarter of a room and still be a heavy job.",
      },
      {
        type: "ul",
        items: [
          "Books, tiles, soil and marble take more effort than their outline suggests",
          "Bags of clothes and empty cardboard fill space and weigh little",
          "A stack of rubble bags can use the truck's strength before it uses the truck's length",
          "A light sofa and a stone table top can look similar in a photo and load very differently. Name the material",
        ],
      },
      {
        type: "p",
        text: "The pricing page is where weight, access and timing sit next to volume. We don't repeat a price list here, because the site doesn't publish one. If you want to bring the quote down by sending less, the practical steps are in our guide to [lowering a junk removal quote](/blog/how-junk-removal-is-priced-in-dubai).",
      },
      { type: "h2", text: "Combining jobs to use space well" },
      {
        type: "p",
        text: "Empty space on a truck you've already booked is the easiest thing to waste. If a second pile is in the same building, or next door, put it in the same photos and ask whether it fits this visit.",
      },
      {
        type: "ul",
        items: [
          "Boxes and foam from a move, added to the furniture that is already going",
          "A landlord with two flats in the same block: each flat photographed on its own, collected on one route when the timing works",
          "A neighbour's single mattress, if both of you are ready at the same time and both loads were in the quote",
          "Don't hold a handover open on the chance of filling the truck. Book the size you can see today",
        ],
      },
      {
        type: "p",
        text: "Adding items on the day is fine only if there's room and you agree the change before they're loaded. Our [junk collection](/services/junk-removal) is priced from what was shown, not from a size you hoped to grow into.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "What if my load is between sizes?" },
      {
        type: "p",
        text: "Send the photos and we price that pile. You don't have to round yourself up to the next name, and we don't force a half truck of things into a quarter because a list said so. If it's more than one truck, we'll say that before you book, not after the first load leaves.",
      },
      { type: "h3", text: "Does a single heavy item count as a full truck?" },
      {
        type: "p",
        text: "No. One sofa is a single item even if it takes two people on the stairs. A single item that is unusually heavy, such as a safe or a stone top, should be named in the message so the crew and the price match it. It still isn't a flat clearance.",
      },
      { type: "h3", text: "Can I reserve a full truck and fill it on the day?" },
      {
        type: "p",
        text: "Book what you can show. If more appears, we look at it before it goes on. A full truck that arrives to a half-empty room is just the smaller job, priced from the photos you send now, not from space you might find later.",
      },
    ],
  },
  {
    slug: "bed-bug-furniture-disposal-dubai",
    title: "Bed bug furniture disposal in Dubai: before and after",
    description:
      "Bed bug furniture disposal in Dubai: what to do with an infested sofa or frame, how to time it with pest control, and why the mattress is a separate choice.",
    date: "2026-12-04",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "sofa-removal",
    blocks: [
      {
        type: "p",
        text: "Bed bug furniture disposal in Dubai means deciding what can stay and be treated, and what has to leave, then moving a sofa or a frame without spreading the problem through the building. A mattress is a separate decision, covered in our guide to [getting rid of an old mattress](/blog/how-to-dispose-of-a-mattress-in-dubai).",
      },
      {
        type: "p",
        text: "Don't give an infested sofa or frame to anyone else, and don't leave it by the bins. Tell us before you book. Infested pieces are not reused. We don't treat the room, and we don't certify that the furniture is clear.",
      },
      {
        type: "callout",
        title: "Say it in the first message",
        body: "Send a photo of the sofa or frame on WhatsApp and say you are dealing with bed bugs. We reply with a fixed price only for a collection we can actually do. You pay after the job.",
      },
      { type: "h2", text: "Keep, treat or throw away?" },
      {
        type: "p",
        text: "A pest-control company should tell you whether a particular sofa is worth treating in place. That is their job, not ours. As a rule of thumb for the move, not as treatment advice:",
      },
      {
        type: "ul",
        items: [
          "A sofa you want to keep needs their plan, in the flat, before anyone carries it into a new home",
          "A sofa you are already replacing should leave. Treating it and then throwing it away wastes the visit",
          "A bare metal or simple wooden frame is easier to deal with than a soft, deep sofa. Still tell the crew",
          "Cushions, throws and bed linen that have been on the sofa should not go into a shared laundry chute loose",
        ],
      },
      {
        type: "p",
        text: "If you are unsure, ask the pest-control company before you book a collection. Taking the wrong piece out, or leaving the wrong piece in, is how the problem follows you.",
      },
      { type: "h2", text: "Sequencing with pest control" },
      {
        type: "p",
        text: "Ask them whether the sofa should leave before they treat the room or after. Don't guess. Some visits need the furniture out so they can reach the skirting and the bed base. Others want nothing moved until the treatment is done.",
      },
      {
        type: "p",
        text: "Book the collection for the time they give you, not for a gap you hope will appear. In a tower, that also means the service lift. In International City, Al Nahda and Muhaisnah, many blocks are walk-ups or have small lifts, so a wrapped sofa on the stairs needs a clear slot and enough people.",
      },
      {
        type: "p",
        text: "Same-day collection is sometimes possible when a slot is free. It isn't guaranteed. If the pest-control visit is on a fixed morning, book the furniture the day before or the day after, once you know which they want.",
      },
      { type: "h2", text: "Wrapping and sealing before it leaves the flat" },
      {
        type: "p",
        text: "Anything soft that is leaving should be sealed before it reaches a shared corridor. A loose cushion on an open sofa sheds as it turns a landing.",
      },
      {
        type: "ol",
        items: [
          "Clear a space in the room so the sofa can be wrapped where it sits, not in the hallway",
          "Cover it fully in plastic sheeting or a mattress bag large enough for the whole piece, including the feet",
          "Tape the seams. A gap at the bottom undoes the point",
          "Don't sit on it, don't shake it, and don't carry the cushions separately and unwrapped",
          "Put the wrapped piece straight onto the truck. Don't park it in the lobby",
        ],
      },
      { type: "h3", text: "Why it protects neighbours" },
      {
        type: "p",
        text: "The corridor, the lift and the stair are shared. An unwrapped sofa dragged through them is how the next flat gets the same problem. Wrapping is for that carry, not a treatment. It does not make the sofa safe to sell.",
      },
      {
        type: "p",
        text: "For a mattress, [mattress removal](/services/mattress-removal) includes wrapping when you say so beforehand. This page is the sofa and the frame. A bed frame that comes apart is covered in our [bed frame guide](/blog/bed-frame-disposal-dubai). Tell them it is infested before you book that too.",
      },
      { type: "h2", text: "Telling the building and the crew" },
      {
        type: "p",
        text: "Your building may want to know before a large item moves through the lift. Ask management what they require. You don't have to post a notice that names the problem in the lobby. You do have to stop the piece sitting unwrapped in a common area.",
      },
      {
        type: "p",
        text: "Tell the crew in the first message, not at the door. We need to know before we agree the job, because we will not carry infested furniture through a building as if it were an ordinary sofa, and we will not pass it on. If we collect it, it is for disposal.",
      },
      {
        type: "p",
        text: "Our [sofa removal](/services/sofa-removal) crew dismantles and carries sofas that are ready to leave. The price is fixed from the photos. Quotes are free, and you pay after the work.",
      },
      { type: "h2", text: "Sofas, frames and soft furnishings" },
      {
        type: "p",
        text: "Different pieces need different handling. None of them should be offered to a buyer, a charity or the next tenant.",
      },
      {
        type: "ul",
        items: [
          "A fabric sofa or an L-shape: wrap it whole if it will fit the stair, or separate the sections only inside the room and wrap each one",
          "Loose cushions and covers: bag and tape them. Don't add them to a charity pile",
          "A sofa bed: fold it shut before wrapping, so the mechanism can't open on the stairs",
          "A wooden or metal frame: take it apart in the room if that is how it leaves, bag the fixings, and don't assume bare wood is automatically clear",
          "Curtains and a headboard upholstered in fabric: treat them as soft furnishings, not as empty décor",
        ],
      },
      {
        type: "p",
        text: "A new sofa should not arrive until the pest-control company says the room is ready. Otherwise you are wrapping the replacement next.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can infested items be donated?" },
      {
        type: "p",
        text: "No. Don't donate, sell or leave an infested sofa, frame or set of cushions for someone else. That includes 'free to collect' posts. Disposal is the route once you have decided not to keep it.",
      },
      { type: "h3", text: "Should I throw it out before the pest control visit?" },
      {
        type: "p",
        text: "Ask them. They set the order. Book the collection for the day they specify, and keep the piece wrapped and inside the flat until the crew is at the door.",
      },
      { type: "h3", text: "Will you treat the sofa or the room?" },
      {
        type: "p",
        text: "No. Speak to a licensed pest-control company for treatment. We move furniture. We don't spray, fumigate or tell you that a piece is safe to keep.",
      },
    ],
  },
  {
    slug: "restaurant-equipment-disposal-dubai",
    title: "Restaurant equipment disposal in Dubai: café clear-outs",
    description:
      "Restaurant equipment disposal in Dubai for a café clear-out: what to sell, what a technician must disconnect, and why oil and grease are not a junk load.",
    date: "2026-12-04",
    readMinutes: 5,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Restaurant equipment disposal in Dubai is a clear-out of what is already disconnected, empty and safe to carry: fridges that are unplugged and defrosted, shelving, chairs and the pieces a technician has taken off the gas and the water. It is not a strip of a live kitchen, and it is not a collection of waste oil.",
      },
      {
        type: "p",
        text: "Owners closing, refitting or handing back a café in Al Karama, Al Satwa, Jumeirah or Business Bay usually have three piles: equipment worth selling, equipment to return to a supplier, and the rest. Do that split before you book a crew.",
      },
      {
        type: "callout",
        title: "Photograph the kitchen as it is",
        body: "Send a wide photo of the equipment that is ready to go, on WhatsApp, and say what is still connected to gas or water. We reply with a fixed price for the disconnected load. You pay after the job.",
      },
      { type: "h2", text: "Sell, return to supplier, or remove" },
      {
        type: "p",
        text: "A working combi oven or a clean stainless bench can be worth more to another kitchen than it is as scrap. A tired undercounter fridge often is not. Decide before the last day of trade, because a handover date does not wait for a buyer.",
      },
      {
        type: "ul",
        items: [
          "Sell or pass on only what is clean, working and not required back by the landlord's inventory",
          "Return leased machines, coffee equipment and gas cylinders to the company that supplied them. A cylinder is not a junk item",
          "List what the fitter is taking, so it is not still in the photos when we price the rest",
          "If a buyer misses their collection, don't hold the unit open. Add the leftovers to the clearance",
        ],
      },
      {
        type: "p",
        text: "We don't buy equipment, and we don't broker a sale. Once you have decided a piece is waste, it can go on the collection list.",
      },
      { type: "h2", text: "Disconnecting gas and plumbed equipment" },
      {
        type: "p",
        text: "Gas hobs, ovens and any line that is still live have to be disconnected and capped by a technician before we touch them. We don't do that work. The same applies to water, drainage and hardwired power. A home kitchen follows the same boundary, which is set out in our guide to [old kitchen removal](/blog/old-kitchen-removal-dubai).",
      },
      {
        type: "ul",
        items: [
          "Ask the technician to finish before the collection day, not during it",
          "Leave a note of what was capped, so the crew isn't guessing at a valve",
          "A cold room or a large fridge that is still plumbed or still full of food is not ready",
          "An extractor that is still fixed into the ceiling is fit-out. The contractor takes that down. We collect it once it is on the floor",
        ],
      },
      {
        type: "p",
        text: "In [Al Karama](/areas/al-karama), many kitchens sit under flats and the load leaves by a narrow stair or a busy pavement. An early slot, after the gas work is done and before the street fills, is easier than a lunchtime carry.",
      },
      { type: "h2", text: "Used cooking oil and grease: not junk removal" },
      {
        type: "p",
        text: "Used cooking oil, a full grease trap and loose liquid fat do not belong in a mixed junk load, in a drain, or in the café bins. We can't take hazardous waste, and bulk oil and grease sit in that group along with chemicals and fuel.",
      },
      {
        type: "p",
        text: "Ask the supplier who delivered the oil whether they take the used oil back. If they don't, ask Dubai Municipality on 800900 where commercial cooking oil from your kitchen should go. Don't hide containers inside a crate of chairs so they leave with the furniture.",
      },
      {
        type: "p",
        text: "An empty, cold fryer that has been drained and disconnected is equipment. A fryer that is still full is not. Drain it through the proper route first, then photograph it.",
      },
      { type: "h2", text: "Furniture and décor" },
      {
        type: "p",
        text: "The dining room is often more volume than the kitchen: chairs, tables, a counter that isn't bolted down, menu boards and a stack of broken crockery.",
      },
      {
        type: "ul",
        items: [
          "Loose chairs and tables can go in one visit with the disconnected equipment",
          "A counter, banquette or bar that is fixed to the floor is fit-out. The contractor strips it. We take the pieces afterwards",
          "Crockery and glass: box anything broken so it isn't loose in a sack of chairs",
          "Fridges and freezers that are unplugged, empty and defrosted can go with [appliance removal](/services/appliance-removal) in the same clear-out. Say if a door is glass",
          "Don't leave the pile on the pavement while you wait for the truck. Keep it inside until the vehicle is there",
        ],
      },
      {
        type: "p",
        text: "Our [junk collection](/services/junk-removal) carries that mixed load from the unit, including upper floors. The price is fixed from the photos of what is actually ready. Same-day is sometimes possible when a slot is free. It isn't guaranteed if the keys go back on a set morning.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you take a commercial fridge?" },
      {
        type: "p",
        text: "Yes, once it is unplugged, empty and defrosted, and it is not still connected to water or drainage. A unit that is still running, still full, or built into a cold room needs the technician or the contractor first. Tell us the size. A double-door stainless fridge is heavier than a domestic one.",
      },
      { type: "h3", text: "Can the clear-out happen after closing, the same night?" },
      {
        type: "p",
        text: "Only inside our hours: we finish by 10pm and start at 7am, or 9am on Friday. Many cafés want the work after the last service. Book that evening in advance, and only once the gas and the oil are already dealt with. We don't work through the night.",
      },
      { type: "h3", text: "Who takes the gas cylinders?" },
      {
        type: "p",
        text: "The supplier. We don't collect gas cylinders, full or empty. Have them picked up before the furniture crew arrives, so they aren't left in a corner of an otherwise clear unit.",
      },
    ],
  },
  {
    slug: "where-to-drop-off-used-appliances-dubai",
    title: "Where to drop off used appliances in Dubai",
    description:
      "Where to drop off used appliances in Dubai: what you can carry in yourself, the ACE point at Festival Plaza, and when a collection is simpler.",
    date: "2026-12-05",
    readMinutes: 6,
    tag: "Recycling",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Where to drop off used appliances in Dubai depends on whether you can lift the item into a car. A kettle, a toaster or a small microwave can go to a shop drop-off. A fridge, a washer or an AC unit that is still in the kitchen usually needs a collection, because most people cannot carry it, and some drop-off points are not set up for it.",
      },
      {
        type: "p",
        text: "This page is about appliances and small kitchen electricals. Televisions, laptops and cables are in our [e-waste guide](/blog/e-waste-disposal-dubai). Loose batteries are a different stream again, and they should not be tossed into the same box as a broken toaster.",
      },
      {
        type: "callout",
        title: "Too heavy for the boot?",
        body: "Send a photo on WhatsApp of the appliance where it sits, with your floor and whether it is still connected. We reply with a fixed price and collect it from the room. You pay after the job.",
      },
      { type: "h2", text: "Small vs large appliances: what you can drop off yourself" },
      {
        type: "p",
        text: "If you can carry it down the stairs and put it in a car without a second person, a drop-off is realistic. If you cannot, the trip is the wrong tool.",
      },
      {
        type: "ul",
        items: [
          "Usually portable: kettles, toasters, irons, blenders, small microwaves and similar kitchen electricals, once they are unplugged and empty",
          "Usually not a casual drop-off: fridges, freezers, washing machines, dryers, cookers and split AC units. They are heavy, and a fridge or AC still has refrigerant in a sealed circuit",
          "Don't cut pipes or coils to make a large appliance smaller. That releases gas. Our guide to [disposing of a fridge](/blog/how-to-dispose-of-a-fridge-in-dubai) covers why it should travel whole",
          "Empty food, water and loose parts first. A washer should be drained. A fridge should be defrosted if anyone is going to move it",
        ],
      },
      { type: "h2", text: "Retailer drop-off and take-back points" },
      {
        type: "p",
        text: "Dubai Festival Plaza's own page says ACE, on the ground floor at Festival Plaza in Jebel Ali, offers a free drop-off for batteries, except nickel-cadmium, and for home and kitchen appliances. The page describes the scheme as run with Green Land Recycling. It does not publish a list of sizes, so ask the store before you drive over with anything you cannot easily lift.",
      },
      {
        type: "p",
        text: "That page is the mall's, and retailer schemes change. Check with ACE on the day, including opening hours. The mall's general hours are not a promise that the drop-off desk is staffed. Jebel Ali is the published location. Al Barsha and Dubai Festival City are not named on that page, so don't assume another branch takes a fridge.",
      },
      {
        type: "p",
        text: "If you are buying a replacement, ask that shop whether it takes the old one away before you pay. Some delivery teams do, sometimes for a fee, and some do not. A delivery slot is for the new machine. It is not automatically a disposal service.",
      },
      {
        type: "p",
        text: "Before you leave home with a small appliance, unplug it, empty it, and coil the cord so it cannot catch a car door. Put glass shelves and loose jugs in a separate box. A cracked microwave door should be taped. If you live in Al Barsha or Dubai Festival City, the published ACE appliance drop-off is still the Jebel Ali store, so the drive is part of the plan. If that trip is unrealistic, skip it and book a collection.",
      },
      { type: "h2", text: "Dubai Municipality recycling centres" },
      {
        type: "p",
        text: "Smart Sustainability Oasis stations are built for sorted household recyclables and small items, not for white goods. A kettle may fit a small e-waste slot. A washing machine will not, and leaving it beside the kiosk is dumping.",
      },
      {
        type: "p",
        text: "Where the stations are, and what they actually accept, is in our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide). Use one for a small electrical you can carry. Don't use one as a plan for a fridge.",
      },
      { type: "h2", text: "When a collection makes more sense" },
      {
        type: "p",
        text: "Book a crew when the appliance is large, upstairs, still connected, or part of a bigger clear-out. Our [appliance removal](/services/appliance-removal) carries fridges, washers, ovens and dismounted AC units from the room. Anything plumbed or on gas should be disconnected by a technician first. A split AC comes off the wall only after a technician has recovered the refrigerant.",
      },
      {
        type: "ul",
        items: [
          "You have no car, or no one to help you lift",
          "The building has stairs or a small lift, and the shop will not collect",
          "The fridge is not defrosted, or the washer is still plumbed in",
          "Several appliances are going at once, with furniture or boxes",
        ],
      },
      {
        type: "p",
        text: "The price is fixed from a photo before we start. Same-day collection is sometimes possible when a slot is free. It isn't guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do drop-off points take broken appliances?" },
      {
        type: "p",
        text: "The Festival Plaza page describes a recycling drop-off, not a repair desk, so a broken kettle or microwave is the sort of item it is aimed at. It does not say every fault and every size is accepted. Ask before you bring a leaking fridge or a unit that is still in one heavy piece. If they won't take it, book a collection rather than leaving it in the car park.",
      },
      { type: "h3", text: "Can I drop off a fridge?" },
      {
        type: "p",
        text: "Only if the store confirms it will take that fridge, and you can transport it without cutting the cooling pipes. If you cannot get it there safely, a collection from the kitchen is the straightforward route. Empty and defrost it first.",
      },
      { type: "h3", text: "What about the old batteries inside a remote or a tool?" },
      {
        type: "p",
        text: "Take them out if the cover opens without force. The Festival Plaza page says ACE accepts batteries except nickel-cadmium. Swollen lithium batteries are a different problem and should not go in a household bin or in a mixed bag of appliances. If you are unsure, ask the store before you hand them over.",
      },
    ],
    sources: [
      {
        label: "Dubai Festival Plaza: ACE free e-waste recycling at Festival Plaza, Jebel Ali",
        url: "https://www.dubaifestivalplaza.com/home/whats-on/offers/ace-offers-free-ewaste-recycling-in-dubai",
      },
    ],
  },
  {
    slug: "prepare-villa-for-sale-dubai-clearance",
    title: "How to prepare a villa for sale in Dubai: what to clear",
    description:
      "How to prepare a villa for sale in Dubai: what to clear before listing photos, from the garage and garden to the timing of the photographer.",
    date: "2026-12-05",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "To prepare a villa for sale in Dubai, clear what a buyer will see in the listing photos before the photographer arrives: crowded garages, tired garden furniture, roof clutter and rooms that read as storage. You are not emptying the house for a handover yet. You are making the villa legible.",
      },
      {
        type: "p",
        text: "Keep what you still use. Store what you will take to the next home if you have a place for it. Remove what will not survive another summer and will not help the photos. Our [villa clearance](/services/house-villa-clearance) takes that third pile from the rooms, the garage and the garden. We don't stage, and we don't sell the house.",
      },
      {
        type: "callout",
        title: "Clear the pile, leave the home",
        body: "Send photos of the garage, the garden and any room that has become storage, on WhatsApp. We reply with a fixed price for what is going. You pay after the job, and we send completion photos.",
      },
      { type: "h2", text: "What buyers notice in photos" },
      {
        type: "p",
        text: "Listing photos are wide. They show the corner you stopped seeing: a broken treadmill, stacked boxes, a stained majlis cushion, hoses on the roof. Buyers read clutter as work they will have to do.",
      },
      {
        type: "ul",
        items: [
          "Personal photos and paperwork in shot. Take them down before the camera, even if you are not moving yet",
          "A garage that will not fit a car. That is often the first extra photo an agent is asked for",
          "Garden furniture that has gone grey, and planters of dead plants along the boundary",
          "A maid's room or store that has become a second garage",
        ],
      },
      {
        type: "p",
        text: "You do not need an empty villa for a listing. You need rooms that look like rooms. A dining table with the chairs in place is fine. A dining table under a pile of school bags is not.",
      },
      { type: "h2", text: "Clear, store or stage: a decision list" },
      {
        type: "p",
        text: "Walk once with three labels, before anyone quotes you for painting or photography.",
      },
      {
        type: "ol",
        items: [
          "Clear: broken, stained, duplicated or unused for a year, and anything that blocks a path or a view",
          "Store: things you will move with, if you have a cupboard or an off-site store that is not the garage you want to show",
          "Keep in place: furniture that shows how the room is used, if it is clean and it fits",
        ],
      },
      {
        type: "p",
        text: "Staging, in the sense of hiring furniture for empty rooms, is a different trade. We don't do it. If a room is over-full, removing pieces is the step that helps. If a room is already empty because you have moved out, don't fill it again for our sake.",
      },
      {
        type: "p",
        text: "In Arabian Ranches, Palm Jumeirah and Jumeirah Golf Estates, the outside is part of the listing: the front elevation, the pool and the side passage. A tidy living room does not cancel a side yard of broken plastic and old timber.",
      },
      { type: "h2", text: "Garage, garden and roof" },
      {
        type: "p",
        text: "These three are where pre-sale clearances actually happen. The reception rooms are usually already presentable.",
      },
      {
        type: "ul",
        items: [
          "Garage: old paint, bicycles, spare tiles, a second fridge and boxes from the move you made years ago. Paint, fuel and gas cylinders are not a mixed load. Keep them out and ask where those should go",
          "Garden: faded sofas, a trampoline nobody uses, dead plants and palm fronds. Fronds and cuttings are [garden waste](/services/garden-waste-removal), and they should be bundled rather than left on the lawn for the photographer",
          "Roof: satellite dishes you no longer use, broken water tanks, stored tiles and outdoor units that a technician has already taken down. We don't unbolt a live AC",
          "Pool deck: torn covers, rusted ladders and stacks of chemicals. Pool chemicals stay out of the junk pile",
        ],
      },
      {
        type: "p",
        text: "On [Palm Jumeirah](/areas/palm-jumeirah), access can mean a narrow garden path and a community gate. On [Arabian Ranches](/areas/arabian-ranches), the garage and the side yard are often the whole job. Tell us which, and send a photo of the gate if a truck has to wait off the street.",
      },
      { type: "h2", text: "Timeline relative to the photographer" },
      {
        type: "p",
        text: "Do the clearance before the photo day, not on the morning of it. A crew in the garden while the photographer wants the pool is how both jobs run long.",
      },
      {
        type: "ol",
        items: [
          "Walk the villa and mark what goes, including the rooms guests don't see",
          "Book the collection at least a day before the shoot, earlier if the pile is a full garage",
          "Leave time to sweep and to put back the few pieces you are keeping in the right rooms",
          "Then book the photographer. If the date is already fixed, book us for the day before, not the same hour",
        ],
      },
      {
        type: "p",
        text: "Same-day collection is sometimes possible when a slot is free. It isn't guaranteed, so don't stake the listing date on it.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Should I clear before or after the agent valuation?" },
      {
        type: "p",
        text: "A valuation can happen with normal life still in the house. Listing photos should not. If the garage or garden would dominate what the agent sees, clear those before the valuation. If the rooms are simply lived-in, you can wait until you have a photo date, then clear the pile a day or two before.",
      },
      { type: "h3", text: "Do I have to empty the villa to sell it?" },
      {
        type: "p",
        text: "No. Emptying is for handover, after you have sold and you are leaving. For the listing, remove what makes the villa look smaller or neglected, and leave furniture that shows the rooms. A full clearance can wait until you have a moving date.",
      },
      { type: "h3", text: "Can you clear the garden and leave the house?" },
      {
        type: "p",
        text: "Yes. Say so in the photos. We take the garden furniture, cuttings and roof clutter you mark, and we leave the rooms you are still using. Point out what stays so it is not loaded.",
      },
    ],
  },
  {
    slug: "downsizing-villa-to-apartment-dubai",
    title: "Downsizing in Dubai: from a villa to an apartment",
    description:
      "Downsizing in Dubai from a villa to an apartment: measure the new home first, decide what stays, and time the clearance with the move.",
    date: "2026-12-06",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "Downsizing in Dubai, from a villa to an apartment, starts with the new floor plan, not with a skip full of regrets. Measure the rooms, the lift and the doors you are moving into, then decide what still fits. Everything else is a sell, a gift, a donation or a clearance.",
      },
      {
        type: "p",
        text: "This is not a plan for emptying a villa room by room on handover day. That checklist is separate. Here the question is what you keep when the next home is smaller. Families in Al Safa, Arabian Ranches and Emirates Living hit the same gap: the villa absorbed a majlis, a garden set and a spare room, and the apartment will not.",
      },
      {
        type: "callout",
        title: "Price only what is not moving",
        body: "Send photos of the surplus, on WhatsApp, once you know what the movers are taking. We reply with a fixed price for that pile. You pay after the job.",
      },
      { type: "h2", text: "Measure the new home first" },
      {
        type: "p",
        text: "Get the apartment's floor plan, or walk it with a tape, before you label a single sofa. Note the room sizes, the balcony, and whether there is a store. Then measure the path in: the building door, the lift cabin and the tightest turn.",
      },
      {
        type: "ul",
        items: [
          "A king bed and two bedside tables often fill a Dubai apartment bedroom on their own",
          "A majlis set that ran along a villa wall rarely fits a narrower living room",
          "Outdoor sofas, a trampoline and a second dining set have nowhere to go if the balcony is small",
          "Wardrobes you built for the villa may be deeper than the new bedroom allows",
        ],
      },
      {
        type: "p",
        text: "If a piece does not fit the room or the lift, it is not coming, however fond of it you are. Write that down before the movers quote you for transporting it.",
      },
      { type: "h2", text: "Keep, sell, gift, donate or clear" },
      {
        type: "p",
        text: "Work one room at a time so the decision stays about that room, not about the whole life you lived in the villa. For each piece, pick one outcome.",
      },
      {
        type: "ol",
        items: [
          "Keep: it fits the new plan, you use it, and it will go through the lift",
          "Sell: it is clean, working and worth a buyer's time. Stop when the moving date is close",
          "Gift: a specific person has agreed to take it, and they have a date",
          "Donate: a charity will actually accept it. Our guide to [donating furniture in Dubai](/blog/donate-furniture-dubai) covers what is usually taken",
          "Clear: broken, duplicated, or simply too big. That is the pile we collect",
        ],
      },
      {
        type: "p",
        text: "The villa clearance checklist is for when the whole property has to be empty. Use it later, if you still need it, at [villa clearance, room by room](/blog/villa-clearance-checklist-dubai). Downsizing leaves you living in the villa until the movers come, so don't strip the kitchen you are still cooking in.",
      },
      { type: "h2", text: "Sentimental items and family decisions" },
      {
        type: "p",
        text: "The hard pieces are not the broken chairs. They are the dining table the family grew up with, the books, and the boxes in the maid's room that nobody has opened. Decide those before a crew is standing in the driveway.",
      },
      {
        type: "ul",
        items: [
          "One person should have the last say, or the morning becomes a debate",
          "Photographs, documents and jewellery come out of drawers before anything is cleared",
          "If two relatives want the same piece, that is a family question. We won't choose",
          "A piece you might regret can go to storage you already have. Don't rent a store the same size as the villa you are leaving",
        ],
      },
      {
        type: "p",
        text: "In [Al Safa](/areas/al-safa), and in older family villas in Arabian Ranches and Emirates Living, the surplus is often a generation of furniture, not one bad sofa. Give yourselves more than a weekend if that is the case.",
      },
      { type: "h2", text: "Timing the clearance with the move" },
      {
        type: "p",
        text: "The movers should take what you are keeping. We take what you are not. If both happen on the same day, the movers go first, or you tag the two piles so nothing you meant to keep is loaded onto our truck.",
      },
      {
        type: "ol",
        items: [
          "Finish the keep list at least a week before the move",
          "Sell and donate with a cut-off two or three days before, so leftovers are still in the house",
          "Book the clearance for after the movers, or for the same day with the surplus already grouped",
          "A full villa that is also being emptied, not just downsized, is often about a day, and longer if it is very full. A surplus-only job is whatever the photos show",
        ],
      },
      {
        type: "p",
        text: "Our [villa clearance](/services/house-villa-clearance) carries the surplus from any floor, the garage and the garden. The price is fixed from the photos. Same-day is sometimes possible when a slot is free. It isn't guaranteed if your movers are already booked.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "How long does a villa clearance take?" },
      {
        type: "p",
        text: "A whole villa is often about a day, and a very full one can take longer. Downsizing is not always a whole villa. If you are keeping most of the furniture, the job is the surplus, and the quote will say how long that pile takes. Send photos of only what is going.",
      },
      { type: "h3", text: "Can the clearance happen after we have moved?" },
      {
        type: "p",
        text: "Yes, if someone can open the villa and knows what stays for the landlord or the next owner. Tell us before the day. Completion photos are sent when it is done. We don't decide which of your things were sentimental.",
      },
      { type: "h3", text: "What usually does not fit the apartment?" },
      {
        type: "p",
        text: "Garden furniture, a second dining table, oversized wardrobes, spare mattresses and a majlis that was built for a long wall. Measure before you pay to move them. If they fail the tape, they belong on the clearance list.",
      },
    ],
  },
  {
    slug: "what-happens-to-junk-after-collection-dubai",
    title: "What happens to junk after collection in Dubai?",
    description:
      "What happens to junk after collection: reuse where a piece allows it, recycling when that is practical, and proper disposal for the rest.",
    date: "2026-12-06",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "What happens to junk after collection depends on the piece. Usable furniture is set aside for reuse where its condition allows it. Material that can be recycled is separated when the load makes that practical. The rest is taken for disposal through proper channels. Nothing from our trucks is dumped on open ground or beside a community bin.",
      },
      {
        type: "p",
        text: "We can't give you a percentage, and we won't name a single yard that every item reaches. A clean table and a broken, wet sofa do not have the same next step. The [about page](/about) states the same limit in one line: reuse and recycle where we can, and proper disposal for the rest.",
      },
      {
        type: "callout",
        title: "Tell us if a piece should be reused",
        body: "Say so on WhatsApp with the photo, before the day. If it is clean and usable, we'll try to keep it out of the disposal pile. If it is broken, stained or infested, we'll tell you it can't be passed on.",
      },
      { type: "h2", text: "Sorting: reuse, recycling, disposal" },
      {
        type: "p",
        text: "Sorting happens as far as the load allows. It is not a promise that every screw is graded.",
      },
      {
        type: "ul",
        items: [
          "Reuse: furniture and appliances that are clean, working and safe for someone else to have. We try to pass those on rather than treat them as waste",
          "Recycling: materials that can actually be recycled from that load, such as metal from a frame or cardboard that is still dry, separated when it is practical to do so",
          "Disposal: the rest, through proper channels. That includes what is broken, soaked, contaminated or simply not recyclable in any scheme we can use",
        ],
      },
      {
        type: "p",
        text: "Our [junk collection](/services/junk-removal) is the visit that starts this. The crew carries the items, sweeps up, and the sort follows. You don't have to pre-sort a whole house for us to come. Separating obvious groups helps, and that is covered below.",
      },
      {
        type: "p",
        text: "Proper disposal means the load does not end on a verge, in a vacant plot, or beside a community bin. Law No. 18 of 2024 prohibits disposing of waste in public places. Beyond that, the exact site depends on the material. We do not publish one destination for every sofa, bag and appliance.",
      },
      { type: "h2", text: "Where e-waste goes in Dubai" },
      {
        type: "p",
        text: "Electronics should not ride in a bag with food waste and then be called recycled. Public routes exist, and they are not the same as a furniture truck.",
      },
      {
        type: "ul",
        items: [
          "Small items, cables and household batteries can go to a Smart Sustainability Oasis when they fit the slot. Locations and limits are in our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide)",
          "Enviroserve runs The Recycling Hub in Dubai Industrial City for electronic and specialised waste. Check its current terms before you take a load there. Our [e-waste guide](/blog/e-waste-disposal-dubai) explains that option",
          "A television, a computer or a printer in a clearance should be named in the photos so it is not buried under sofa cushions",
        ],
      },
      {
        type: "p",
        text: "We do not claim that every electronic item we collect is delivered to one named plant. If you need a particular facility, use the public drop-off and check it yourself. If you need the item carried out of a tower, book the collection and say that it is e-waste.",
      },
      { type: "h2", text: "Why some items can't be reused" },
      {
        type: "p",
        text: "Reuse fails for ordinary reasons. Passing those pieces on would hand the problem to someone else.",
      },
      {
        type: "ul",
        items: [
          "Broken frames, soaked chipboard and upholstery that is torn or heavily stained",
          "Anything infested. That furniture is not reused, and it should be declared before we arrive",
          "Mattresses that are soiled. Some mattresses can be recycled depending on condition and materials. Soiled or infested ones normally go for disposal",
          "Hazardous leftovers: paint in bulk, chemicals, gas cylinders, fuel and medical waste. Those are not part of a mixed load at all",
        ],
      },
      {
        type: "p",
        text: "A piece you hoped would be reused might not be, once we see it. We'll say so. Hope is not a condition report.",
      },
      { type: "h2", text: "How you can help: separate and describe" },
      {
        type: "p",
        text: "You don't need to run a sorting line. A few distinctions change what we can do.",
      },
      {
        type: "ol",
        items: [
          "Point out what must be reused if it is clean enough, and what must not be passed on",
          "Keep paint, chemicals and gas cylinders out of the pile and tell us they are there",
          "Bag small electronics and cables together, rather than inside a black sack of clothes",
          "Leave items that are wet or infested apart from anything you want considered for reuse",
          "Say what a heavy bag contains. Tiles and books are not the same as cushions",
        ],
      },
      {
        type: "p",
        text: "Completion photos show the space after we leave. They are not a certificate of where each item went.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do you give recycling certificates?" },
      {
        type: "p",
        text: "No. We don't issue recycling certificates or a manifest of weights. If a building or a company requires that paperwork, you need a collector who provides it. We will say so before you book, rather than imply that a photo of an empty room is the same document.",
      },
      { type: "h3", text: "Does everything get recycled?" },
      {
        type: "p",
        text: "No. Reuse and recycling happen where the piece and the load allow it. The rest is disposed of through proper channels. Anyone who promises that a mixed house clearance is fully recycled is describing a result we cannot show you.",
      },
      { type: "h3", text: "Can I ask you to keep one item for reuse?" },
      {
        type: "p",
        text: "Yes. Name it in the photos. If it is clean and usable, we'll try to pass it on. If it isn't, we'll tell you, and it will be disposed of with the rest rather than given to someone who didn't ask for a broken piece.",
      },
    ],
    sources: [
      {
        label: "Dubai Industrial City: Enviroserve's recycling plant",
        url: "https://dubaiindustrialcity.ae/media/press-release/enviroserve-launches-world-largest-integrated-e-waste-and-specialised-recycling-plant",
      },
      {
        label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
      },
    ],
  },
  {
    slug: "treadmill-disposal-dubai",
    title: "Treadmill disposal in Dubai: getting rid of a home gym",
    description:
      "Treadmill disposal in Dubai: fold or dismantle it, decide if it is worth selling, deal with weights and benches, and book a lift or gate.",
    date: "2026-12-08",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Treadmill disposal in Dubai usually comes down to two people, a folded or part-dismantled frame and a booked lift. A working machine in good condition may be worth selling first. A broken or dated one is a bulky item, and it is collected like one.",
      },
      {
        type: "p",
        text: "This guide is for the home gym that has turned into a clothes rail: the treadmill in the spare room, the multi-gym in the garage, the bench and plates on the balcony. It covers what makes them awkward, what to do before collection, and when a sale is worth the effort.",
      },
      {
        type: "callout",
        title: "Send the model plate with the photo",
        body: "On WhatsApp, send a photo of the machine, its model plate and the route out. We reply with a fixed price before anything is booked, and you pay after the job.",
      },
      { type: "h2", text: "Why treadmills and multi-gyms are awkward" },
      {
        type: "p",
        text: "A treadmill is not just heavy. It is heavy in an awkward shape, with the weight sitting low in the motor housing and a long deck that does not bend round a corner. A multi-gym is the opposite problem: lots of parts, cables and a weight stack, bolted into one tall frame.",
      },
      { type: "h3", text: "Weight, motor and folding frames" },
      {
        type: "ul",
        items: [
          "The motor end is the heavy end. It is the part that scrapes a lift wall or a stair edge if it is carried badly",
          "Folding treadmills fold up, not smaller. Folded, they are taller and often still do not fit a small lift cabin standing up",
          "Non-folding commercial-style machines are longer and heavier, and usually need the console and rails taken off",
          "Multi-gyms, cable towers and power racks come apart. The weight stack comes out first, plate by plate",
          "Ellipticals and exercise bikes have flywheels that make them far heavier than they look",
        ],
      },
      {
        type: "p",
        text: "In [Dubai Sports City](/areas/dubai-sports-city) towers, the usual problem is a compact lift. In villas in Al Furjan or Jumeirah Golf Estates, it is a machine that was assembled in an upstairs room and never meant to come down the stairs.",
      },
      { type: "h2", text: "Before collection: unplug, fold, dismantle" },
      {
        type: "p",
        text: "You do not have to take the machine apart. Doing a little beforehand makes the job quicker and the quote more accurate.",
      },
      {
        type: "ol",
        items: [
          "Unplug it and leave it unplugged for the day. Take out the safety key and put it somewhere you will not lose it if you are selling",
          "Fold it if it folds, and engage the locking pin or latch. If the latch is broken, say so, because a deck that drops open on the stairs is a hazard",
          "Photograph the model plate, usually near the motor cover or on the frame. That tells us the size and weight before we arrive",
          "If you still have the manual or the tools that came with it, leave them out. Bolts on gym equipment are often a size nobody has in a kitchen drawer",
          "Clear the route: shoes, mats, boxes and anything stored on or under the deck",
          "Book the service lift in a tower, or tell the gate in a gated community, as you would for any large item",
        ],
      },
      {
        type: "p",
        text: "Our crews dismantle what needs dismantling, carry from any floor and sweep up. If a machine cannot come apart without damage, we will say so from the photos, and we will not promise it will fit a lift it clearly does not.",
      },
      { type: "h2", text: "Is it worth selling?" },
      {
        type: "p",
        text: "Sometimes. Fitness equipment has a second-hand market, but it is the newer, working, well-known pieces that sell. A ten-year-old treadmill with a slipping belt mostly does not.",
      },
      {
        type: "ul",
        items: [
          "Worth listing: a working machine from a known brand, clean, with the safety key and a recent photo of it running",
          "Worth listing: adjustable dumbbells, kettlebells and plates in good condition. They hold value and are easy to hand over",
          "Usually not worth it: a treadmill with motor, belt or console faults, a rusted bench, or a multi-gym missing parts",
          "Not worth it on a deadline: anything a buyer has to dismantle and carry from a tower themselves. Many will not turn up",
        ],
      },
      {
        type: "p",
        text: "If you do list it, give the sale a cut-off date. Our guide to [selling used furniture in Dubai](/blog/sell-used-furniture-dubai) explains where to list and when a sale stops being worth the effort. The same judgement applies to gym kit.",
      },
      { type: "h2", text: "Weights, plates and benches" },
      {
        type: "p",
        text: "Free weights are small but dense. A box of plates can weigh more than the sofa beside it. Bags tear, and cardboard boxes collapse when they are lifted.",
      },
      {
        type: "ul",
        items: [
          "Group the weights in one place, on the floor, not in a single sack",
          "Tell us roughly how much there is, by plate size or total weight if you know it",
          "Take plates off the bar and the bench before the crew arrives, if you can",
          "Rubber floor tiles and mats can go too. Stack them and say how many there are",
          "Resistance bands, skipping ropes and yoga mats go with the general load",
        ],
      },
      {
        type: "p",
        text: "If the weights are worth keeping or selling, set them aside and label them. Anything not on the keep list is treated as part of the collection.",
      },
      { type: "h2", text: "Booking a removal in a tower or villa" },
      {
        type: "p",
        text: "A treadmill is a standard [junk collection](/services/junk-removal) job, often alongside other items. Most of the planning is access.",
      },
      {
        type: "ul",
        items: [
          "Towers: book the service lift with building management, and check whether a contractor pass or move-out permit is needed. Our guide to a [junk pickup from a Dubai tower](/blog/junk-pickup-from-a-dubai-tower) covers lifts and loading bays",
          "No lift, or a lift that is too small: tell us the floor and the stair width. Two people can carry most machines down several flights, part-dismantled",
          "Villas: say which floor the machine is on and whether it has to pass a turn in the staircase. Garage gyms are usually the easiest job",
          "Gated communities: give the gate the vehicle details if they ask for them",
        ],
      },
      {
        type: "p",
        text: "The price depends on the size of the machine, the access and what else is going. Our [pricing page](/pricing) explains how a quote is built. Same-day collection is sometimes possible when a slot is free. It is never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a treadmill e-waste?" },
      {
        type: "p",
        text: "It has a motor, a control board and a console, so treat it as electrical equipment, not as plain scrap. Small electricals and cables go to the routes in our [e-waste guide](/blog/e-waste-disposal-dubai). A whole treadmill is a bulky item, so most people book a collection rather than try to take it to a drop-off point themselves.",
      },
      { type: "h3", text: "Can you take a treadmill that does not fold?" },
      {
        type: "p",
        text: "Yes, in most cases. Non-folding machines usually need the console and handrails removed so the deck can be carried on its side. Send photos of the machine and the route so we can say beforehand whether it will fit the lift.",
      },
      { type: "h3", text: "Should I remove the safety key?" },
      {
        type: "p",
        text: "If you are selling or giving the machine away, keep the key with it, because a buyer needs it to run the treadmill. If it is being disposed of, the key does not matter, but unplug the machine before the crew arrives.",
      },
    ],
  },
  {
    slug: "estate-clearance-dubai",
    title: "Deceased estate clearance in Dubai: a gentle guide",
    description:
      "A gentle, practical guide to deceased estate clearance in Dubai: confirm authority first, find papers and keepsakes, decide together, then clear.",
    date: "2026-12-08",
    readMinutes: 7,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "Deceased estate clearance in Dubai should start with authority and documents, not with furniture. Confirm who is entitled to deal with the home and its contents, find the papers and keepsakes, and agree as a family what stays. Only then is anything cleared.",
      },
      {
        type: "p",
        text: "If you are reading this after losing someone, we are sorry. This guide is practical and short on purpose. It does not give legal advice, and it will not rush you. Most of these steps can wait until you are ready.",
      },
      {
        type: "callout",
        title: "No pressure to book",
        body: "If it helps to know the cost, send photos on WhatsApp whenever you are ready. We reply with a fixed price. Nothing is booked until you say so, and payment is after the job.",
      },
      { type: "h2", text: "Before anything moves: legal authority and documents" },
      {
        type: "p",
        text: "Contents of a home can be part of an estate. Before you sell, give away or clear anything, check who has the right to do it. That depends on the will, where it was registered, the person's circumstances and the court handling the estate. It is a question for the court or a lawyer, not for a clearance company.",
      },
      {
        type: "ul",
        items: [
          "If the will was registered with the DIFC Courts' Wills Service, the DIFC Courts publish their probate process and the forms an executor uses",
          "If there is a will registered elsewhere, or no will, ask the court dealing with the estate, or a lawyer in the UAE, what authority is needed",
          "If the home was rented, speak to the landlord or agent early. They will want to know the timeline, and you will want to know theirs",
          "If the home was owned, ask the lawyer or court what can be done with the property and its contents while the estate is settled",
        ],
      },
      {
        type: "p",
        text: "We do not decide who is entitled to instruct a clearance, and we cannot advise on inheritance. If more than one person has a say, it is better that they agree in writing before the day than that a crew finds out at the door.",
      },
      { type: "h2", text: "Finding papers, valuables and keepsakes" },
      {
        type: "p",
        text: "Search the home yourselves, or have someone you trust do it, before any clearance. People keep important things in unexpected places, and a clearance is the wrong time to find them.",
      },
      {
        type: "ul",
        items: [
          "Passports, Emirates ID, residence papers, bank cards and chequebooks",
          "Title deeds, tenancy contracts, insurance policies, car documents and any letters from banks or courts",
          "Jewellery, watches, cash and keys, including keys to cars, safes and storage units",
          "Phones, laptops and tablets. They may hold photos and accounts the family needs, so keep them, even if they look old",
          "Photographs, letters, prayer books, certificates and anything handwritten",
        ],
      },
      {
        type: "p",
        text: "Check inside drawers, coat pockets, handbags, suitcases, books, the backs of wardrobes and the tops of cupboards. In older villas in [Jumeirah](/areas/jumeirah), [Al Garhoud](/areas/al-garhoud) and Al Barsha, check the maid's room, the outdoor store and the garage too. Boxes there are often decades old.",
      },
      {
        type: "p",
        text: "Before the clearance, agree with us what should happen if the crew comes across anything that looks personal or valuable. The simplest instruction is to set it aside for the family rather than load it.",
      },
      { type: "h2", text: "Deciding with family members" },
      {
        type: "p",
        text: "Families are often in different countries, on different timelines, and feel differently about the same things. A few simple arrangements prevent most of the hard moments.",
      },
      {
        type: "ol",
        items: [
          "Agree who makes the final decision on the day. Others can contribute, but one person answers the crew's questions",
          "Share photos of each room, so relatives abroad can say what they would like to keep",
          "Give people a clear date to claim items. After that date, anything unclaimed is cleared, donated or sold",
          "Mark items to keep with stickers or tape, and keep a written list as well",
          "If two people want the same piece, leave it out of the clearance until they agree. That is the family's decision, not ours",
        ],
      },
      {
        type: "p",
        text: "If no one can be in Dubai, a relative or agent here can give access while the rest of the family follows by phone. Our guide to [clearing a Dubai property from abroad](/blog/clear-dubai-property-from-abroad) covers keys, building permits and photos of the finished job.",
      },
      { type: "h2", text: "Donation, sale and respectful clearance" },
      {
        type: "p",
        text: "Many families want the person's things to be used again rather than thrown away. Clothes, books and furniture in good condition can be donated, given to friends or sold.",
      },
      {
        type: "ul",
        items: [
          "Donation: charities accept some items and not others. Our guide to [donating furniture in Dubai](/blog/donate-furniture-dubai) explains what is usually accepted and how to arrange it",
          "Sale: valuable pieces, such as antiques, art or jewellery, deserve a proper valuation rather than a quick listing",
          "Friends and community: neighbours, colleagues and the person's place of worship may welcome some things, especially books and clothes",
          "Clearance: what remains is collected and taken away",
        ],
      },
      {
        type: "p",
        text: "For what remains, our [house and villa clearance](/services/house-villa-clearance) covers every room, the garage and the garden. The crew carries from any floor and sweeps up. Usable items are passed on where their condition allows, and the rest is disposed of properly. Nothing is dumped.",
      },
      {
        type: "p",
        text: "You do not have to be there. When the clearance is finished, we send photos of the empty rooms. Payment is after the job, by whatever method is easiest for you, agreed when you accept the quote, including from abroad.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can the clearance happen while family is abroad?" },
      {
        type: "p",
        text: "Yes. Someone in Dubai, such as a relative, a friend or an agent, needs to let the crew in and know what is staying. The family agrees the scope and the price by photos or a video call, and receives photos of the rooms when the work is done.",
      },
      { type: "h3", text: "How soon should a loved one's home be cleared?" },
      {
        type: "p",
        text: "There is no right time. A tenancy end date, a sale or a landlord's timeline may set a deadline. Otherwise, it is better to take the time to search properly and agree as a family than to clear in a hurry and regret it.",
      },
      { type: "h3", text: "Can we clear part of the home and leave the rest?" },
      {
        type: "p",
        text: "Yes. Many families clear in stages: first the things nobody wants, and later the rooms that are harder to face. Tell us what is included in each visit, and we quote for that alone.",
      },
    ],
    sources: [
      {
        label: "DIFC Courts: probate process for wills registered with the DIFC Courts Wills Service",
        url: "https://www.difccourts.ae/difc-courts/services/probate/probate-process",
      },
      {
        label: "DIFC Courts: Wills Service FAQs",
        url: "https://difccourts.ae/about/faq/wills-faq",
      },
    ],
  },
  {
    slug: "balcony-junk-removal-dubai",
    title: "Balcony junk removal in Dubai towers: what can stay",
    description:
      "Balcony junk removal in Dubai towers: what building rules allow outside, how to clear dead plants and broken furniture, and getting it to the lift.",
    date: "2026-12-09",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Balcony junk removal in a Dubai tower is mostly about what your building allows outside and how the clutter gets back through the flat to the service lift. Furniture made for outdoor use and a few healthy plants usually stay. Boxes, broken appliances, old mattresses and dead pots should go.",
      },
      {
        type: "p",
        text: "A balcony is the easiest place to put something you have not decided about. In a tower, it is also the most visible. This guide covers why that matters, what usually comes off a balcony, and how to get it out without dragging soil through the living room.",
      },
      {
        type: "callout",
        title: "Photograph it from inside the flat",
        body: "Send a photo of the balcony and one of the route to the front door on WhatsApp. We reply with a fixed price, and you pay after the job.",
      },
      { type: "h2", text: "Why balcony clutter becomes a problem" },
      {
        type: "p",
        text: "Three things make a cluttered balcony more than an eyesore in a tower: the rules, the view from outside and safety.",
      },
      {
        type: "ul",
        items: [
          "Rules: Dubai's public hygiene penalty schedule, Executive Council Resolution No. 14 of 2015, lists a fine of AED 500 for leaving goods on a balcony in a way that spoils the appearance of the city. Dubai's waste rules were updated by Law No. 18 of 2024, so check the current amounts",
          "Building rules: many towers add their own limits on what can be kept, hung or stored outside. Your owners' association or building management has the version that applies to you",
          "Wind: light items, flattened boxes and plastic chairs can blow off a high balcony. On a windy day that is a danger to people below",
          "Water and drains: soil, leaves and rotting cardboard block the balcony drain. Water then pools against the door or runs to the flat below",
          "Inspection: a landlord's move-out check includes the balcony. Our guide to the [security deposit in Dubai](/blog/security-deposit-dubai-move-out-items) covers what tenants are often charged for",
        ],
      },
      {
        type: "p",
        text: "We are not the authority on your building's rules. If you are unsure whether something can stay, ask building management before you buy a storage box for it.",
      },
      { type: "h2", text: "Typical balcony junk and how to clear it" },
      {
        type: "p",
        text: "In [Dubai Marina](/areas/dubai-marina) and the towers around it, the pile tends to be the same few things, left there one at a time over a couple of years.",
      },
      {
        type: "ul",
        items: [
          "Moving boxes kept \"just in case\" until the sun made them brittle",
          "A broken drying rack, a rusty barbecue or a cracked plastic table",
          "An old mattress or a sofa cushion put out to air and never brought back",
          "A dead fan, a heater or a small appliance waiting to be repaired",
          "Bikes, scooters and children's toys that have outgrown the flat",
          "Leftover tiles, paint tins or offcuts from a renovation",
        ],
      },
      {
        type: "p",
        text: "Most of this is an ordinary [junk collection](/services/junk-removal). Two exceptions: paint, chemicals and gas cylinders are hazardous and stay out of a mixed load, and renovation leftovers in quantity are debris, not junk. Tell us what is there so we can say which is which.",
      },
      {
        type: "p",
        text: "If the balcony furniture is still sound, sell or give it away first. If it has cracked in the sun or rusted in the sea air, it is part of the clear-out.",
      },
      { type: "h2", text: "Dead plants, pots and soil" },
      {
        type: "p",
        text: "Plants are the part of a balcony clear-out that makes the most mess. A dead palm in a large pot can weigh more than a chair, and a split bag of soil spreads across a floor in seconds.",
      },
      {
        type: "ol",
        items: [
          "Let pots dry out for a few days before the collection. Wet soil is heavier and drips",
          "Pull out dead plants and bag them separately from the soil",
          "Tip loose soil into strong bags, half full, and tie them. Full bags of soil are too heavy to carry safely",
          "Stack empty pots inside each other. Say if any are ceramic or stone, because those are heavy",
          "Leave a dust sheet or old towel by the balcony door for the route through the flat",
        ],
      },
      {
        type: "p",
        text: "Do not tip soil or plant waste into the balcony drain or over the edge. Both cause problems for neighbours below, and the second can be dangerous.",
      },
      { type: "h2", text: "Getting it through the flat and lift" },
      {
        type: "p",
        text: "Everything on a tower balcony has to come back through the living room, along the corridor and down in a lift. That is the real job, more than the loading.",
      },
      {
        type: "ul",
        items: [
          "Book the service lift with reception or building management, and ask whether a contractor pass is needed",
          "Measure anything large against the balcony door. If it went out through a sliding door, it should come back the same way, but check before the day",
          "Clear a path from the balcony door to the front door, and move rugs that soil can be walked into",
          "Never lower anything from a balcony on a rope. It is dangerous, and buildings will not allow it",
        ],
      },
      {
        type: "p",
        text: "In [Motor City](/areas/motor-city) and other mid-rise communities, the lift is often smaller than in a Marina tower. Send photos so we can tell you beforehand if a piece has to come apart to fit. Crews carry from any floor and sweep up after themselves, the balcony included.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I store items on my balcony in Dubai?" },
      {
        type: "p",
        text: "Outdoor furniture and plants in good order are normally fine. Storing boxes, appliances or goods in a way that spoils the building's appearance can lead to a fine, and many towers set stricter rules of their own. Check with your building management.",
      },
      { type: "h3", text: "Can you clear only the balcony?" },
      {
        type: "p",
        text: "Yes. A balcony on its own is a common small job. The price depends on what is there and the access, so photos of the balcony and the route out are enough for a quote.",
      },
      { type: "h3", text: "Do you take soil and plant pots?" },
      {
        type: "p",
        text: "Yes, if the soil is bagged and the pots are emptied or stacked. Say roughly how many bags and pots there are, because soil is heavy and it changes what a load holds.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015 (public hygiene violations and penalties)", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "dubai-business-waste-rules",
    title: "Commercial waste rules in Dubai for small companies",
    description:
      "Commercial waste rules in Dubai for small companies: what Law No. 18 of 2024 expects, sorting waste, choosing a collector and one-off clear-outs.",
    date: "2026-12-09",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "Commercial waste rules in Dubai make a business responsible for its own waste, from where it is produced to where it is disposed of. In practice, a small company should sort its waste, use collectors and transporters who are authorised for that type of waste, and never leave anything outside the designated places.",
      },
      {
        type: "p",
        text: "This is a summary for owners and office managers, not legal advice. The rules change, and the details depend on your activity and your licence. The sources at the end of this guide are where to check the current text.",
      },
      {
        type: "callout",
        title: "One-off clear-out, not a bin contract",
        body: "For old furniture, IT and a one-off office clear-out, send photos on WhatsApp. We reply with a fixed price. Routine daily or weekly waste collection is a different service, covered below.",
      },
      { type: "h2", text: "The legal framework: Law No. 18 of 2024" },
      {
        type: "p",
        text: "Dubai's main waste law is Law No. 18 of 2024 Regulating Waste Management. Administrative Resolution No. 34 of 2026 regulates waste management under it. Older penalty schedules, such as Executive Council Resolution No. 14 of 2015, are still published on the Dubai Legislation Portal.",
      },
      {
        type: "ul",
        items: [
          "No one may dump, discard or otherwise dispose of waste in public places or in places other than those designated for it. Vacant plots count as public places",
          "A waste producer must transport the waste from its activities to disposal sites using authorised vehicles",
          "The law allows fines of up to AED 500,000, doubled for a repeat within a year, with the specific amounts set by resolution",
        ],
      },
      {
        type: "p",
        text: "For a small company, the practical meaning is simple. Your waste is your responsibility until it reaches a proper site, even if someone else carries it. Our guide to the [rules on dumping furniture next to a bin](/blog/dumping-furniture-next-to-bin-dubai-rules) lists the published penalty amounts.",
      },
      { type: "h2", text: "Sorting waste at your premises" },
      {
        type: "p",
        text: "Dubai Municipality publishes a Waste Segregation Guide that asks waste to be separated at source. For an office, a shop or a small workshop, that starts with a few clear streams.",
      },
      {
        type: "ul",
        items: [
          "Recyclables: dry paper, cardboard, plastics and cans, kept clean and apart from food waste",
          "General waste: what cannot be recycled",
          "Electronic waste: computers, monitors, cables and printers, never in general bins",
          "Hazardous waste: chemicals, solvents, paint in quantity, used oil, batteries in quantity and anything with a hazard label",
        ],
      },
      {
        type: "p",
        text: "Check what bins your building or business centre provides. In a tower in [Business Bay](/areas/business-bay), the landlord usually runs the bin room and decides what goes where. In a standalone unit in Al Quoz, you may need to arrange collection yourself.",
      },
      { type: "h2", text: "Using approved collectors, and what to ask any provider" },
      {
        type: "p",
        text: "Dubai Municipality's services include a service for establishments' waste collection and transport and the approval of contracts with specialised companies, linked to issuing or renewing a trade or tourism licence. Ask the municipality or your licensing authority whether it applies to your activity.",
      },
      {
        type: "p",
        text: "For hazardous waste, the rules are stricter. The municipality's technical guidelines make the waste generator responsible for checking the transporter's credentials against its published list of approved hazardous waste transporters.",
      },
      {
        type: "ol",
        items: [
          "Which waste types does your licence or approval cover?",
          "Where does the waste go after collection, and is that a designated site?",
          "Can you show the approval for hazardous waste, if we have any?",
          "What paperwork do we get after each collection?",
          "What happens to electronic waste and to anything that holds data?",
        ],
      },
      {
        type: "p",
        text: "Keep the answers, the contract and any collection records together. If your landlord, auditor or the municipality asks how your waste is handled, that file is your answer.",
      },
      { type: "h2", text: "Bulky and one-off items vs routine waste" },
      {
        type: "p",
        text: "Routine waste is the daily or weekly bags and recycling. It needs a regular arrangement, usually through the building or a waste collection contract. One-off waste is different: old desks, chairs, filing cabinets, display units, a broken fridge or the contents of a store room.",
      },
      {
        type: "ul",
        items: [
          "One-off furniture and fittings: a clearance company that collects and takes the items for reuse, recycling or proper disposal",
          "Electronic equipment: wipe or remove storage first. Our guide to [IT asset disposal](/blog/it-asset-disposal-dubai) explains the steps",
          "Warehouse stock, pallets and racking: covered in our [warehouse clearance guide](/blog/warehouse-clearance-dubai)",
          "Renovation debris: tiles, plasterboard and rubble go through construction waste routes, not general bins",
        ],
      },
      {
        type: "p",
        text: "Our [office clearance](/services/office-clearance) is a one-off job. We collect furniture, fittings and mixed junk, carry from any floor and sweep up. Usable items are reused where possible, and the rest is disposed of properly. We do not issue waste manifests or recycling certificates, and we do not handle hazardous waste. If you need those, use a specialist.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do licence renewals require a waste contract?" },
      {
        type: "p",
        text: "It depends on your activity. Dubai Municipality lists a service for approving establishments' waste collection contracts in connection with issuing or renewing a trade or tourism licence. Ask the municipality or your licensing authority before renewal whether your business needs one.",
      },
      { type: "h3", text: "Can we put office furniture out with the building's bins?" },
      {
        type: "p",
        text: "No. Bulky items left beside bins count as waste left outside the designated place, and building management may charge to remove them. Book a collection instead.",
      },
      { type: "h3", text: "Who is responsible if a collector dumps our waste?" },
      {
        type: "p",
        text: "The law treats the producer as responsible for getting waste to a proper site through authorised transport. Choose a collector who can answer the questions above, and keep the records. If you are unsure of your position, ask a lawyer.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Administrative Resolution No. 34 of 2026 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Administrative%20Resolution%20No.%20%2834%29%20of%202026%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
      { label: "Dubai Municipality: services (establishments' waste collection contracts)", url: "https://www.dm.gov.ae/dubai-municipality-services/" },
      { label: "Dubai Municipality: Waste Segregation Guide", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Municipality: Technical Guidelines on Hazardous Waste Collection and Transport", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/22-Technical-Guidelines-on-Hazardous-Waste-Collection-Transport.pdf" },
      { label: "Dubai Municipality: approved hazardous waste transporters (July 2025)", url: "https://www.dm.gov.ae/wp-content/uploads/2025/07/Approved-Hazardous-Waste-Transporters-2025Jul17.pdf" },
    ],
  },
  {
    slug: "outdoor-furniture-disposal-dubai",
    title: "Outdoor furniture disposal in Dubai: sun and sea-air damage",
    description:
      "Outdoor furniture disposal in Dubai: how sun and sea air wreck rattan, metal and cushions, and when a set should be repaired or collected.",
    date: "2026-12-10",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Outdoor furniture disposal in Dubai is usually the end of a set that the sun, the sand and the sea air have already finished. Faded cushions, split rattan and pitted aluminium are not a repair job if the frame has gone soft or the welds have opened. If the frame is still sound, replace the fabric and keep it.",
      },
      {
        type: "p",
        text: "This is about the furniture itself. What a tower allows you to store on a balcony, and how mixed clutter gets to the lift, is in our guide to [balcony junk removal](/blog/balcony-junk-removal-dubai). A villa garden is a different carry: the set comes out through a side gate, not a passenger lift.",
      },
      {
        type: "callout",
        title: "Show the frame, not just the cushions",
        body: "Send a photo of the whole set and a close-up of any split frame or rust, on WhatsApp. We reply with a fixed price. You pay after we collect it.",
      },
      { type: "h2", text: "How Dubai's climate wears outdoor furniture" },
      {
        type: "p",
        text: "Three things do the damage, and they do not work at the same speed everywhere.",
      },
      {
        type: "ul",
        items: [
          "Sun: fabric fades and plastic weave goes brittle. A set that looked fine in October can crack when you sit on it in July",
          "Sand: grit works into hinges and into the weave, so folding chairs seize and synthetic rattan frays",
          "Sea air: on the coast, salt pits bare metal and stains cushions even when the furniture lives under a cover",
        ],
      },
      {
        type: "p",
        text: "On [Palm Jumeirah](/areas/palm-jumeirah) and in JBR, salt is the usual reason a two-year-old set is already finished. Around the lakes in [Emirates Living](/areas/emirates-living), and in Dubai Hills Estate, it is more often sun and irrigation spray on frames that were left out all summer.",
      },
      { type: "h2", text: "Repair, reuse or replace?" },
      {
        type: "p",
        text: "Look at the frame before you look at the cushions. Cushions are cheap to replace. A failed frame is the piece you are disposing of.",
      },
      {
        type: "ul",
        items: [
          "Keep it: the frame is solid, the weave is intact, and only the covers are faded. New covers are a furniture decision, not a clearance",
          "Pass it on: it is clean, stable and someone you know wants it. Don't leave it on the pavement as a gift",
          "Clear it: the weave has split, the welds have opened, the timber is soft, or the metal leaves rust on your hands",
        ],
      },
      {
        type: "p",
        text: "A set you would not sit on should not go to another home. That includes anything with a collapsed seat or a sharp broken end. A cover does not reverse that. Covers slow the fading. They do not fix a split weave or a joint that has already opened.",
      },
      { type: "h2", text: "Materials and what to do with each" },
      { type: "h3", text: "Rattan and synthetic weave" },
      {
        type: "p",
        text: "Natural rattan dries out and snaps. Synthetic weave lasts longer, then frays into sharp strands. If the strands are only loose at the edges, it can often be kept. If the seat has opened, bag the loose strands so they don't trail through a doorway, and treat the chair as waste.",
      },
      { type: "h3", text: "Metal and aluminium" },
      {
        type: "p",
        text: "Aluminium frames pit and go white. Steel rusts at the joints. A light surface mark is not a reason to throw a set away. An open weld, a bent leg or a frame that rocks is. Metal can be recycled when it is separated from fabric and plastic weave. You don't have to strip it yourself. Say what the frame is made of when you send the photo.",
      },
      { type: "h3", text: "Cushions and parasols" },
      {
        type: "p",
        text: "Cushions are bulky and they hold sand and moisture. If they are only faded, wash them and reuse the covers. If they are torn, mouldy or soaked, bag them. They are not garden waste. A parasol with a sound pole and a rotten canopy can be split: keep or bin the fabric, and decide on the pole separately. Don't leave an open parasol where the wind can take it.",
      },
      { type: "h2", text: "Getting a set off a tower balcony" },
      {
        type: "p",
        text: "The furniture has to come back through the flat. Measure the balcony door and the lift before you assume a three-seat sofa will turn. Legs and loose arms come off inside the apartment, not in the corridor.",
      },
      {
        type: "p",
        text: "Building rules on what may stay outside are in the balcony guide. This part is only the carry. Book the service lift if the building wants one, and don't stage the set in the lobby. Our [furniture removal](/services/furniture-removal) crew dismantles what it needs to and carries it from the balcony. A villa set leaves by the garden gate. Tell us which you have.",
      },
      {
        type: "p",
        text: "Cushions and a rotten parasol can travel with the frames. Soil, dead plants and palm fronds are [garden waste](/services/garden-waste-removal), and they should be piled separately so they are not stuffed into the sofa.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can outdoor furniture go with garden waste?" },
      {
        type: "p",
        text: "The plants, soil and cuttings can. The chairs, the table and the cushions are furniture. If both are going, send one photo of each pile. We can take them in the same visit when the photos show both, but they are not the same material.",
      },
      { type: "h3", text: "Is sun-faded furniture worth selling?" },
      {
        type: "p",
        text: "Only if the frame is solid and the seats are safe. Faded covers alone are not a reason to scrap a set, and a split frame is not a bargain for someone else. If you are unsure, look at the joints. If they move when they should not, clear it.",
      },
      { type: "h3", text: "Can you collect from a beachfront villa the same day?" },
      {
        type: "p",
        text: "Sometimes, when a slot is free. It isn't guaranteed. If you are replacing the set before guests arrive, book the collection before the delivery, and say if the gate is narrow.",
      },
    ],
  },
  {
    slug: "soil-turf-removal-dubai",
    title: "Soil removal in Dubai: old sand and turf after landscaping",
    description:
      "Soil removal in Dubai after landscaping: how to bag sand and old turf so they can be carried, and why weight and access set the quote.",
    date: "2026-12-10",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "garden-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Soil removal in Dubai is a weight job, not a green-waste job. Old sand, a stripped lawn and the turf a landscaper has rolled up are heavier than a pile of cuttings that looks the same size. Bag them so they can be carried, keep them off the road, and show the amount in a photo before anyone prices the visit.",
      },
      {
        type: "p",
        text: "Grass, hedge cuttings and palm fronds are covered in our [garden waste guide](/blog/garden-waste-collection-dubai). This page is the spoil left after landscaping: soil, sand, stone and turf. We take those. The service prices them by weight and by how far the pile sits from the truck. What goes into a quote is on our [pricing page](/pricing). There is no dirham figure here.",
      },
      {
        type: "callout",
        title: "One wide photo of the pile",
        body: "Send a photo of the soil, sand or rolled turf on WhatsApp, and say how far it is from where a truck can stop. We reply with a fixed price. You pay after the load is gone.",
      },
      { type: "h2", text: "Why soil and sand are a heavy load" },
      {
        type: "p",
        text: "A wheelbarrow of dry sand looks modest and is already a two-person lift once it is in sacks. Wet soil, after irrigation or a rare rain, is heavier again. The volume on the truck is small. The effort is not.",
      },
      {
        type: "p",
        text: "That is why a photo of 'a bit of soil' is not enough. Stand back so the pile's width and height are clear, and put something familiar beside it, such as a spade or a planter. Say whether it is dry sand, wet planting soil, or mixed with stone.",
      },
      {
        type: "p",
        text: "Don't put soil or sand in a household bin. The bin splits, and the collection crew for household waste will often leave it. Don't dump it on a vacant plot or the verge. Keep it inside your boundary until it is loaded.",
      },
      { type: "h2", text: "Bagging soil, sand and stone" },
      {
        type: "p",
        text: "Loose soil cannot be carried cleanly through a side gate, a villa lobby or a lift. Strong sacks, not thin bin liners, are what make the job possible.",
      },
      {
        type: "ol",
        items: [
          "Use woven sacks. Double them if the only bags you have are light",
          "Fill each sack so one person can lift it. A sack you have to drag is too heavy, and it will split",
          "Stop well short of the top. Soil shifts and bursts a bag that looked fine when you tied it",
          "Keep stones and broken edging in separate sacks from fine sand, so a sharp edge does not cut the bag",
          "Stack the sacks in one place near the gate, on boards if the paving has to stay clean",
        ],
      },
      {
        type: "p",
        text: "If the pile is still loose when we arrive, say so in the photos. Bagging can be part of the visit when it is included in the price. A mountain of loose sand with nowhere to stack sacks needs to be seen before we agree a time.",
      },
      { type: "h2", text: "Natural turf and artificial grass" },
      {
        type: "p",
        text: "Natural turf that has been cut and rolled is heavy because of the soil in the roots. Leave it in rolls if the landscaper rolled it. Don't try to fold a wet roll into a small bag. A few rolls beside the gate are easier to load than a heap that has been kicked apart.",
      },
      {
        type: "p",
        text: "Artificial grass is different. It is a plastic mat with sand and rubber infill caught in it. Roll it, tape the roll so it does not unroll in the truck, and shake what sand you can onto a sheet first so you are not lifting the infill twice. It is bulky even when it looks thin. Tell us the approximate length of the roll.",
      },
      {
        type: "p",
        text: "We don't lay the new lawn, and we don't cut the old one out of the ground. The landscaper lifts it. We remove what they have already lifted.",
      },
      { type: "h2", text: "Coordinating with the landscaper" },
      {
        type: "p",
        text: "Book the collection for the day the landscaper finishes, or the morning after, so the spoil is not sitting across the drive while the new planting starts. Ask the landscaper whether taking the waste away is already in their price. If it is not, that is the gap we fill.",
      },
      {
        type: "ul",
        items: [
          "In [Arjan](/areas/arjan), landscaping waste often appears behind the podium, not on a villa lawn. Say whether the pile is at ground level or has to come down a ramp",
          "In Emirates Living and Dubai Hills Estate, the usual job is a villa side yard. A single pile by the gate is faster than three piles around the pool",
          "If the truck cannot enter the community at the time the landscaper finishes, agree a holding spot inside your plot, not on the shared road",
          "Palm fronds from the same job can go with the soil if they are bundled. They are not a substitute for bagging the sand",
        ],
      },
      {
        type: "p",
        text: "Our [garden waste removal](/services/garden-waste-removal) loads soil, sand, old turf, planters and the cuttings from the same tidy-up. Same-day is sometimes possible when a slot is free. It isn't guaranteed if the landscaper is already on site and the spoil is still in the ground.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you take soil from a roof terrace?" },
      {
        type: "p",
        text: "Yes, if it is bagged so it can be carried, and you tell us the floor and the route to the lift or the stairs. Loose soil in a roof planter is not a load we can tip into the corridor. Empty the planter into sacks first, or include that bagging in the photos so it is in the price. We don't leave soil in the lift.",
      },
      { type: "h3", text: "Can soil go in the garden waste bins?" },
      {
        type: "p",
        text: "No. Community bins and green-waste bags are for cuttings, not for sand and stone. A few litres of spent compost from a pot is not the same as a bed of soil. If you are unsure what your community collects, ask them, and keep the heavy material for a pickup.",
      },
      { type: "h3", text: "Do you remove the irrigation pipes as well?" },
      {
        type: "p",
        text: "We take pipes and edging that the landscaper has already lifted and stacked. We don't dig them out, and we don't cap a live irrigation line. That stays with the landscaper.",
      },
    ],
  },
  {
    slug: "hazardous-household-waste-dubai",
    title: "Hazardous waste disposal in Dubai: paint, chemicals, gas",
    description:
      "Hazardous waste disposal in Dubai for paint, chemicals and gas cylinders: what stays out of a junk load, and who to ask before you throw it out.",
    date: "2026-12-11",
    readMinutes: 5,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Hazardous waste disposal in Dubai, for the tins and cylinders in a garage, is not a junk-removal job. Paint, solvents, pesticides, fuel and gas cylinders stay out of a mixed load. The rest of the garage can still be cleared once those items are separated and you know where they should go.",
      },
      {
        type: "p",
        text: "The short version of what we cannot take is on our [questions page](/faq). This guide is where those items go instead, and how to store them until then. It is not a list of shop addresses we have not checked.",
      },
      {
        type: "callout",
        title: "Photograph the safe pile only",
        body: "Send a photo of the furniture and bags that are not hazardous, on WhatsApp, and say if paint or a cylinder is still in the room. We reply with a fixed price for what we can take. You pay after that job.",
      },
      { type: "h2", text: "What counts as hazardous at home" },
      {
        type: "p",
        text: "Dubai Municipality's waste classification guide treats several ordinary garage items as household hazardous waste. You do not need a laboratory to recognise them.",
      },
      {
        type: "ul",
        items: [
          "Used paints, thinners and solvents, including a tin that is almost empty",
          "Pesticide and chemical containers",
          "Fuel, engine oil and other vehicle fluids",
          "Gas cylinders, including LPG, and aerosols that are still pressurised",
          "Batteries, fluorescent tubes and other mercury bulbs. Batteries have their own route, in our [battery guide](/blog/where-to-dispose-batteries-in-dubai)",
          "Asbestos and medical waste, including needles. Those are not a household bag we will open and sort",
        ],
      },
      {
        type: "p",
        text: "A dried, empty cardboard box from a paint delivery is ordinary waste. The tin, if it still has paint or solvent in it, is not. When you are not sure, leave it out of the pile and ask. A label you cannot read is a reason to leave the container where it is.",
      },
      { type: "h2", text: "Why these can't go in a mixed junk load" },
      {
        type: "p",
        text: "They leak, they can ignite, and they contaminate everything they touch. A crew cannot put a cylinder or a tin of thinner on a truck with sofas and bags and call the load ordinary junk.",
      },
      {
        type: "p",
        text: "Hiding them in a black sack does not change that. Tell us they are there. We will leave them, and we will still collect the furniture, the boxes and the other items that are safe. Our [garage clearance guide](/blog/garage-clearance-dubai) is the place for sorting the rest of the room.",
      },
      {
        type: "p",
        text: "What can still go is the ordinary garage: shelves, a rusty bicycle, bags of clothes, a broken chair, cardboard. What stays is anything that can spill, burn or leak. If a sack feels wet or smells of solvent, do not add it to the photo as 'just bags'. Open it, or leave it out and say you have not checked it.",
      },
      { type: "h2", text: "Official and retailer routes" },
      {
        type: "p",
        text: "There is no single public counter we can send every tin to. The published routes depend on the material.",
      },
      {
        type: "ul",
        items: [
          "Paint and pesticide containers: Dubai Municipality's Waste Segregation Guide says the household should contact an approved hazardous-waste collection company. It does not list those tins as something for a Smart Sustainability Oasis slot",
          "Gas cylinders: return them to the supplier. They are listed among cylinders that are not ordinary recyclable metal. We do not collect them",
          "Used engine oil: the same segregation guide points used oil to used-oil collectors, not to the household bin",
          "Small electronics and ordinary household batteries: the Oasis network and the routes in the battery guide and our [e-waste guide](/blog/e-waste-disposal-dubai). A swollen battery is not a tin of paint, and it still does not go in the rubbish",
        ],
      },
      {
        type: "p",
        text: "For a few household tins, call Dubai Municipality on 800900 and ask what applies to the items and the amount you have. Arrangements change, and a phone call is better than a guessed address. A business with drums, not a shelf of leftover paint, is a different process: Dubai Municipality's hazardous-waste disposal guideline is written for licensed establishments and uses a waste-disposal permit. That is not the route for one garage.",
      },
      { type: "h2", text: "Storing safely until disposal" },
      {
        type: "p",
        text: "Until you have a destination, keep the items where they cannot spill onto the clearance pile.",
      },
      {
        type: "ul",
        items: [
          "Leave products in their own containers, lids tight, labels readable",
          "Do not mix leftovers to save space, and do not pour them down a drain or onto sand",
          "Stand cylinders upright, valves closed, out of the sun and away from the truck route",
          "Keep fuel away from chargers, power tools and anything that sparks",
          "In a villa garage in Mirdif or Arabian Ranches, that usually means one corner, not the pile by the door. In Al Quoz, a workshop shelf of chemicals is the business route, not a house clearance",
        ],
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take old paint?" },
      {
        type: "p",
        text: "No. Not a full tin, and not a stack of them. Dried empty cardboard packaging can go with ordinary waste. Liquid paint, thinner and solvent stay behind for a hazardous-waste route. If you are holding one almost-empty tin and are unsure, ask 800900 rather than hiding it in a bag.",
      },
      { type: "h3", text: "Can empty paint tins go in the bin?" },
      {
        type: "p",
        text: "Only if they are truly empty and dry, and your building allows them with household waste. A tin that still sloshes is not empty. Metal containers that held chemicals are listed separately from ordinary cans in the segregation guide. When in doubt, keep them with the paint.",
      },
      { type: "h3", text: "What if the cylinder belongs to the landlord?" },
      {
        type: "p",
        text: "Leave it. Do not put a landlord's cylinder on a clearance list. Ask them which supplier collects it. We will not take it to make the garage look empty.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), paint, pesticides and cylinders",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
      {
        label: "Dubai Municipality: Technical Guidelines No. 5, Waste Classification (household hazardous waste)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2022/01/Technical-Guidelines-no.5-Waste-Classification.pdf",
      },
      {
        label: "Dubai Municipality: Technical Guideline No. 8, Disposal of Hazardous Waste (November 2025), for business generators",
        url: "https://dmpmedia.dm.gov.ae/uploads/2025/11/Technical-Guideline-No-8-Hazardous-Waste-Disposal-November-2025.pdf",
      },
    ],
  },
  {
    slug: "holiday-home-furniture-replacement-dubai",
    title: "Holiday home furniture replacement in Dubai",
    description:
      "Holiday home furniture replacement in Dubai: when to swap sofas and mattresses between guests, and how to time removal with the next check-in.",
    date: "2026-12-11",
    readMinutes: 5,
    tag: "Moving",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Holiday home furniture replacement in Dubai is a short gap between guests, not a tenancy handover. You swap the sofa, the bed or the mattress that no longer survives another check-in, and the apartment has to be ready again the same day or the next. The old piece has to leave before the new one arrives.",
      },
      {
        type: "p",
        text: "This is not a long-let turnaround between tenants, and it is not a guide to clearing a home from overseas. Those are different jobs. Here the furniture is on a guest calendar, usually in a tower in JBR, Dubai Marina, Downtown Dubai or a short-stay flat in Al Garhoud.",
      },
      {
        type: "callout",
        title: "Book the gap, not the guess",
        body: "Send a photo of the piece that is going, on WhatsApp, with the floor, the lift and the hour the next guest arrives. We reply with a fixed price. You pay after the collection.",
      },
      { type: "h2", text: "Signs it is time to refresh" },
      {
        type: "p",
        text: "Replace what a guest will notice, not the whole apartment on a schedule nobody published.",
      },
      {
        type: "ul",
        items: [
          "A mattress that sags, smells, or is stained. There is no official guest-count we can cite for when a holiday-home mattress must be changed. Use condition",
          "A sofa with a torn arm or a cushion that will not recover. Covers can be washed. A failed frame cannot",
          "A dining set that wobbles, or outdoor chairs on a Marina balcony that the sun has split",
          "Anything with bed bugs. Do not pass that to the next guest. Say so before you book a collection",
        ],
      },
      {
        type: "p",
        text: "If the piece is still sound, keep it. A refresh is the tired item, not a new interior every month. On a four-hour gap between guests, one mattress is realistic. A sofa plus a bed plus a balcony set is not, unless the collection was booked before checkout and the building has already given you the lift.",
      },
      { type: "h2", text: "Coordinating removal with delivery and guest calendars" },
      {
        type: "p",
        text: "The old furniture has to be out before the new delivery, and both have to finish before the cleaner and the guest. One service lift cannot hold two crews and a housekeeping trolley in the same half hour.",
      },
      {
        type: "ol",
        items: [
          "Look at the calendar first. The empty window is after checkout and before the next check-in",
          "Book the collection at the start of that window, not at the end",
          "Book the new delivery after the collection, with time to place it and for the apartment to be cleaned",
          "If the window is only a few hours, say so. A single mattress is a different job from a sofa and a bed on the same morning",
        ],
      },
      {
        type: "p",
        text: "Same-day collection is sometimes possible when a slot is free. It isn't guaranteed. Don't promise a guest a new bed if the collection is not already booked.",
      },
      { type: "h2", text: "Building rules for frequent bulky deliveries" },
      {
        type: "p",
        text: "Towers treat a sofa as a move, even when you do it every few months. In [JBR](/areas/jumeirah-beach-residence), and in Marina and Downtown towers, that usually means a service lift, a time slot, and sometimes protection on the lift walls. How to book that is in our guide to [getting bulky items out of a tower](/blog/junk-pickup-from-a-dubai-tower).",
      },
      {
        type: "p",
        text: "A co-host or the building can meet the crew if you send the access details ahead. We need someone who can open the door. Completion photos are sent when the piece is gone, which is the record most hosts keep. We don't promise a paper receipt.",
      },
      {
        type: "p",
        text: "Don't leave the old sofa in the corridor between checkout and our arrival. Housekeeping cannot work around it, and the building will not treat a holiday let as an exception. If the next guest is already in the lift queue, the piece is late.",
      },
      { type: "h2", text: "Mattress hygiene and replacement cycles" },
      {
        type: "p",
        text: "We could not find a Dubai rule that says a holiday-home mattress must be replaced after a set number of guests or months. Don't invent one for a listing. Replace it when it is stained, sagging, smelling, or part of a pest problem, and follow any house rule your building actually gives you in writing.",
      },
      {
        type: "p",
        text: "A mattress comes out of the bedroom, not via the balcony. [Mattress removal](/services/mattress-removal) collects it from the room, and the bed frame can go in the same visit if that is worn out too. Tell us if you want it wrapped. The new mattress should arrive after the old one has left, so the bedroom is not holding both.",
      },
      {
        type: "p",
        text: "Sofas and beds that are only being replaced, not a full clear-out, are [furniture removal](/services/furniture-removal). One item is a normal job. You do not have to strip the apartment.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can removal and delivery happen on the same slot?" },
      {
        type: "p",
        text: "Not in the same lift booking, if the building gives you one slot. Put the collection first and the delivery after. On a day with a long gap between guests, both can happen the same day if each team has its own time. Agree that with the building before you tell the guest the bed is new.",
      },
      { type: "h3", text: "Can a co-host handle it without me there?" },
      {
        type: "p",
        text: "Yes, if they can open the apartment and know which piece goes. Send them the photo you sent us, so the right sofa leaves. We send completion photos to you.",
      },
      { type: "h3", text: "Do you take the old furniture if I am keeping the apartment furnished?" },
      {
        type: "p",
        text: "Yes. Point out the one piece, or the few pieces, that are being replaced. We leave the rest. Say if the new items are already in the hall so we don't take those.",
      },
    ],
  },
  {
    slug: "dining-table-disposal-dubai",
    title: "Dining table disposal in Dubai: glass, marble and wood",
    description:
      "Dining table disposal in Dubai for glass, marble and wood: wrap the top, measure the doors, and choose a sale or a collection.",
    date: "2026-12-12",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Dining table disposal in Dubai starts with the top, not the chairs. A glass sheet, a marble slab and a solid-wood frame each leave the room a different way, and the doorway decides whether the set comes out in one piece.",
      },
      {
        type: "p",
        text: "Photograph the top, the base and the route to the door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Glass, stone or wood",
        body: "Say which it is in the first photo. A glass top needs wrapping. A stone top needs a plan for the stairs. A wood table may come apart.",
      },
      { type: "h2", text: "Why heavy tables need planning" },
      {
        type: "p",
        text: "A dining set is wide, and the top is the part that sticks in the door. Measure the narrowest point on the way out: the room door, the corridor, the lift and the turn on the landing. Write the numbers on the photo, or stand a tape in the frame so we can see them.",
      },
      {
        type: "p",
        text: "Chairs are a separate load. Stack them, and keep the table clear so the top can be lifted without catching a chair back. If the table has an extension leaf, take the leaf out before you measure. A closed table often fits a lift that an open one will not.",
      },
      {
        type: "p",
        text: "In older flats in [Bur Dubai](/areas/bur-dubai), the stairs are the constraint. The lift, where there is one, is often too short for a full-length top, so the table has to be tilted or taken apart. In villas in Arabian Ranches and on Palm Jumeirah the doors are wider, and the problem moves outside: garden steps, a tight side gate, or a marble top that two people should not try to carry down alone.",
      },
      {
        type: "p",
        text: "Book the goods lift with building management the day before if your tower uses one. Rules differ by building, so ask reception rather than assuming a slot. Our guide to [moving heavy furniture when there is no lift](/blog/heavy-furniture-removal-without-lift-dubai) covers stairs, landings and what to clear before a crew arrives.",
      },
      { type: "h2", text: "Glass tops: safe handling and wrapping" },
      {
        type: "p",
        text: "Keep a glass top upright only while it is still fixed to a stable frame. A loose sheet laid flat on tile will slide, and a loose sheet leant on a wall can fall. Put cardboard on both faces, tape the edges, and do not leave the corners bare.",
      },
      {
        type: "p",
        text: "Tell us the top is glass when you send the photos. We dismantle furniture where it needs to come apart, carry it from any floor and sweep up afterwards. A sheet of glass in a dark corridor should not be a surprise on the day.",
      },
      {
        type: "p",
        text: "Tempered glass can still shatter if a corner hits a door frame. If the top is already cracked, do not try to walk it to the lift. Wrap the sheet, or the pieces, in cardboard and tape, and keep them out of bags of clothes and cushions.",
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide treats glass bottles and jars as recyclable, and drinking glasses, vases and glass cookware as not. A table top is neither a bottle nor a jar. It does not belong in the recycling bin. It leaves as bulky furniture.",
      },
      { type: "h2", text: "Marble and stone tops: weight and access" },
      {
        type: "p",
        text: "Marble and other stone tops are often heavier than the base they sit on. Many are a slab on a wooden or metal frame. If the slab is only resting on the frame, it can come off. If it is glued or bolted, do not hammer it free. A cracked slab is harder to carry, and the chips cut.",
      },
      {
        type: "p",
        text: "Protect the floor before anyone drags the base. A stone edge will mark tile and wood. Clear rugs from the path. On a stair, the person below takes the weight, and there needs to be room to rest the slab on a landing. If the stair is too tight, the slab stays upstairs until there is a plan, rather than being forced around a bend.",
      },
      {
        type: "p",
        text: "Send a photo of the stairs or the lift, not only of the table. A villa in Arabian Ranches may have a straight run to the driveway. A tower may have a right-angle turn that a long slab will not make. We agree the price from those photos before the crew starts, and payment is after the job.",
      },
      { type: "h2", text: "Solid wood and extending tables" },
      {
        type: "p",
        text: "Solid wood usually comes apart. Look under the top for bolts where the legs meet the apron. Pedestal tables often have one central column that unscrews. Bag the bolts in a small pouch and tape it to the underside, so nothing is left on the floor for someone to tread on.",
      },
      {
        type: "p",
        text: "An extending table has a leaf, or two, stored inside or beside the frame. Remove them before the move. A leaf on its own is easy to scratch, so wrap it. If the winding handle or the metal slides are loose, say so. A table that collapses while it is being carried is a different job from a table that is already in pieces.",
      },
      {
        type: "p",
        text: "A complete wood set in good condition is worth listing before you book a collection. Our guide to [selling used furniture](/blog/sell-used-furniture-dubai) covers when a listing is worth the wait. Water rings, a split joint or a missing leaf usually mean it will not sell before a handover. Then it is a removal, not a sale.",
      },
      { type: "h2", text: "Reuse, resale or removal" },
      {
        type: "p",
        text: "If someone can collect a usable set, that is the simplest route. The buyer has to get it through the same doors, so be honest about the size and about whether it comes apart. A buyer who arrives with a small car and no tools will leave the table where it is.",
      },
      {
        type: "p",
        text: "The other routes for unwanted furniture, including the free municipal pickup where it applies, are compared in our guide to [disposing of old furniture](/blog/how-to-dispose-of-old-furniture-in-dubai). This page stays with the handling: glass, stone and wood, and the way out of the room.",
      },
      {
        type: "p",
        text: "When the set is stained, broken or has to go on a set day, a collection is the practical option. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Usable pieces are reused or recycled where possible. Nothing is dumped. The crew sweeps up after the table has gone.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can broken glass go in a mixed load?" },
      {
        type: "p",
        text: "Not loose. Shards in an open bag cut the person who lifts it, and they hide among cushions and clothes. Wrap broken glass in cardboard, tape it, and say so in the photos. A glass top that is still in one piece, wrapped, can travel with the rest of the set.",
      },
      { type: "h3", text: "Do you take the chairs as well as the table?" },
      {
        type: "p",
        text: "Yes. A table and its chairs are one job. Count the chairs in the photo, including any that are in another room, so the price covers all of them. A bench counts too.",
      },
      { type: "h3", text: "Will you separate a marble top from the base?" },
      {
        type: "p",
        text: "Where the top lifts off, yes. Where it is fixed, and forcing it would crack the stone, we take the piece as it is. If you would rather a fitter split it first, say so when you send the photos, and we will collect whatever is ready.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), glass bottles and jars versus drinking glasses",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
    ],
  },
  {
    slug: "dubai-waste-segregation-rules",
    title: "Waste segregation in Dubai: the bin system explained",
    description:
      "Waste segregation in Dubai for homes and offices: green, black and brown bins, clear bags for recyclables, and what still needs its own collection.",
    date: "2026-12-12",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Waste segregation in Dubai means sorting waste where it is made, before it reaches a bin room. Dubai Municipality's Waste Segregation Guide, December 2024, sets a minimum of three containers: a green bin for dry mixed recyclables, a black bin for general waste that is not recycled, and a brown bin for organic waste.",
      },
      {
        type: "p",
        text: "The guide applies across the emirate, to homes, villas, offices, shops and other workplaces. The bin room you actually have may offer fewer containers than that. Use the ones that are labelled. Do not invent a stream your building does not collect.",
      },
      {
        type: "callout",
        title: "Two bags, if you have no coloured bins",
        body: "Where bags are used, the guide asks for at least two: a black bag for general waste and a clear bag for recyclables.",
      },
      { type: "h2", text: "What the DM Waste Segregation Guide requires" },
      {
        type: "p",
        text: "The guide supports Dubai's Integrated Waste Strategy 2041 and sets a standard for waste generators in the commercial, residential, industrial and institutional sectors. Residential buildings, villas and residential complexes are on that list, and so are offices, shops and hotels.",
      },
      {
        type: "p",
        text: "Containers should be coloured and labelled for what goes in them, with the wording in Arabic and English. A building may add more bins, for paper or metal on their own, as long as the colours follow the guide. The written minimum is still the three: green, black and brown.",
      },
      {
        type: "p",
        text: "The colour-code page of the same PDF marks organic waste with a note about future implementation. Read that beside the three-bin page, not instead of it. If your building has no brown bin, do not start a food-waste pile in a corridor or a fire escape. Keep food waste in the general stream the building already takes, and ask management whether organic collection is in place.",
      },
      {
        type: "p",
        text: "Dry recyclables, in the green bin or the clear bag, are the clean items the guide lists as recyclable. In practice that is office paper, newspapers, magazines and books once plastic wrap is removed; clean cardboard and cartons that are not coated with food; rinsed plastic bottles, shampoo bottles and yogurt pots, with the lids put back on; drink cans and food tins, rinsed; and glass bottles and jars.",
      },
      {
        type: "p",
        text: "Leave out what the guide lists as not part of that mix. Food-soiled paper, paper cups and tissues go with general waste. So do plastic bags, bubble wrap, packing foam, polystyrene, toys, crisp packets and toothpaste tubes. Drinking glasses, vases and ceramics are not recycled with bottles and jars. Aerosol cans, and any metal tin that held paint, chemicals or oil, stay out of the can stream.",
      },
      { type: "h2", text: "Applying it at home and in the office" },
      {
        type: "p",
        text: "At home, one clear bag and one black bag still help when the bin room has coloured containers. You can see a problem in a clear bag before it goes downstairs. A greasy pizza box in with the cardboard spoils the paper. Rinse the bottle, crush it if it crushes, and put the lid back on.",
      },
      {
        type: "p",
        text: "In a tower, the bin room belongs to the building. In Dubai Marina and Business Bay, management usually decides which chute or which cage takes which stream. Follow the labels on the door. Bags left in the corridor, or beside the cages, are not sorting. They are items in the wrong place, and the building can charge to clear them.",
      },
      {
        type: "p",
        text: "In a villa, including communities such as [Mirdif](/areas/mirdif), you are more likely to set the containers yourself. Give yourself enough volume for a week, keep the lids on, and put the bins where the collector can reach them. Recyclables, general waste and organic waste still stay apart. The setting changes. The split does not.",
      },
      {
        type: "p",
        text: "A small office can use the same colours. Paper and clean cardboard in the clear stream, food and tissues in the black bag, and nothing hazardous in either. Contracts, approved collectors and licence questions are a different subject. Those sit in our guide to [commercial waste rules](/blog/dubai-business-waste-rules). This page is about the bins.",
      },
      { type: "h2", text: "Where bulky and special waste fits" },
      {
        type: "p",
        text: "A sofa, a mattress, a fridge or a dining table does not go in a green bin, however recyclable the material sounds. The segregation guide points furniture and white goods to Dubai Municipality's bulky-waste collection, on 800900. That service has its own limits, including places it does not cover. It is not a stand-in for the daily bins, and the daily bins are not a stand-in for it.",
      },
      {
        type: "p",
        text: "Small sorted recyclables, including household batteries and lamps, can go to a Smart Sustainability Oasis. What those stations take, and what will not fit the slot, is in our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide). Do not leave a surplus beside the kiosk.",
      },
      {
        type: "p",
        text: "Paint tins, pesticides and gas cylinders are not a bin colour. The guide tells a household to contact an approved hazardous-waste company for paint and pesticide containers. Cylinders go back to the supplier. Keep both out of the black bag and out of a mixed junk load.",
      },
      {
        type: "p",
        text: "After a collection with us, reuse and recycling happen where the item allows it, and the rest is disposed of properly. We do not replace your building's bin contract, and we do not issue recycling certificates. Our guide to [what happens after collection](/blog/what-happens-to-junk-after-collection-dubai) explains that limit. A junk-removal visit is for the bulky and the one-off, not for Tuesday's kitchen bag.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Are residents fined for not segregating?" },
      {
        type: "p",
        text: "The guide does not publish a fine for a resident who puts one bottle in the wrong bag. The amounts it does publish are for organisations. It lists AED 5,000 where private organisations, institutions, commercial, residential and industrial complexes, and hotels fail to provide containers that meet the rules. It lists AED 1,000 where they ignore a direction to replace containers, or fail to plan waste reduction when the department says the activity produces too much. It cites Local Order No. 11 of 2003 and Executive Council Resolution No. 58 of 2017, and it says those are not the only fines. If you manage a building, read that page. If you live in one, use the bins you are given.",
      },
      { type: "h3", text: "What if my building has only two bins?" },
      {
        type: "p",
        text: "Use those two, and match them to the bags the guide describes: black for general waste, clear for dry recyclables. Do not start a third pile because the PDF mentions a brown bin. Ask management whether organic waste is collected. Until it is, food waste stays with general waste.",
      },
      { type: "h3", text: "Can cardboard from a move go in the green bin?" },
      {
        type: "p",
        text: "Clean, flattened cardboard can. Tape-heavy, greasy or plastic-coated cartons should not. A room of unbroken boxes will not fit a household bin, or the slot at a drop-off kiosk. Flatten what is clean, and book a collection for the volume that is left.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), three-bin system, bag colours and fines",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
    ],
  },
  {
    slug: "trampoline-kids-furniture-disposal-dubai",
    title: "Trampoline disposal in Dubai, plus outgrown kids' furniture",
    description:
      "Trampoline disposal in Dubai for outgrown frames and kids' furniture: what is safe to pass on, and when a villa collection is the practical route.",
    date: "2026-12-13",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "Trampoline disposal in Dubai is usually a garden problem, not a bin problem. The frame, the springs and the mat have to come apart, fit through a side gate, and then go to another family or onto a truck. Outgrown cots, bunks and small desks follow the same choice: pass them on only if they are safe, or book a collection when they are not.",
      },
      {
        type: "p",
        text: "Photograph the frame, the gate and anything else in the playroom. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "If you would not let a child use it, do not give it away",
        body: "A split mat, a bent leg or a cot with a loose side is a collection, not a gift.",
      },
      { type: "h2", text: "Safety-check before passing anything on" },
      {
        type: "p",
        text: "Look at the piece as if another family will use it next week. A trampoline that has lost springs, a pad that no longer covers the springs, or a net that does not close should stay out of a residents' group. Rust at a weld, a bent leg, or plastic that snaps when you flex it are the same decision.",
      },
      {
        type: "p",
        text: "Sun in a Dubai garden does this faster than a catalogue suggests. A mat that was fine last winter can be brittle by the end of summer. If you cannot see every joint, do not describe the frame as solid in a listing.",
      },
      {
        type: "p",
        text: "Cots, bunks and small desks need the same look. A missing slat, a side that wobbles, or a mattress stained through is not something to pass on. Wipe what is clean and complete. If the fix is a new part you do not have, treat it as unwanted furniture.",
      },
      {
        type: "p",
        text: "We do not treat pests. If a mattress or a pile of soft toys has bed bugs, say so in the message. Infested furniture is not reused. A clean cot mattress can travel with the cot. A stained one should be named separately so the quote includes it.",
      },
      { type: "h2", text: "Dismantling trampolines, swings and pools" },
      {
        type: "p",
        text: "Take the net off first, then the springs. Put the springs in a bucket or a sturdy bag. Left in the grass, they disappear into the lawn and into someone's foot. Roll the mat, unbolt the legs, and keep the bolts in a pouch taped to the frame. A round top ring often will not fit a side gate until it is in sections.",
      },
      {
        type: "p",
        text: "A freestanding swing is a kit if the feet unbolt. An A-frame that comes apart can go through a villa gate in two or three pieces. If the feet are set in concrete, say so in the photos before we quote. That is the same note we ask for on play equipment in [Umm Suqeim](/areas/umm-suqeim). Do not assume a concreted footing is a five-minute unscrew.",
      },
      {
        type: "p",
        text: "Above-ground pools are not a service we have published as its own job. Drain the pool yourself. We do not take water, and we do not pump a pool out. A liner that is still full of sand or sludge is not a furniture load. If the shell is empty and already in panels, send photos and we will say whether those panels fit an ordinary clearance. Do not book it as pool disposal.",
      },
      {
        type: "p",
        text: "Slides and small plastic playhouses come apart at the screws. Bag the screws. A slide that is brittle will crack on the way to the truck if it is dragged across tile. Carry it, or leave it for the crew. We dismantle what needs to come apart, carry it out and sweep up afterwards.",
      },
      { type: "h2", text: "Where kids' items find second homes" },
      {
        type: "p",
        text: "A complete, safe set can go to a neighbour, a residents' group or a charity. What charities in Dubai actually accept, and whether they collect, is covered in our guide to [donating furniture](/blog/donate-furniture-dubai). Check before you promise the piece. Many will not take damaged garden equipment or anything that needs a repair.",
      },
      {
        type: "p",
        text: "In [Town Square](/areas/town-square), families outgrow cots and compact nursery furniture on a school-term rhythm, and a neighbour can often use what you have finished with. The same happens in Umm Suqeim villas and in JVT townhouses. The person who wants it still has to collect it, and their car has to take a dismantled frame, not a fully built one.",
      },
      {
        type: "p",
        text: "Give a listing a deadline. If nobody has collected by the day you need the garden or the bedroom back, stop waiting. A handover, a repaint or a new tenant will not pause for a buyer who might come on Friday.",
      },
      { type: "h2", text: "Removal for broken or sun-damaged pieces" },
      {
        type: "p",
        text: "Faded mats, cracked slides and frames that failed the safety look are a collection. They are not garden waste. Palm fronds, cuttings and bagged soil are [garden waste](/services/garden-waste-removal). A trampoline is metal, springs and a mat. Putting the frame beside the fronds does not make it green waste, and it will not go in a household bin.",
      },
      {
        type: "p",
        text: "A playroom plus the garden set is one address and one visit. Count the cots, the bunk, the small desk and the outdoor frame in the photos, including pieces already leaning in the garage. The price is agreed from those photos. Payment is after the job.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Usable pieces are reused where they are safe to reuse. Nothing is dumped. Clear cars off the driveway before the crew arrives, especially on a narrow villa street.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can a trampoline go with garden waste?" },
      {
        type: "p",
        text: "No. Garden waste is plant material, and soil or old turf when that is the job. A frame, a mat and a bag of springs are bulky items. Book them with the furniture, not with the cuttings.",
      },
      { type: "h3", text: "Can you take a cot and a bunk on the same visit?" },
      {
        type: "p",
        text: "Yes, if they are at the same address. Say how they come apart, and whether a mattress is included. Two homes mean two bookings, even if they are in the same community.",
      },
      { type: "h3", text: "Will you remove an above-ground pool?" },
      {
        type: "p",
        text: "Not as a pool job. Empty it first. We do not take the water. Photos of an empty shell, already in panels, are enough for us to say whether that shell fits a normal clearance. A full pool, or a liner of wet sand, stays where it is.",
      },
    ],
  },
  {
    slug: "exhibition-event-leftovers-dubai",
    title: "Exhibition stand disposal in Dubai: booths and props",
    description:
      "Exhibition stand disposal in Dubai after a show: frames, props and packaging, how venue timing works, and when a same-day slot is actually free.",
    date: "2026-12-13",
    readMinutes: 6,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Exhibition stand disposal in Dubai is the pile left when the hall closes: frames, print, props and packaging the venue will not store. It is a timed clear-out from a loading bay, a studio or a warehouse, not a weekly bin round.",
      },
      {
        type: "p",
        text: "We have not published a separate exhibition strike service. The job is ordinary junk removal once the stand is down, or once a freestanding frame is ready to come apart. Send photos of the actual pile and we reply with a fixed price before the crew is booked. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Photograph the pile, not the render",
        body: "A floor plan does not show how much is left. Photos of the stacked frames, the print and the cases do.",
      },
      { type: "h2", text: "Plan the take-down before the event opens" },
      {
        type: "p",
        text: "Decide during the build what is hired, what you will use again, and what is rubbish. Label the cases. A hired wall that goes back to the contractor is not yours to put on a truck. A one-show graphic usually is.",
      },
      {
        type: "p",
        text: "Book the collection against the venue's breakdown window, not against the morning someone calls because the dock is closing. Ask the organiser, in writing, when the bay is yours, whether a morning slot exists, and what must be gone before the hall is handed back. Those rules differ by venue. We do not keep a list of them, and a rule from one hall does not apply to the next.",
      },
      {
        type: "p",
        text: "If the stand is still wired into the building, the venue's contractor disconnects power first. We do not disconnect electrics, gas or plumbing. Paint, solvents, aerosols and gas cylinders stay out of the load. Say if any of that is in the store, and keep it separate.",
      },
      { type: "h2", text: "What can be stored, reused or recycled" },
      {
        type: "p",
        text: "Aluminium frames, reusable lights you own, and graphics that roll cleanly are worth keeping. Store them in your own unit. We do not store stands for a later show. If the cases are going back to Al Quoz, that is a move you arrange. If they are scrap, that is a collection.",
      },
      {
        type: "p",
        text: "Flatten clean cardboard. Do not mix it with foam, vinyl banners and carpet offcuts and call the bundle recycling. Dubai Municipality's Waste Segregation Guide lists packing foam, bubble wrap and plastic film as plastics that are not recycled with ordinary packaging. A green bin will not take a strike pile, and leaving it beside a bin is not a collection.",
      },
      {
        type: "p",
        text: "Props that are broken, branded for one event, or too large for the next brief are removal. Usable pieces are reused where that is realistic. Nothing is dumped. We do not issue recycling certificates or waste manifests. If the venue or your client requires those, use a contractor who provides them.",
      },
      { type: "h2", text: "Collection from studios, warehouses and venues" },
      {
        type: "p",
        text: "Most of this work is not inside the hall. It is the next day, in a yard. [Al Quoz](/areas/al-quoz) units already produce exhibition leftovers: foam board, plinths, crate timber and frames after a gallery hang or a build. Roller-door access is usually straightforward. Tell us if a forklift is on site, and declare any solvents before we arrive.",
      },
      {
        type: "p",
        text: "Pop-ups around [Meydan](/areas/meydan) leave temporary furniture and light walls once the event is over. Event traffic changes the approach roads. A non-event evening is easier. If the only window is during an event, say so, because the drive and the loading time both change the slot.",
      },
      {
        type: "p",
        text: "A pop-up at Dubai Festival City has the same constraint as a hall. The mall or the venue sets the dock time. We need a contact who can open the door, a pin for the service entrance, and photos of what is actually there. Freestanding frames and shelving we can take down, then load and remove. A structure that is still fixed to the building, or still on hire, waits until that is released.",
      },
      { type: "h2", text: "Venue rules and timelines" },
      {
        type: "p",
        text: "Ask the venue three things before you promise a client the stand will be gone: when breakdown may start, when the dock closes, and whether anything can stay overnight. Write the answers into the booking. If the dock closes at 6pm, a crew that can work until 10pm does not help. The earlier time wins.",
      },
      {
        type: "p",
        text: "Our hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. We do not work through the night after a show. If the hall wants a midnight strike, that is outside these hours, and it needs a contractor who has agreed that window.",
      },
      {
        type: "p",
        text: "Payment is after the job, by the method agreed with the quote. We send completion photos. A receipt is not promised. If accounts need a document the venue named in the contract, check that before build week, not when the truck is at the dock.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a same-day collection possible after a show?" },
      {
        type: "p",
        text: "Only when a slot is free. [Same-day junk removal](/services/same-day-junk-removal) is never guaranteed. Message us as soon as the pile is down, with photos and the dock deadline. If that deadline has already passed, book the next window the venue will allow, or the warehouse the cases move to.",
      },
      { type: "h3", text: "Will you dismantle a stand that is still standing?" },
      {
        type: "p",
        text: "Freestanding frames, yes. We take down freestanding racking and shelving, and a pop-up wall that unbolts is the same kind of job. If it is wired into the hall, or it belongs to a hire company, that party releases it first. We collect what we are told is yours.",
      },
      { type: "h3", text: "Can the leftovers go from a warehouse the next day?" },
      {
        type: "p",
        text: "Yes. One unit, one address. Photos of the stacked frames, the print and the packaging are enough for a price. Tell us the yard rules and whether the roller door needs a code.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), packing foam and plastic film",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
    ],
  },
  {
    slug: "hoarder-house-clearance-dubai",
    title: "Hoarder house clearance in Dubai: helping a family member",
    description:
      "Hoarder house clearance in Dubai, explained gently: agree what can go, work room by room, and keep the person who lives there involved.",
    date: "2026-12-14",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "Hoarder house clearance in Dubai works when the person who lives there, or someone with the right to decide for them, has agreed what can go. It is done in stages. It is not a surprise clear-out, and it is not a judgement about how the home became hard to live in.",
      },
      {
        type: "p",
        text: "We are a removal crew. We have not published a separate process for this kind of home. The practical parts are the same as any other clearance: photos, a fixed price before work starts, payment after the job, and only the items you have agreed. There is no call-out fee, and nothing is booked until you ask.",
      },
      {
        type: "callout",
        title: "You do not owe us an explanation",
        body: "Photos of the rooms are enough for a price. You can send them when you are ready. We will not ask how the home got this way.",
      },
      { type: "h2", text: "Start with the person, not the pile" },
      {
        type: "p",
        text: "If someone still lives in the home, they should know a crew is coming and what that crew will take. Ask them, in a calm conversation, which room feels possible to start with. A first visit that removes things they were not ready to lose will make the next conversation harder.",
      },
      {
        type: "p",
        text: "Clearing the home while they are out, against their wishes, is not a job to book with us. If they cannot decide for themselves, who may instruct a clearance is a question for the family and, where it applies, a lawyer. We do not decide that, and we do not give legal advice.",
      },
      { type: "h3", text: "When to involve a mental health professional" },
      {
        type: "p",
        text: "This page is not medical advice, and we are not clinicians. If letting things go causes severe distress, or you are worried about someone's safety, speak to a doctor they trust. Dubai Health Authority publishes a contact page where you can ask to be directed to its services. For an emergency, call 999. A clearance visit is not a substitute for care.",
      },
      { type: "h2", text: "Agree the plan and boundaries" },
      {
        type: "p",
        text: "Choose one person to answer questions on the day. Others can help beforehand. On the day itself, mixed instructions slow the work and upset the person whose home it is.",
      },
      {
        type: "ul",
        items: [
          "Walk the rooms together, if they are willing, and mark what stays with tape or a note",
          "Set aside ID, passports, papers, medicines, phones and anything personal before we arrive",
          "Tell us to stop and ask if we find documents, cash, jewellery or photos in a bag",
          "Leave a written list of what is being kept, so a sticker that falls off is not the only record",
        ],
      },
      {
        type: "p",
        text: "Medicines and other medical items are not part of a junk load. The family removes them. We also do not take chemicals, fuel, gas cylinders or anything else hazardous. Ordinary furniture, bags, boxes and appliances that are already disconnected can go, once they are on the agreed list.",
      },
      {
        type: "p",
        text: "If the resident has already left and you are the landlord between tenants, that is a different job. Our guide to [clearance between tenants](/blog/landlord-property-clearance-dubai) covers that situation. This page is for a home where the person, or their family, is still part of the decision.",
      },
      { type: "h2", text: "Safety: blocked exits, pests, fire risk" },
      {
        type: "p",
        text: "Before a crew can carry anything, there needs to be a path. A route from the room to the front door, wide enough to walk, matters more than how full the rest of the room is. If you can clear that path with the person, do it before the day. In older flats in [Deira](/areas/deira), [Bur Dubai](/areas/bur-dubai) and Al Qusais, the stairs and landings are already narrow. A path through the flat keeps those stairs usable for the people who still live there.",
      },
      {
        type: "p",
        text: "Tell us about pests before we arrive. We do not treat them. Infested furniture is not reused. Our guide to [bed bug furniture](/blog/bed-bug-furniture-disposal-dubai) explains what to say about sofas and frames. A mattress should be named on its own, and wrapped only if you have told us beforehand.",
      },
      {
        type: "p",
        text: "Piles against a cooker, a heater or a blocked balcony door are a risk to reduce before more people are moving through the home. We do not inspect for fire safety, and we do not certify a home as safe. If you are worried about the electrics or a smell of gas, ask a qualified person before you book a clearance. We do not disconnect gas or electrics.",
      },
      { type: "h2", text: "Working in stages" },
      {
        type: "p",
        text: "One room is a complete job. Photograph that room, including the path out, and we price what is in the photos. The next room can be another day. A single huge day is sometimes what a handover needs. It is often harder on the person who lives there than two or three shorter visits.",
      },
      {
        type: "p",
        text: "They can stay in the home while we work. They can point to what stays. We will not take what is marked keep. If they want to pause, we pause. The price covers the items shown, not a race to empty the flat.",
      },
      {
        type: "p",
        text: "We dismantle furniture where it needs to come apart, carry it from any floor and sweep up the area we have cleared. Usable pieces that are safe to pass on are reused where possible. Nothing is dumped. We send completion photos to you. A receipt is not promised. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Same-day help exists only when a slot is free. It is not guaranteed, and it is a poor fit when the person needs time to decide.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a crew discreet?" },
      {
        type: "p",
        text: "We do not publish the address, and we do not need the story of the home. Photos are for the quote, and completion photos come back to you. We have not published a separate discreet package, unmarked vehicles, or a confidentiality contract. The crew's job is to carry what was agreed.",
      },
      { type: "h3", text: "Can we book if my relative is unsure?" },
      {
        type: "p",
        text: "You can ask for a price from photos at any time. Booking the crew should wait until they, or someone entitled to decide, has agreed what leaves. A price is not a booking.",
      },
      { type: "h3", text: "Do you sort the whole home for us?" },
      {
        type: "p",
        text: "No. Sorting what is kept is the family's task, because only you know what matters. We remove what you have already decided can go. If we find papers or valuables in a bag, we set them aside for you.",
      },
    ],
    sources: [
      {
        label: "Dubai Health Authority: contact page (ask to be directed to services; not a clinical guide)",
        url: "https://www.dha.gov.ae/en/ContactUs",
      },
    ],
  },
  {
    slug: "carpet-rug-disposal-dubai",
    title: "Carpet disposal in Dubai: rugs, curtains and flooring",
    description:
      "Carpet disposal in Dubai for rugs, curtains and old flooring: what can be passed on, how to roll it, and when it belongs with renovation waste.",
    date: "2026-12-14",
    readMinutes: 6,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Carpet disposal in Dubai depends on what is on the floor. A loose rug can be rolled and carried. A fitted carpet comes up in heavy lengths, often with underlay and tack strips. Curtains are light by comparison, but the rails may belong to the landlord. Vinyl that is still glued down is a renovation task, not a bag for the household bin.",
      },
      {
        type: "p",
        text: "Photograph the rolls, the room, and the way out. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Roll it before you quote it",
        body: "A carpet flat on the floor hides how much there is. A rolled length, with the underlay beside it, is what we price.",
      },
      { type: "h2", text: "Rugs: clean, donate or dispose" },
      {
        type: "p",
        text: "A loose rug in sound condition can go to a neighbour or a charity if someone will collect it. Shake it, note stains and moth damage honestly, and measure it. A buyer who arrives for a small rug and finds a 4-metre one will leave it behind.",
      },
      {
        type: "p",
        text: "Stains, a curled edge, or a smell that washing has not shifted usually mean it will not be taken as a gift. That rug is a collection, with the rest of the unwanted furniture. Do not leave it beside the bins. In a tower, the bin room is not a textile drop-off.",
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide points clothing to a Smart Sustainability Oasis, or to an approved organisation. Our guide to [recycling centres](/blog/dubai-recycling-centres-guide) describes those stations as slots for small sorted loads, including textiles and fabric scraps, not for bulky furniture. A couple of bags of clothes can fit that idea. A rolled living-room rug will not. Do not leave it beside the kiosk.",
      },
      { type: "h2", text: "Wall-to-wall carpet and vinyl after renovation" },
      {
        type: "p",
        text: "Fitted carpet that is already up is a roll, plus the underlay, plus the tack strips. Keep those three apart. The strips have nails. Bag them. Loose nails in a carpet roll are what catch hands on the stairs.",
      },
      {
        type: "p",
        text: "If the carpet is still stuck down, the renovation crew or a fitter lifts it. We collect flooring that is already waste. We do not advertise ourselves as flooring fitters. Vinyl and carpet are both on our [renovation debris](/services/construction-debris-removal) list once they are up, along with doors and offcuts from the same job. A single rug from a furnished flat is an ordinary junk load, not a rubble job.",
      },
      {
        type: "p",
        text: "Wet carpet is heavy and it soaks everything it touches. Do not pack it into the same bags as tiles or gypsum. If you suspect asbestos in an older floor, stop and speak to an approved specialist. It cannot be handled as ordinary debris. We will say so if the photos look like a job for that specialist rather than for us.",
      },
      { type: "h2", text: "Curtains and textiles" },
      {
        type: "p",
        text: "Take the curtains down and fold them. Put hooks and rings in a small bag so they are not scattered in the stair. Leave rails, tracks and wall fittings in place when they belong to the landlord or the building. Unscrew only what you are sure is yours to remove.",
      },
      {
        type: "p",
        text: "Clean curtains in good fabric can be offered with a usable rug. Sun-rotted lining, bathroom mould, or curtains stiff with dust are a disposal, not a donation. Small bags of fabric are the sort of textile a public drop-off is built for. A full set of floor-to-ceiling drapes from a villa is a collection.",
      },
      {
        type: "p",
        text: "In [Bur Dubai](/areas/bur-dubai), older flats often come with heavy carpets and curtains that have to leave by a narrow stair. In Al Barsha villas the volume is the issue: several rooms at once. In Dubai Marina the limit is the lift. A rolled length has to fit the cabin, or it is cut or folded before it reaches the lobby. Measure the lift if the roll is long, and send that photo with the carpet.",
      },
      { type: "h2", text: "Rolling and tying for collection" },
      {
        type: "p",
        text: "Roll with the dirty side in, so the stair and the lift stay cleaner. Tie the roll in two places, or tape it, so it does not open on the landing. A roll that unspools in a corridor becomes a trip hazard for the people who live there.",
      },
      {
        type: "ol",
        items: [
          "Clear the path: rugs that can slip, and furniture that blocks the door",
          "Roll carpet and underlay separately, and bag tack strips",
          "Fold curtains and keep the hardware with them",
          "Stack rolls where they can be lifted, not against a glass door",
        ],
      },
      {
        type: "p",
        text: "We carry from any floor and sweep up after the rolls have gone. Usable textiles are reused where that is realistic. Nothing is dumped. We do not name a textile recycler, and we do not issue recycling certificates. Payment is after the job. Same-day collection happens only when a slot is free. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can carpet go with renovation debris?" },
      {
        type: "p",
        text: "Yes, when it is already lifted and it is part of the same refurbishment as the tiles, doors or kitchen. Show the rolls and the bags in one set of photos. A rug on its own, with household furniture, is a normal collection rather than a debris load.",
      },
      { type: "h3", text: "Do you lift a carpet that is still fitted?" },
      {
        type: "p",
        text: "No. Have it taken up first, including the underlay if that is going too. We collect the waste. If the photos show a bare floor and the rolls, the price is straightforward.",
      },
      { type: "h3", text: "Can I put old curtains in the household bin?" },
      {
        type: "p",
        text: "A small bag may fit the bin your building allows. A room of drapes will not, and the bin room is the wrong place for them. Fold them and add them to the collection, or take a small clean bag of fabric to a drop-off that actually lists textiles.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), clothing to an Oasis or an approved organisation",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
    ],
  },
  {
    slug: "storage-unit-clearance-dubai",
    title: "Storage unit clearance in Dubai: when the contract ends",
    description:
      "Storage unit clearance in Dubai when a self-storage contract ends: facility access, what to photograph, and how a lock-up differs from a warehouse.",
    date: "2026-12-15",
    readMinutes: 6,
    tag: "Moving",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Storage unit clearance in Dubai is the job of emptying a rented lock-up before the facility's end date. It is household furniture, boxes and odd bulky items in a corridor of identical doors. It is not a warehouse of racking and stock, and it is not the storage cage under a residential tower.",
      },
      {
        type: "p",
        text: "Photograph the pile, the door, and the route to the loading point. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "The facility's clock wins",
        body: "If their loading door closes at 6pm, a crew that can work until 10pm does not extend that. Ask them the hours before you book us.",
      },
      { type: "h2", text: "A lock-up, not a warehouse or a tower cage" },
      {
        type: "p",
        text: "A self-storage unit is a room you rent. The goods are usually what did not fit in a flat: sofas, mattresses, boxed kitchenware, a bicycle, a dismantled bed. Our [warehouse clearance](/blog/warehouse-clearance-dubai) guide is the other job: pallet racking, stock and a forklift. Do not book a lock-up as if it were a warehouse, and do not book a warehouse as if it were a few boxes.",
      },
      {
        type: "p",
        text: "A cage in the basement of a tower is different again. That sits with the flat, the balcony and the parking bay at the end of a tenancy. Our guide to [items left at move-out](/blog/security-deposit-dubai-move-out-items) covers those cages. This page is only the standalone storage building.",
      },
      {
        type: "p",
        text: "A home garage is different too. You control the door and the driveway. In a storage building, the operator controls the gate, the lift and the hours. The clearance plan starts with their rules, not with ours.",
      },
      { type: "h2", text: "What to confirm with the facility" },
      {
        type: "p",
        text: "Ask the operator, in writing, before you book a crew. Facilities do not all work the same way, and we do not keep a list of their rules.",
      },
      {
        type: "ul",
        items: [
          "The date the unit must be empty, and what they do if it is not",
          "The hours a collection truck is allowed, and where it may stop",
          "Whether there is a goods lift, and the size of the cabin",
          "Whether a contractor needs ID, a gate pass or to be named on your account",
          "Whether goods may sit in the corridor for a few minutes, or must go straight to the truck",
        ],
      },
      {
        type: "p",
        text: "We cannot tell you their late fee, their insurance rule, or whether they will dispose of leftovers for you. Those answers come from the contract and from the office on site. If the unit is not empty on their date, that is between you and them. Our job is the collection you book inside the window they allow.",
      },
      { type: "h2", text: "Before the crew arrives" },
      {
        type: "p",
        text: "Open the unit and look. Storage rooms collect things people meant to sort later. Pull out passports, jewellery, cash, hard drives and anything you still want before the day. Once a box is on the truck, it is part of the clearance.",
      },
      {
        type: "p",
        text: "Tell us about anything hazardous before we arrive. Paint, solvents, fuel and gas cylinders do not go in a mixed load. A mattress with pests should be named. We do not treat pests, and infested furniture is not reused.",
      },
      {
        type: "p",
        text: "Stack what is going near the door if you can, without blocking the corridor for other customers. A unit photographed from the doorway, with a second photo of the heaviest piece, is enough for a price. Count mattresses and sofas. A 'few boxes' that fills the room is a different load from a 'few boxes' you can see the back wall behind.",
      },
      { type: "h2", text: "Lifts, corridors and where the truck can wait" },
      {
        type: "p",
        text: "Many of these buildings are in industrial areas such as [Al Quoz](/areas/al-quoz), where yards and roller doors are normal. A storage site in the same district can still be a multi-storey block with a small lift and a public loading bay, not a warehouse yard. Send a photo of that bay and of the corridor width.",
      },
      {
        type: "p",
        text: "If the truck cannot come to the unit door, the carry along the corridor is part of the job. Say how far it is. A ground-floor unit onto a yard is a short carry. A unit on an upper floor, with a lift that shuts at a set time, needs that time in the booking.",
      },
      {
        type: "p",
        text: "Our hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. If the facility closes earlier, their closing time is the deadline. Same-day collection happens only when a slot is free, and only if the facility will let a crew in that day. It is not guaranteed. We dismantle furniture that has to come apart, carry it out and sweep the unit. Payment is after the job. Usable pieces are reused where possible. Nothing is dumped.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can you clear the unit if I am not in Dubai?" },
      {
        type: "p",
        text: "Only if someone the facility will admit can open the door, and you have told us what goes. Photos from that person, matching the ones you sent, keep the right pile on the truck. We send completion photos to you. We do not hold a key for a facility we have not been authorised to enter.",
      },
      { type: "h3", text: "Will you take one sofa and leave the rest?" },
      {
        type: "p",
        text: "Yes. Point out what stays, or mark it, and we leave it in the unit. Say so in the photos so the price matches the pieces that are actually going.",
      },
      { type: "h3", text: "Is a tower storage cage the same booking?" },
      {
        type: "p",
        text: "No. Book a cage with the flat it belongs to, as part of the move-out. A self-storage building is its own address, its own gate and its own hours.",
      },
    ],
  },
  {
    slug: "water-heater-disposal-dubai",
    title: "Water heater disposal in Dubai: after disconnection",
    description:
      "Water heater disposal in Dubai for electric tanks and gas geysers: who disconnects it, why the tank must be empty, and how the unit leaves.",
    date: "2026-12-15",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Water heater disposal in Dubai starts after the unit is disconnected, cooled and empty. An electric tank in a cupboard and a gas geyser on a balcony are both heavy metal cylinders full of water until someone qualified isolates them and drains them. We collect the empty unit. We do not disconnect water, power or gas.",
      },
      {
        type: "p",
        text: "Photograph the heater where it is, the pipes, and the way out of the room. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Empty and cool, or it stays",
        body: "A tank that is still full of water is not a carry. Have it drained, and leave it long enough that the metal is cool, before the crew arrives.",
      },
      { type: "h2", text: "Electric tank or gas geyser" },
      {
        type: "p",
        text: "Say which you have in the first message. An electric storage tank is usually a cylinder in a kitchen cupboard, a bathroom void or a laundry niche, on its own circuit. A gas geyser is often smaller and fixed to a wall, with a flue and a gas pipe, sometimes on a balcony or in a service shaft.",
      },
      {
        type: "p",
        text: "The collection is the same shape either way: a technician finishes first, then we carry the dead unit. It is not the same job as an old air conditioner. Our [AC disposal](/blog/ac-unit-disposal-dubai) guide is about refrigerant and a unit a technician has already taken off the wall. A water heater has no refrigerant to recover. It has water, and sometimes gas.",
      },
      {
        type: "p",
        text: "It is also not a washing machine. A washer is a box on a floor with a hose. A heater is often bolted into a cupboard and still weighs as much as the water inside it. Our guide to [washing machine disposal](/blog/how-to-dispose-washing-machine-in-dubai) covers that appliance. Use this page for the tank or the geyser.",
      },
      { type: "h2", text: "Disconnect and drain before collection" },
      {
        type: "p",
        text: "Ask a qualified technician, or the building's maintenance team, to isolate the supply and disconnect the unit. That means the electrical connection on an electric tank, and the gas supply on a geyser. It also means the water pipes. Our crew is not a plumbing, gas or electrical service. The appliance page says the same thing for anything plumbed in or gas-fed.",
      },
      {
        type: "p",
        text: "Draining is part of that visit, not something to improvise on the morning of the collection. A tank still full of hot water can scald, and a full tank is far heavier than the shell looks. We will not carry a unit that is still live, still on the gas, or still full.",
      },
      {
        type: "p",
        text: "If the geyser uses a gas cylinder rather than the building supply, the cylinder goes back to the supplier. It does not ride with the heater. Cylinders are not a mixed junk item. If you are replacing the heater as part of a kitchen strip-out, the kitchen guide explains who lifts the cabinets and who takes the appliances once they are free.",
      },
      { type: "h2", text: "Cupboards, balconies and the way out" },
      {
        type: "p",
        text: "Measure the cupboard opening, not just the tank. A cylinder that fitted in when the kitchen was built may need the shelf or the door off before it will come out. Do not cut pipework yourself to make a gap. Leave that to the person who disconnected it.",
      },
      {
        type: "p",
        text: "A balcony or roof tank needs a photo of the stairs or the ladder, and of the door it must pass. We carry from any floor once there is a safe route. We do not lower a tank off a balcony on a rope. If the only way out is a shaft you cannot stand in, say so. The quote depends on it.",
      },
      {
        type: "p",
        text: "Move a cylinder only when two people can hold it. A tank that gets away on a stair is worse than waiting. If it will not turn on a landing, stop and say so in the photos. Do not cut the shell open to make it lighter.",
      },
      {
        type: "p",
        text: "Protect the floor on the path you can clear: a metal base will mark tile. Tell us the floor number and whether there is a service lift. A ground-floor villa laundry is a short carry. A high floor in a tower is a booked lift and a turned corridor.",
      },
      { type: "h2", text: "What happens to the old unit" },
      {
        type: "p",
        text: "An empty heater is scrap metal and insulation, not something for the household bin or the recycling kiosk. We take it with the appliance load. Metal is recycled where that is possible. We do not issue a recycling certificate, and we do not promise a particular plant.",
      },
      {
        type: "p",
        text: "A working heater you are replacing only because the kitchen changed can sometimes be passed to someone who can use it. They would still need a technician to refit it. If nobody is collecting it before your deadline, it is a removal, not a listing. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you disconnect the water heater?" },
      {
        type: "p",
        text: "No. A technician or the building maintenance team isolates power, water and gas, and drains the tank. We collect it after that. If we arrive and it is still connected or still full, we leave it.",
      },
      { type: "h3", text: "Can the heater go with the old kitchen?" },
      {
        type: "p",
        text: "Yes, once it is disconnected and empty, and you have shown it in the photos with the rest of the [kitchen removal](/blog/old-kitchen-removal-dubai). A heater that is still on the wall is not part of a cabinet load.",
      },
      { type: "h3", text: "Do you take the gas cylinder as well?" },
      {
        type: "p",
        text: "No. Return a cylinder to the supplier. We take the empty heater only.",
      },
    ],
  },
  {
    slug: "christmas-tree-disposal-dubai",
    title: "Christmas tree disposal in Dubai: real and artificial",
    description:
      "Christmas tree disposal, removal and pickup in Dubai: free January drop-offs for real trees, artificial tree collection, lights, and tower lift tips.",
    date: "2026-12-16",
    updated: "2027-01-01",
    readMinutes: 5,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Christmas tree disposal in Dubai depends on whether your tree is real or artificial — and whether you can transport it yourself or need doorstep removal. A bare real tree can usually go to a free seasonal recycling drop-off in early January, while tall villa trees, shedding firs without car access and worn-out artificial trees are handled through a home Christmas tree pickup.",
      },
      {
        type: "p",
        text: "This guide covers real and artificial trees, fairy lights, stands and storage boxes, plus how tower and villa tree removal works. Seasonal drop-off schemes run for only a few weeks each winter and change between years, so check this season's January dates before loading the car.",
      },
      {
        type: "callout",
        title: "Need a Christmas tree pickup from your door?",
        body: "Send a photo of the tree — plus any decoration boxes, broken lights or post-holiday clutter going with it — on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      { type: "h2", text: "Real trees: free recycling drop-offs" },
      {
        type: "p",
        text: "Imported real trees are a seasonal green-waste stream, and a few retailers collect them for composting after the holidays. In January 2026, What's On reported that Spinneys and Waitrose stores took real trees until 15 January and sent them to Al Ma Organic Fertilizer Industries and Recycling for composting. ACE has run a similar Tree-Cycle scheme at its Dubai stores in past years.",
      },
      {
        type: "ul",
        items: [
          "Check the dates for the current season before driving over — previous schemes closed in mid-January, and dates shift from year to year",
          "Take off every bauble, wire hook, strand of tinsel and string of fairy lights. Composting schemes accept bare trees only",
          "Remove the metal or plastic stand, nails and wooden base plate",
          "Wrap the tree in an old sheet or tree bag for the car. Dry firs shed needles across boot linings and lift floors",
        ],
      },
      {
        type: "p",
        text: "A real tree is green waste, the same as cut garden branches. If a retail drop-off has closed or is too far, it can go with garden waste. Our guide to [garden waste collection in Dubai](/blog/garden-waste-collection-dubai) explains what community bins take and when a tree is too bulky for a kerbside bin.",
      },
      { type: "h2", text: "Artificial trees: keep, give away or clear" },
      {
        type: "p",
        text: "Many trees in Dubai homes are artificial. Their whole point is to be reused across several winters, so the first question is whether yours still has another season left.",
      },
      {
        type: "ul",
        items: [
          "Keep it: if the branches hold their shape and the hinges are sound, pack it dry in its box or a zipped tree bag before it gets crushed in storage",
          "Give it away: a working tree with its stand and intact sections passes easily to a neighbour, school or community group — offer it in December rather than late January",
          "Book a removal: a tree with snapped metal hinges, missing tiers, flattened needles or a failed pre-lit circuit is bulky junk. The seasonal composting drop-offs above accept real trees only",
        ],
      },
      {
        type: "p",
        text: "An artificial tree does not belong in a green recycling bin because it mixes PVC needles, steel wire and a central metal pole. Fold the hinged branches down, bag any loose boughs together and keep the sections stacked in one spot for collection.",
      },
      { type: "h2", text: "Lights, decorations and the boxes" },
      {
        type: "p",
        text: "The tree is rarely the only thing leaving in January. Storage boxes come back out of the storeroom too, and tangled lights or cracked ornaments often go at the same time.",
      },
      {
        type: "ul",
        items: [
          "Fairy lights and pre-lit tree cables: treat dead plug-in light strings as electrical waste. Our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai) explains where small electricals go",
          "Battery-powered lights and musical ornaments: pop out AA, AAA and coin-cell batteries before disposal — our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) covers safe drop-off points",
          "Broken glass baubles: wrap shards in newspaper and tape the bundle inside a small box before placing it in any bag",
          "Tinsel, metallic wrapping paper and glittered ribbon: these do not go into dry recyclables — seal them in general household waste",
          "Clean cardboard storage boxes and gift cartons: flatten dry boxes for recycling; our [cardboard box disposal guide](/blog/moving-boxes-packing-waste-dubai) shows where clean cardboard is accepted",
        ],
      },
      {
        type: "p",
        text: "Sort kept decorations the same day the tree comes down so broken strings and cracked tubs leave once instead of going back into a cupboard for another year.",
      },
      { type: "h2", text: "Christmas tree removal and pickup from a tower or villa" },
      {
        type: "p",
        text: "A two-metre or three-metre tree that arrived boxed or netted is awkward to carry out once the branches have opened and dried. In towers across Dubai Marina, JLT, Downtown Dubai and Business Bay, trying to wedge a shedding fir into a small car boot or passenger lift leaves needles across the lobby.",
      },
      {
        type: "ol",
        items: [
          "Strip all ornaments and lights first, then break an artificial tree down section by section from the top",
          "Wrap a real tree in an old sheet, tarpaulin or tree bag before carrying it across bedrooms or hallways",
          "Check with reception whether a large tree needs the service lift booked — our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) sets out what building security normally asks for",
          "Never leave a real or artificial tree beside the building bin room or villa kerbside containers. Under Dubai's public cleanliness rules, leaving bulky items near waste bins is treated as a violation; see our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules)",
        ],
      },
      {
        type: "p",
        text: "Doorstep Christmas tree pickup makes the most sense when you have a tall villa tree, no vehicle large enough for a drop-off, or extra post-holiday clutter leaving on the same visit. Our [mixed junk collection](/services/junk-removal) collects real trees, artificial trees, stands, dead fairy lights and flattened boxes from any floor, and crews sweep up stray needles afterwards. Check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do you offer doorstep Christmas tree pickup for real and artificial trees?" },
      {
        type: "p",
        text: "Yes. We collect both real and artificial trees from apartments and villas across Dubai, along with stands, storage boxes and unwanted holiday clutter. Send a photo on WhatsApp for a fixed price before you decide.",
      },
      { type: "h3", text: "Can I put a real Christmas tree in the general bin?" },
      {
        type: "p",
        text: "It will not fit, and it must not be left beside the bin either. Take it bare to one of the seasonal January drop-offs, cut it down only if your community's green bins accept branches, or book a pickup.",
      },
      { type: "h3", text: "Will you take a pre-lit artificial tree?" },
      {
        type: "p",
        text: "Yes. Tell us it is pre-lit and whether it has a battery pack, and remove any accessible batteries before collection. The tree and its stand leave together with the rest of the load.",
      },
      { type: "h3", text: "When should a real tree go?" },
      {
        type: "p",
        text: "Before the seasonal recycling drop-offs close in January, and before indoor air conditioning dries the branches out completely. A bone-dry tree sheds heavily every time it is moved.",
      },
    ],
    sources: [
      { label: "What's On Dubai (January 2026): Christmas tree recycling in Dubai", url: "https://whatson.ae/2026/01/christmas-tree-recycling-dubai/" },
      { label: "Zawya: Al-Futtaim ACE Tree-Cycle programme (press release)", url: "https://www.zawya.com/en/press-release/al-futtaim-ace-turns-a-white-christmas-green-with-its-tree-cycle-program-wo6vln0x" },
      { label: "Gulf News: where Christmas trees in the UAE go after the festivities", url: "https://gulfnews.com/uae/where-do-the-xmas-trees-in-uae-disappear-after-the-christmas-festivities-1.100232162" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "get-rid-of-books-dubai",
    title: "How to get rid of books in Dubai: donate, sell or recycle",
    description:
      "How to get rid of books in Dubai: which library takes donations, what second-hand shops want, how to recycle paper, and why boxes of books are heavy.",
    date: "2026-12-16",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "To get rid of books in Dubai, donate the good ones, sell the few that are worth something, and recycle the rest as paper. Dubai Public Library has accepted used book donations at its branches, and second-hand bookshops take some titles. Textbooks, old magazines and damaged books usually end up in recycling.",
      },
      {
        type: "p",
        text: "Books are easy to give away one at a time and hard to move by the hundred. This guide is for the second case: a shelf, a study or a whole family library that has to go before a move or a clear-out.",
      },
      {
        type: "callout",
        title: "Boxes of books are heavier than they look",
        body: "Send a photo of the shelves or the boxes on WhatsApp, and say roughly how many there are. We reply with a fixed price, and you pay after the job.",
      },
      { type: "h2", text: "Check every book before it goes" },
      {
        type: "p",
        text: "People keep things in books. Before anything is boxed for donation or recycling, flick through each one.",
      },
      {
        type: "ul",
        items: [
          "Cash, cheques, receipts and gift cards used as bookmarks",
          "Photographs, letters and pressed flowers",
          "Passwords, account numbers and notes written inside the cover",
          "Signed or first editions that deserve a second look before they go",
        ],
      },
      {
        type: "p",
        text: "If a book has your name and address inside, tear out that page before it goes to a stranger.",
      },
      { type: "h2", text: "Donating: libraries and second-hand shops" },
      {
        type: "p",
        text: "Gulf News reports that Dubai Public Library accepts used book donations at its branches during working hours, but not textbooks, magazines or pamphlets. Second-hand bookshops and community book swaps also take books. Each one sets its own rules.",
      },
      {
        type: "ul",
        items: [
          "Call before you go. Shops and libraries stop accepting when their shelves are full",
          "Clean, recent fiction and children's books are the easiest to place",
          "Old textbooks, outdated guides and encyclopaedias are the hardest. Most places refuse them",
          "Books with water damage, mould or loose pages are not donations",
        ],
      },
      {
        type: "p",
        text: "Children's books often have a second home close by. In villa communities, such as [Arabian Ranches](/areas/arabian-ranches), little free libraries and school book drives pass them on. Our guide to [donating furniture in Dubai](/blog/donate-furniture-dubai) covers the same questions for the shelves themselves.",
      },
      { type: "h2", text: "Selling: when books are worth it" },
      {
        type: "p",
        text: "Most second-hand books sell for very little. A sale is worth the effort for a small number of titles, not for a full shelf.",
      },
      {
        type: "ul",
        items: [
          "Worth listing: collectable, signed or rare books, complete sets in good condition, and recent art or design books",
          "Worth listing as a bundle: a series of children's books or a run of popular fiction",
          "Not worth listing: mass-market paperbacks one at a time, old editions of textbooks and anything worn",
        ],
      },
      {
        type: "p",
        text: "Set a cut-off date if you are moving. Our guide to [selling used furniture in Dubai](/blog/sell-used-furniture-dubai) explains where people list and when a sale stops being worth it. The same judgement applies to books.",
      },
      { type: "h2", text: "Recycling books as paper" },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide lists books among the dry recyclables once the plastic wrapping is removed. Keep them dry and away from food waste. A soaked book is general waste.",
      },
      {
        type: "ul",
        items: [
          "Take off plastic covers and shrink wrap",
          "Hardback covers with heavy board or cloth can be torn off if your recycling point asks for it",
          "Put books in the recycling bin a few at a time. A full box can split a bin bag and is too heavy for one lift",
          "For more than a bin can take, a Smart Sustainability Oasis station or a collection is easier. Our guide to [recycling centres in Dubai](/blog/dubai-recycling-centres-guide) explains what the stations accept",
        ],
      },
      { type: "h2", text: "Moving a whole library" },
      {
        type: "p",
        text: "Books are dense. A large box of hardbacks can be too heavy for one person to lift safely, and a study full of them changes what a load holds. That is why we ask about books when we quote.",
      },
      {
        type: "ol",
        items: [
          "Use small boxes, not large ones. A large box of books is too heavy to carry safely",
          "Tape the bottom twice, and do not use bin bags. They tear",
          "Leave the shelves empty if they are going too, so they can be dismantled",
          "Keep the donate, sell and keep boxes apart from the ones that are going",
        ],
      },
      {
        type: "p",
        text: "Our [junk collection](/services/junk-removal) takes boxed books with the shelves and anything else that is going. Usable items are reused where possible, and the rest is recycled or disposed of properly. Crews carry from any floor and sweep up.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I leave boxes of books beside the recycling bins?" },
      {
        type: "p",
        text: "No. Dubai treats goods left near a waste container as a violation, and wet cardboard soon spills across the bin room. Put books in the bin a few at a time, drop them off, or book a collection.",
      },
      { type: "h3", text: "What about old magazines and newspapers?" },
      {
        type: "p",
        text: "Recycle them. Dubai Municipality's Waste Segregation Guide lists newspapers and magazines with the dry recyclables, once any plastic wrap is removed. Libraries and shops rarely want back issues, so don't spend a trip offering them.",
      },
      { type: "h3", text: "Do libraries take textbooks?" },
      {
        type: "p",
        text: "Dubai Public Library has said it does not take textbooks, magazines or pamphlets. Some schools and second-hand shops take recent textbooks that are still on a syllabus. Ask before you take them.",
      },
      { type: "h3", text: "Will you take loose books that are not boxed?" },
      {
        type: "p",
        text: "Yes, but boxing them first makes the job quicker and safer. If they are still on the shelves, say so in the photos so the quote allows for it.",
      },
    ],
    sources: [
      { label: "Gulf News: how to donate used books at public libraries and bookshops in Dubai", url: "https://gulfnews.com/living-in-uae/ask-us/dubai-how-to-donate-used-books-at-public-libraries-book-shops-1.1700830592605" },
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "bicycle-disposal-dubai",
    title: "Bicycle disposal in Dubai: old bikes and e-scooters",
    description:
      "Bicycle disposal in Dubai: pass on a bike that still rides, clear one from a tower bike store, and deal with an e-scooter's battery safely first.",
    date: "2026-12-16",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Bicycle disposal in Dubai is simple for a plain bike: give it away if it still rides, or have it collected with other junk if it doesn't. E-scooters and e-bikes are different, because the battery has to be checked first. A swollen or leaking battery never goes in a bag or a truck with the rest.",
      },
      {
        type: "p",
        text: "This guide covers bikes and scooters on their own: the one chained in a tower's bike store, the scooter on the balcony, and the children's bikes the family has outgrown. Garage clear-outs, where a bike is one item among many, are covered in a separate guide.",
      },
      {
        type: "callout",
        title: "Tell us about the battery",
        body: "Send a photo of the bike or scooter on WhatsApp, and say whether it is electric. We reply with a fixed price, and you pay after the job.",
      },
      { type: "h2", text: "Does it still ride? Pass it on" },
      {
        type: "p",
        text: "A bike that looks finished often needs air and a little oil. Before you decide, pump up the tyres, check the brakes and spin the wheels.",
      },
      {
        type: "ul",
        items: [
          "Easy to pass on: children's bikes, balance bikes and scooters in working order. Families look for them as children grow",
          "Worth selling: a good-quality road, mountain or folding bike, cleaned, with clear photos and the frame size",
          "Probably not worth selling: a rusted frame, a bent wheel, or a cheap bike that needs more parts than it is worth",
          "Not for passing on: anything with a cracked frame or brakes that do not work",
        ],
      },
      {
        type: "p",
        text: "Our guide to [selling used furniture in Dubai](/blog/sell-used-furniture-dubai) explains where people list and when a sale stops being worth the effort. A bike sells the same way: clean, honest photos and a cut-off date.",
      },
      { type: "h2", text: "E-scooters and e-bikes: the battery first" },
      {
        type: "p",
        text: "Most e-scooters and e-bikes run on lithium-ion batteries. An old one that has been left in the sun, dropped or charged after it started to swell can catch fire. Check it before anyone moves it.",
      },
      {
        type: "ul",
        items: [
          "Look at the deck and the battery case. A bulge, a split or a sweet chemical smell means stop",
          "Do not charge a damaged battery to test it, and do not open the pack",
          "If the battery is removable and intact, take it out and keep it apart from the scooter",
          "If it is swollen or leaking, keep it on a hard surface away from anything that burns, and ask where it can go. Our guide to [disposing of batteries in Dubai](/blog/where-to-dispose-batteries-in-dubai) covers what to do",
        ],
      },
      {
        type: "p",
        text: "A scooter with an intact battery can be collected if you tell us about it. A swollen or leaking lithium battery stays out of the truck, because it is a fire risk. We can still take the rest of the load.",
      },
      { type: "h2", text: "Bikes in tower bike stores and on balconies" },
      {
        type: "p",
        text: "Tower bike stores fill up with bikes nobody claims: flat tyres, rusted chains and a lock with no key. If one of them is yours, it is your job to remove it.",
      },
      {
        type: "ul",
        items: [
          "Find the key before the day, or cut the lock yourself. A bike still locked to a rack can't be collected",
          "Tell building management if the bike store is locked, and ask them to open it on the day",
          "Bikes on balconies come back through the flat. Lay a sheet down if the tyres are dusty or wet",
          "Never leave a bike beside the bins or chained to a railing when you move out",
        ],
      },
      {
        type: "p",
        text: "Bikes left in public places get removed. Gulf News has reported the RTA removing bicycles abandoned at Dubai Metro station racks. Do not wait for that to happen to yours.",
      },
      { type: "h2", text: "Helmets, seats and accessories" },
      {
        type: "ul",
        items: [
          "Helmets: don't pass on a helmet that has taken a hard knock, even if it looks fine. The foam inside may already be crushed",
          "Child seats and trailers: check the straps and buckles before you offer them to another family",
          "Pumps, locks with keys and spare tubes are worth handing over with the bike. They make it easier to give away",
          "Lights and bike computers usually have batteries. Take those out before anything is bagged",
        ],
      },
      {
        type: "p",
        text: "If the bike is coming off a tower balcony with plant pots and boxes, our guide to [balcony junk removal](/blog/balcony-junk-removal-dubai) covers the rest of that clear-out.",
      },
      { type: "h2", text: "Getting it collected" },
      {
        type: "p",
        text: "A bike is a standard item in a [junk collection](/services/junk-removal). It is often one of several things going from a flat, a store or a villa.",
      },
      {
        type: "ol",
        items: [
          "Say how many bikes and scooters there are, and which are electric",
          "Take off child seats, baskets and lights you want to keep",
          "Unlock every bike, or have the key ready",
          "Book the service lift in a tower, and tell the gate in a gated community",
        ],
      },
      {
        type: "p",
        text: "Usable bikes are passed on where their condition allows, and the rest goes for recycling or proper disposal. We do not buy bikes or scrap metal. If a bike is worth money, sell it first.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I put a broken bike in the building's bin room?" },
      {
        type: "p",
        text: "No. A bike is bulky waste, not household rubbish. Dubai treats goods left near a waste container as a violation, and building management may charge to remove it.",
      },
      { type: "h3", text: "Do you take electric scooters?" },
      {
        type: "p",
        text: "Yes, when the battery is intact and you tell us before the day. We do not take swollen, leaking or damaged lithium batteries.",
      },
      { type: "h3", text: "Can I get rid of an abandoned bike in my building?" },
      {
        type: "p",
        text: "Not on your own say-so. A bike someone left in the bike store still belongs to someone. Tell building management, and let them decide what happens to it.",
      },
    ],
    sources: [
      { label: "Gulf News: abandoned bicycles removed from Dubai Metro stations", url: "https://gulfnews.com/uae/transport/uae-abandoned-bicycles-removed-from-dubai-metro-stations-1.90551394" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "dishwasher-disposal-dubai",
    title: "Dishwasher disposal in Dubai: built-in or freestanding",
    description:
      "Dishwasher disposal in Dubai for built-in and freestanding machines: who shuts off the water, what to empty, and how the unit leaves the kitchen.",
    date: "2026-12-16",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Dishwasher disposal in Dubai depends on how the machine is fixed. A freestanding one stands on the floor and comes out once the water is shut off and the hoses are free. A built-in one is screwed into the cabinet run. We collect the machine after it is free of the plumbing. We do not disconnect water.",
      },
      {
        type: "p",
        text: "Photograph the front, the kickboard if there is one, and the path to the door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Free of the pipes, or it stays",
        body: "If water is still connected, we do not pull the machine. A technician or the building's maintenance team isolates it first.",
      },
      { type: "h2", text: "Freestanding or built in" },
      {
        type: "p",
        text: "Say which you have in the first photo. A freestanding dishwasher looks like a complete box, with its own top and sides, often at the end of a run or in a laundry niche. You can see the hoses behind it once it is pulled forward a few centimetres.",
      },
      {
        type: "p",
        text: "A built-in, or integrated, machine wears the same cabinet door as the rest of the kitchen. The door may be a panel clipped to the appliance. The sides are the cabinets, not the machine. Unscrewing that panel, and the brackets that hold the unit in the carcass, is what makes it a box you can carry. Leave that to the person who is happy to work on the cabinet. We are not kitchen fitters.",
      },
      {
        type: "p",
        text: "This is not a washing machine, even though both have a hose. Our guide to [washing machine disposal](/blog/how-to-dispose-washing-machine-in-dubai) is the laundry appliance, including stacked dryers. Use this page for the machine under the kitchen counter. A water heater is a tank or a geyser, covered on its own page, and it is a different disconnect.",
      },
      { type: "h2", text: "Shut the water off, then free the machine" },
      {
        type: "p",
        text: "Turn off the water supply to the dishwasher before anyone pulls it. There is usually a small valve on the inlet hose under the sink. If you cannot find it, or the valve is seized, stop and ask a technician or building maintenance. Our crew moves appliances. We do not do plumbing.",
      },
      {
        type: "p",
        text: "Unplug the machine, or have the spur isolated if it is wired to a fused switch rather than a plug. Do not cut the cable to make the pull easier. Coil the cable and tape it to the back.",
      },
      {
        type: "p",
        text: "The inlet hose and the drain hose both have to come off, over a tray or a towel, because a little water will sit in them. Cap the drain or point it into a bowl. A wet trail through a marble kitchen is the thing neighbours notice in the lift afterwards.",
      },
      {
        type: "p",
        text: "On a built-in unit, the brackets at the top and sides come out before the box will slide. If the decor door is still clipped on, it makes the unit wider than the opening. Take that panel off and set it aside if you are keeping the kitchen. If the whole kitchen is going, the panel can travel with the machine, screwed flat or wrapped so the corners do not catch.",
      },
      { type: "h2", text: "Empty it and protect the floor" },
      {
        type: "p",
        text: "Run a last cycle only if the machine still works and you have time. Then empty the filter, the salt reservoir if you can, and the bottom tray. Loose cutlery in the basket becomes a rattle and a puncture risk. Take the racks out if they slide, and carry them separately so the box is lighter.",
      },
      {
        type: "p",
        text: "A dishwasher is heavier than it looks once the door is full of water that did not drain. If it will not pump out, scoop what you can and say so in the photos. We would rather know it is still wet than find a flood on the landing.",
      },
      {
        type: "p",
        text: "Slide it on a blanket or a towel, not on bare tile, and not on a marble edge. The feet adjust. Wind them in so they do not gouge the floor on the way to the door. Clear the path: chairs, a bin, a rug that can slip.",
      },
      { type: "h2", text: "Getting it out of the kitchen" },
      {
        type: "p",
        text: "Measure the narrowest door, not the kitchen. A freestanding machine often fits a standard doorway on its side only if two people control the tilt. Do not tip it onto the door. The door is the weak face. Keep it upright, or tilt it back onto the rear panel if the hallway demands it, and only for as long as the move takes.",
      },
      {
        type: "p",
        text: "Tell us the floor and whether there is a service lift. A villa kitchen onto a driveway is a short carry. A tower needs the lift booked the day before if the building requires it. We carry from any floor and sweep the kitchen floor we have crossed. We do not refit a plinth or a new machine.",
      },
      {
        type: "p",
        text: "If the dishwasher is leaving because the whole kitchen is being stripped, show it in the same photos as the cabinets. Our [kitchen removal](/blog/old-kitchen-removal-dubai) guide is the sequence for that job. A single machine, already free of the pipes, is an ordinary appliance collection. Same-day help exists only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. Metal is recycled where that is possible. We do not issue a recycling certificate.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you disconnect the dishwasher?" },
      {
        type: "p",
        text: "No. Shut off the water, or have a technician do it, and have the hoses off before we arrive. If it is still plumbed in, we leave it.",
      },
      { type: "h3", text: "Can a broken dishwasher still be collected?" },
      {
        type: "p",
        text: "Yes. It does not need to run. It does need to be disconnected, and you should say if it is leaking or if the door will not latch. Tape a door that swings open.",
      },
      { type: "h3", text: "Do you take the cabinet door as well?" },
      {
        type: "p",
        text: "If you want it gone, yes, once it is off the machine or still fixed to it and the whole unit is free. If you are keeping the kitchen, leave the panel in the flat and tell us not to take it.",
      },
    ],
  },
  {
    slug: "barbecue-disposal-dubai",
    title: "Barbecue disposal in Dubai: the grill, not the cylinder",
    description:
      "Barbecue disposal in Dubai for gas, charcoal and electric grills: the cylinder goes back to the supplier, and the grill itself is a collection.",
    date: "2026-12-16",
    readMinutes: 5,
    tag: "Dubai guide",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Barbecue disposal in Dubai is the grill, the trolley and the cover. A gas cylinder is not part of that load. It goes back to the supplier. We collect the metal once the cylinder is off and any ash is cold. We do not buy scrap, and we do not take gas.",
      },
      {
        type: "p",
        text: "Photograph the grill from the side so the size is clear, and photograph the path from the garden or balcony to the gate. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Cylinder off, ash cold",
        body: "Leave the gas bottle with the supplier. Do not hide it in the grill cabinet and call the whole thing a trolley.",
      },
      { type: "h2", text: "Gas, charcoal or electric" },
      {
        type: "p",
        text: "Say which fuel it uses. A gas barbecue has a regulator and a hose, and often a cylinder in the cabinet. A charcoal kettle is a bowl on legs, full of old coals. An electric grill has a plug and a cable, and no gas at all. The carry is similar. The preparation is not.",
      },
      {
        type: "p",
        text: "Built-in outdoor kitchens, with a grill set into a stone counter, are a different job from a trolley you can wheel. If the grill is cemented or screwed into masonry, a fitter or the person who built the counter releases it. We collect the unit once it is free. We do not cut stone or disconnect a piped gas line.",
      },
      {
        type: "p",
        text: "This is not a set of sun-bleached sofas. Our guide to [outdoor furniture](/blog/outdoor-furniture-disposal-dubai) is rattan, loungers and cushions. A grill can leave on the same day as that furniture, but price it as its own piece, with the cylinder already gone.",
      },
      { type: "h2", text: "The cylinder does not come with the grill" },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide lists LPG cylinders with the items that are not ordinary recyclable metal, and it points cylinders back to the supplier. Our [hazardous waste guide](/blog/hazardous-household-waste-dubai) says the same for a household cylinder. Unclip the regulator, close the valve, and return the bottle. Do not put it in a car boot in the sun while you wait for a quote, and do not stand it in the lobby.",
      },
      {
        type: "p",
        text: "If the grill is connected to a fixed gas point rather than a bottle, a qualified person isolates that point. We will not undo a gas fitting. If we arrive and the cylinder is still in the cabinet, or the hose is still on a live outlet, the grill stays where it is.",
      },
      {
        type: "p",
        text: "The hose and the regulator can come with the grill once they are off the bottle. Bag them so the metal end does not tear a seat or a sack. A regulator is small and easy to lose in the garden. It is not hazardous on its own once it is disconnected.",
      },
      { type: "h2", text: "Ash, grease and the path out" },
      {
        type: "p",
        text: "Empty cold ash into a bag you can tie. Hot coals are not a collection. Grease in the tray will spill when the grill tilts on a step, so scrape what you can or tape the tray shut. Take the grates and the warming rack out if they lift, and stack them. They are sharp.",
      },
      {
        type: "p",
        text: "Wheel a trolley only as far as the ground is flat. On steps, two people lift. A large gas grill is wider than a side gate until the side shelves fold. Fold them, and measure the gate. In villa communities such as [Mirdif](/areas/mirdif), the side passage is often the narrow point, not the garden.",
      },
      {
        type: "p",
        text: "A balcony grill in a tower has to fit the lift. Do not lower it over the rail. Book the goods lift if the building asks for one, and tell us the floor. We carry from any floor and sweep the path we have used. Cover a marble floor if the feet are rusty. Sea air in coastal villas eats the frame. A seized wheel is normal. Say so, and we will carry rather than drag.",
      },
      { type: "h2", text: "What is worth passing on" },
      {
        type: "p",
        text: "A clean gas grill, with a working ignition and no cylinder included, sometimes finds a neighbour. Be honest about rust and a cracked burner. A charcoal bowl with a hole in it will not sell. Give a listing a few days, then book the collection. A handover will not wait on a buyer. Fold a torn cover and tie it to the trolley so it does not trail on the stairs.",
      },
      {
        type: "p",
        text: "We do not buy the metal. Usable grills are reused where that is realistic, and the rest is disposed of properly. Nothing is dumped. We do not issue a recycling certificate. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the gas cylinder?" },
      {
        type: "p",
        text: "No. Return it to the supplier. We take the grill, the trolley, the cover and the hose once they are off the bottle.",
      },
      { type: "h3", text: "Can a built-in grill come out with the counter?" },
      {
        type: "p",
        text: "Only the parts that are already free. If the grill is still set in stone or still on a piped gas line, that release happens before we arrive. Show the loose unit in the photo, not the counter you hope we will demolish.",
      },
      { type: "h3", text: "Do you take a rusty charcoal kettle?" },
      {
        type: "p",
        text: "Yes, once the ash is cold and bagged. A small kettle is a normal single item. Tell us if the lid is jammed shut with ash still inside.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Waste Segregation Guide (December 2024), LPG cylinders return to the supplier",
        url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf",
      },
    ],
  },
  {
    slug: "oven-disposal-dubai",
    title: "Oven disposal in Dubai: gas cooker or electric",
    description:
      "Oven disposal in Dubai for a gas cooker or an electric oven: who isolates the supply, when the hob comes off, and how the unit leaves the kitchen.",
    date: "2026-12-17",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Oven disposal in Dubai starts only after the cooker is dead. A gas hob stays on the supply until a qualified person isolates it. An electric oven is either unplugged or still on a cooker switch. We collect the appliance once it is free. We do not disconnect gas, and we do not touch a hard-wired circuit.",
      },
      {
        type: "p",
        text: "Photograph the front, the fuel type, and the gap it has to pass. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Isolated, or it stays in the run",
        body: "A hose still on the gas, or a cable still in a live switch, means we do not pull the cooker.",
      },
      { type: "h2", text: "Gas cooker or electric oven" },
      {
        type: "p",
        text: "Say which you have. A gas cooker has a hose and a regulator, or a fixed pipe, and burners on top. An electric oven may be a full range with a ceramic top, or a built-in oven in a tall housing with a separate hob above it. The photo of the connection is what tells us the job is ready.",
      },
      {
        type: "p",
        text: "This is not the [dishwasher](/blog/dishwasher-disposal-dubai) under the counter, and it is not the water heater. A dishwasher is a plumbed box with hoses. A heater is a tank or a geyser. A cooker is the appliance you bake and fry on. If the whole kitchen is coming out, our [kitchen removal](/blog/old-kitchen-removal-dubai) guide is the sequence. This page is the oven on its own.",
      },
      { type: "h2", text: "Isolate it before anyone lifts" },
      {
        type: "p",
        text: "For gas, ask a qualified person or the building's maintenance team to close the supply and disconnect the cooker. Do not undo a gas fitting yourself. If the cooker uses a cylinder, that bottle goes back to the supplier. It does not travel with the oven. Tell us in the photo if a bottle is still in the kitchen so we do not arrive expecting a clear run.",
      },
      {
        type: "p",
        text: "For electric, a plug can come out of the socket. A cooker on a large switch in the wall is hard-wired. Leave that switch to an electrician. Do not cut the cable to free the unit. Coil whatever cable remains and tape it to the back so it cannot catch a foot.",
      },
      {
        type: "p",
        text: "Let the oven cool. A cabinet that was on an hour ago will burn whoever grips the door. Empty the cavity. Take out trays, racks and a rotisserie spit. A forgotten tray turns into a slide when the oven tilts in a corridor.",
      },
      { type: "h2", text: "The oven and the hob are not always one piece" },
      {
        type: "p",
        text: "A freestanding range is one box: hob on top, oven below, sometimes a grill. It rolls if the feet are not seized. A built-in oven is a separate box in a housing, and the hob is a glass or gas panel in the worktop. They leave as two items. Say so, and photograph both.",
      },
      {
        type: "p",
        text: "The housing shelves and the cupboard door are kitchen furniture. If you are keeping the kitchen, leave them. If they are waste, they can go in the same visit once they are unscrewed. We are not fitters. We do not cut a worktop to release a hob that is still clamped in.",
      },
      {
        type: "p",
        text: "A range with a griddle plate is heavier than a plain oven. Grease in that plate will spill. Scrape what you can, or tape a tray under it. Tell us if the door will not latch. Tape it shut. If the storage drawer under the oven still has pans in it, empty that too. A drawer that flies open on the stairs drops metal onto the landing.",
      },
      { type: "h2", text: "Getting it out of the run" },
      {
        type: "p",
        text: "Measure the kitchen door and the turn into the hall, not just the oven width. A range often needs the feet wound in, and two people, before it will pass. Do not tip it onto the glass lid. Slide it on a blanket if the floor is marble or tile that marks. In a tower, check the lift as well. A cabin that looks wide can still be too shallow for a range on its side. Photograph the open lift if you can. A one-piece cooker does not split to fit. Only a separate hob and oven come apart.",
      },
      {
        type: "p",
        text: "Tell us the floor and whether the building wants the service lift booked. We carry from any floor and sweep the kitchen we have crossed. We do not install the replacement. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      {
        type: "p",
        text: "Metal is recycled where that is possible. We do not issue a recycling certificate, and we do not buy the cooker as scrap. A working range sometimes finds a buyer if you have time. A cracked glass top, or a cooker you cannot honestly describe as safe to reconnect, is a collection.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you disconnect the gas?" },
      {
        type: "p",
        text: "No. A qualified person isolates the supply and disconnects the cooker. We collect it after that. If the hose is still live, we leave the cooker where it is.",
      },
      { type: "h3", text: "Can the hob and the oven go on the same visit?" },
      {
        type: "p",
        text: "Yes, if both are already free and both are in the photos. A hob still clamped in the worktop is not ready.",
      },
      { type: "h3", text: "Do you take a cooker that no longer heats?" },
      {
        type: "p",
        text: "Yes. It does not need to work. It needs to be disconnected, cool, and empty of trays. Say if a door has come off its hinge.",
      },
    ],
  },
  {
    slug: "shower-screen-disposal-dubai",
    title: "Shower screen disposal in Dubai: glass after a refit",
    description:
      "Shower screen disposal in Dubai once the glass is off the wall: how to wrap panels, what happens to the frame, and why a fixed screen waits for a fitter.",
    date: "2026-12-17",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Shower screen disposal in Dubai is the glass and the frame after they are off the wall. A panel that is still screwed to the tile, or still holding a door on its hinges, is a fitter's job first. We collect the pieces once they are down, wrapped, and out of the shower tray. We do not glaze, and we do not rip a screen off a finished wall.",
      },
      {
        type: "p",
        text: "Photograph each panel, the frame, and the path to the front door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Down, dry and wrapped",
        body: "Glass still on the wall stays there. Loose panels need cardboard on both faces and tape on the edges before they go near a stair.",
      },
      { type: "h2", text: "A fixed screen or a freestanding enclosure" },
      {
        type: "p",
        text: "A fixed screen is a panel, or a panel and a door, bolted to the wall and sometimes to the tray. A freestanding enclosure is a frame you can see all the way around, often in a corner. Either way, if it is still doing the job of a shower, it is not waste yet.",
      },
      {
        type: "p",
        text: "This is not a [glass dining table](/blog/dining-table-disposal-dubai). That is a piece of furniture with a top you can lift off a base. A shower panel is tall, thin, and usually tempered. It leaves the bathroom on its edge. Our guide to [renovation waste rules](/blog/renovation-waste-rules-dubai) is who is responsible for the wider refit. This page is only the screen.",
      },
      { type: "h2", text: "Take it down before collection" },
      {
        type: "p",
        text: "Have the person doing the bathroom remove the screen. That means the screws in the wall channel, the hinges, and any bracket on the tray. We arrive to carry what is already a stack of glass and metal. If the photos show a screen still in use, we will say it is not ready. A screen that comes down the same morning as the collection needs an earlier start, so the glass is wrapped before we are at the door.",
      },
      {
        type: "p",
        text: "Do not hit a panel to crack it out. Tempered glass can go from one sheet to a pile of cubes if a corner takes the blow. That pile is harder to wrap, and it cuts. Leave the sheet whole.",
      },
      {
        type: "p",
        text: "The tray, if it is acrylic or stone and you want it gone, is a separate piece. A tray still plumbed to the waste is not ours to disconnect. A tray already lifted, with the waste capped by your fitter, can sit with the glass in the same quote.",
      },
      { type: "h2", text: "Wrapping the glass" },
      {
        type: "p",
        text: "Cardboard on both faces, tape across the edges, and a note that says glass. Stand the wrapped panel where it cannot fall. Do not lay a long panel flat across a tiled floor and then try to pick it up from the middle. Two people, on the edges.",
      },
      {
        type: "p",
        text: "A door with a handle still on it will catch a door frame. Take the handle off or pad it. Hinges that stick out do the same. Bag the screws and the hinges with the frame so the stair is not full of small metal.",
      },
      {
        type: "p",
        text: "Wet glass is slippery. Dry the panel before you wrap it. A bathroom that is still being used should not have a bare panel leaning on the towel rail overnight. Move it to a clear corner, or book the collection for the day it comes down. Count the panels in the message. A door plus a fixed side is two sheets, and a missing count is how a piece gets left in the flat.",
      },
      { type: "h2", text: "Frames, and the way out" },
      {
        type: "p",
        text: "Aluminium frames bend if you twist them through a narrow bathroom door. Slide them on the flat. In a tower, the service lift is the right route. Tell us the floor and whether the building wants that lift booked. A villa ground floor is a short carry to the truck. A high floor is the same glass with more corners.",
      },
      {
        type: "p",
        text: "We carry from any floor and sweep the bathroom we have crossed. We do not retile, reseal, or fit the new screen. Sharp offcuts and broken cubes, if the glass did fail, go in a taped box, not in an open bag of tiles. Mixed renovation waste is fine in one visit when the photos show both. Do not park a bare panel in the corridor while you wait. In a tower that corridor is the building's, and a sheet of glass there is a hazard for everyone else on the floor.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. We do not issue a recycling certificate for the glass or the frame.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take a shower screen off the wall?" },
      {
        type: "p",
        text: "No. Have it taken down first. We collect the panels and the frame once they are off, wrapped, and clear of the tray.",
      },
      { type: "h3", text: "Can broken glass go in with the bags of tiles?" },
      {
        type: "p",
        text: "Only in a closed, taped box, and only if you have said there is broken glass. Loose shards in an open rubble bag cut the person who lifts it.",
      },
      { type: "h3", text: "Do you take the old tray as well?" },
      {
        type: "p",
        text: "Yes, if it is already lifted and the waste pipe is not our job to cap. Show it in the photo next to the glass so the price includes it.",
      },
    ],
  },
  {
    slug: "piano-disposal-dubai",
    title: "Piano disposal in Dubai: getting it through the door",
    description:
      "Piano disposal in Dubai for an upright or a grand you no longer want: measure the door first, and know we collect it rather than tune or move it.",
    date: "2026-12-18",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Piano disposal in Dubai is a collection of an instrument you are finished with, not a move to another room in playing order. An upright is a tall heavy box. A grand is wider than most apartment doors until the lid and the legs are dealt with. We carry it out once you have shown us the door and the route. We do not tune it, and we do not deliver it as a playing piano.",
      },
      {
        type: "p",
        text: "Photograph the whole instrument, the keyboard side, and the narrowest door on the way out. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "The door decides the job",
        body: "If the piano will not pass the door in the photos, say so. Do not tip it onto the keys to force a corner.",
      },
      { type: "h2", text: "Upright or grand" },
      {
        type: "p",
        text: "Say which it is in the first line. An upright stands against a wall, with the keyboard at sitting height and the works above it. A grand or a baby grand sits on three legs, with a lid that props open. They do not leave a flat the same way.",
      },
      {
        type: "p",
        text: "Close the lid and the fallboard on an upright before anyone grips it. Lock the fallboard if it has a key, and keep that key, or tape the fallboard shut. Loose sheet music, a metronome and a lamp on top come off first. They are not part of the instrument's weight, and they fall.",
      },
      {
        type: "p",
        text: "On a grand, the music desk and the lid come off only if they lift without tools you do not have. The legs unscrew on some instruments and not on others. If you have never taken a leg off, leave them on and say so. A leg that comes out halfway is worse than a piano that stays whole. We will not rebuild it at the other end.",
      },
      { type: "h2", text: "Measure the door before you book" },
      {
        type: "p",
        text: "Measure the piano at its widest point and the door at its narrowest, including the frame, not the painted opening. An upright often needs a tilt to pass, and that tilt needs height in the hall as well as width in the door. A low ceiling on a landing can stop a tilt that worked in the living room.",
      },
      {
        type: "p",
        text: "Photograph a tape in the door if you can. Corners matter as much as the opening. A right-angle turn into a Dubai apartment corridor is where uprights stick. Clear shoes, a console table and any rug that can slip before the day.",
      },
      {
        type: "p",
        text: "Stairs are a separate question from the door. Our guide to [furniture when there is no lift](/blog/heavy-furniture-removal-without-lift-dubai) is the general method for landings and what to clear. A piano is heavier and more awkward than a sofa. If the building has no lift and the stair is tight, the photos of the stair matter more than the photos of the polish.",
      },
      { type: "h2", text: "What we will and will not do" },
      {
        type: "p",
        text: "We dismantle furniture where it needs to come apart to pass a door, and we carry from any floor. For a piano, that means the parts that already come off without forcing the case: a loose lid, a bench, a music desk. We do not take the action out, and we do not split the soundboard to make a lighter load.",
      },
      {
        type: "p",
        text: "We do not tune, store, or set the piano up in a new home as an instrument. If you want it to play somewhere else, that is a piano mover's job, booked by you, before you decide it is waste. If nobody will take it as an instrument, it is a collection. A buyer from a residents' group still has to get it through their own door. Our guide to [selling used furniture](/blog/sell-used-furniture-dubai) is the point at which a listing stops being worth the wait.",
      },
      {
        type: "p",
        text: "The bench goes with the piano if you want it gone. Pedals that stick, a cracked key cover, or a missing wheel should be in the message. We would rather know it does not roll than drag a seized caster across marble.",
      },
      { type: "h2", text: "Lifts, and the day itself" },
      {
        type: "p",
        text: "Tell us the floor and whether the building wants the service lift booked. A piano in a villa on the ground floor is a door and a path to the truck. A piano on a high floor is the same instrument plus the lift cabin. Measure the cabin if the piano is a grand. Do not book a passenger lift that the building has banned for goods.",
      },
      {
        type: "p",
        text: "Protect the floor on the path you can. A blanket under the lower edge helps on tile. Do not tip the instrument onto the keyboard to spin it. Two people is the minimum for an upright on the flat. A stair needs a plan from the photos, not a hope on the day.",
      },
      {
        type: "p",
        text: "We sweep up where we have carried. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. We do not buy the piano as scrap, and we do not promise it will be reused as an instrument.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the piano to another flat so it can still be played?" },
      {
        type: "p",
        text: "No. We collect instruments that are leaving as unwanted furniture. A move that has to arrive in tune is a specialist you book yourself.",
      },
      { type: "h3", text: "Can you split an upright to get it down a tight stair?" },
      {
        type: "p",
        text: "No. If the case will not pass, the job waits until there is a route, or you decide on a specialist. We do not take the works out of the case.",
      },
      { type: "h3", text: "Do you take a digital piano as well?" },
      {
        type: "p",
        text: "Yes. A digital piano on a stand is a normal furniture piece, lighter than an upright. Unplug it, and bag the pedals and the stand screws. Say if it is a full upright-style cabinet or a keyboard on a metal frame.",
      },
    ],
  },
  {
    slug: "aquarium-disposal-dubai",
    title: "Aquarium disposal in Dubai: empty the tank first",
    description:
      "Aquarium disposal in Dubai after the fish are rehomed: empty the tank, bag the gravel, and send photos of the glass, the stand and the kit.",
    date: "2026-12-18",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Aquarium disposal in Dubai starts when the tank is empty. The fish need a home that is not our truck. The water has to be gone before anyone lifts the glass. We collect a dry tank, the stand and the kit. We do not take live animals, and we do not carry a tank that still holds water.",
      },
      {
        type: "p",
        text: "Photograph the empty tank, the stand, and the bags of gravel. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Empty, or it stays",
        body: "A tank with water in it is not a furniture carry. Drain it, and let the glass dry, before the crew is booked.",
      },
      { type: "h2", text: "Rehome the fish first" },
      {
        type: "p",
        text: "Find a home for the fish, the snails and any other livestock before you think about the glass. A neighbour, a shop that will take them, or someone in a residents' group. We will not transport them, and we will not decide where they should go. If they are still in the tank on the day, we leave the tank.",
      },
      {
        type: "p",
        text: "Plants you want to keep come out with the fish. Plants you are finished with can sit in a bag with the gravel, not loose and wet on a sofa. Do not tip a live tank off a balcony to empty it. That water, and whatever is in it, lands on someone else.",
      },
      { type: "h2", text: "Empty the water and the gravel" },
      {
        type: "p",
        text: "Drain into a drain the building allows, a bucket at a time if the tank has no valve. Do not run a hose out of a high-floor window. Do not empty a hundred litres across a corridor. Salt water and fresh water are the same rule for us: the tank arrives dry. We do not pump it out.",
      },
      {
        type: "p",
        text: "Gravel and sand are heavy even when the water is gone. Scoop them into strong bags you can tie, and do not overfill a bag you cannot lift. Wet gravel in a thin sack splits on the stair. If the stand is particle board, years of splashes may have softened it. Say so. A stand that folds when it is lifted is a different carry from a stand that is sound.",
      },
      {
        type: "p",
        text: "Leave the filter, the heater, the lights and the pump unplugged and dry. Bag the cables. A glass heater tube is easy to break in a box of ornaments. This heater is the small one from the tank, not the household water heater in the cupboard.",
      },
      { type: "h2", text: "The tank, the stand and the kit" },
      {
        type: "p",
        text: "A small tank is one piece. A large one may have a cabinet stand, a sump underneath, and a canopy with lights. Photograph them as separate items if they come apart. We take what is in the photos. A canopy left in the bedroom is not included because the tank was in the living room.",
      },
      {
        type: "p",
        text: "Glass that is still a box should stay a box until it is outside. Do not smash it to fit a bin. Edges get taped or wrapped so they do not catch a door. This is not a shower screen. Those panels come off a bathroom wall, and that job is in our [shower screen guide](/blog/shower-screen-disposal-dubai). An aquarium is a tank that used to hold water.",
      },
      {
        type: "p",
        text: "If a seam has already failed and the tank is in pieces, stack the panels, wrap them, and say there is broken glass. Loose shards do not go in an open bag with the gravel. A cracked panel that is still in the frame can travel as one unit if you have told us.",
      },
      { type: "h2", text: "Getting it out of the flat" },
      {
        type: "p",
        text: "Measure the tank against the door before you assume it leaves in one piece. A long tank often needs to be turned on its end, and that needs height. The stand may be wider than the tank once the doors are open. Take the stand doors off if they lift, and bag the hinges. A rim around the top of the glass catches on the door frame even when the tank itself looks narrow enough. Photograph that rim if the fit is close.",
      },
      {
        type: "p",
        text: "Tell us the floor and whether there is a service lift. We carry from any floor and sweep where we have walked. We do not lower a tank off a balcony. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      {
        type: "p",
        text: "A dry, clean tank in one piece sometimes finds another hobbyist. Give that a short deadline. If nobody collects it before you need the room, book the clearance. We do not buy the glass, and we do not issue a certificate for it. Leave a note on the tank if the stand is staying, so the crew does not take a cabinet you still use.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the fish?" },
      {
        type: "p",
        text: "No. Rehome them before we arrive. If they are still in the water, the tank stays.",
      },
      { type: "h3", text: "Can you empty the tank on the day?" },
      {
        type: "p",
        text: "No. We do not pump out aquarium water, and we do not carry a tank that still has water in it. Drain it, bag the gravel, and then send the photos.",
      },
      { type: "h3", text: "Do you take the cabinet under the tank?" },
      {
        type: "p",
        text: "Yes, if it is in the photos and you want it gone. Say if the board is swollen from old spills, so we know it may not hold together on the stairs.",
      },
    ],
  },
  {
    slug: "cooker-hood-disposal-dubai",
    title: "Cooker hood disposal in Dubai: after it's off the wall",
    description:
      "Cooker hood disposal in Dubai once the hood is off the wall: chimney, cabinet or island, who isolates the power, and how the metal leaves.",
    date: "2026-12-19",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Cooker hood disposal in Dubai starts when the hood is already off the wall or out of the cabinet. A chimney hood, a cabinet hood and an island hood all leave as metal and filters, not as part of the oven underneath. We collect the hood once the power is dead and it is in your hands, or on the floor. We do not unbolt it from the tiles, and we do not disconnect a hard-wired spur.",
      },
      {
        type: "p",
        text: "Photograph the hood where it is, or the pieces if it is already down, and the path to the door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Down, and electrically dead",
        body: "A hood still screwed to the wall, or still on a live cable, stays up. Have it released first.",
      },
      { type: "h2", text: "Chimney, cabinet or island" },
      {
        type: "p",
        text: "Say which shape you have. A chimney hood is a canopy with a decorative flue to the ceiling. The flue is usually two pieces that slide apart. A cabinet hood sits inside a cupboard above the hob, with a door or a panel in front. An island hood hangs from the ceiling over a peninsular, and the fixings are in the ceiling, not the wall.",
      },
      {
        type: "p",
        text: "This is not the cooker. Our [oven guide](/blog/oven-disposal-dubai) is the gas or electric range. The hood is the fan above it. If the whole kitchen is coming out, the sequence for cabinets and worktops is in the [kitchen removal guide](/blog/old-kitchen-removal-dubai). This page is only the hood.",
      },
      {
        type: "p",
        text: "Some hoods only recirculate through a charcoal filter. Others duct to an outside wall or the roof. We do not remove the external cowl, and we do not make good the hole in the wall. Cap or cover that opening yourself, or have the person who took the duct down do it, before cooking grease blows back into the flat.",
      },
      { type: "h2", text: "Power off, then off the wall" },
      {
        type: "p",
        text: "A plug can come out of a socket. A hood on a fused spur in the wall is hard-wired. Leave that to an electrician or the building's maintenance team. Do not cut the cable to free the canopy. Coil what is left and tape it to the metal so it cannot catch a hand on the stair.",
      },
      {
        type: "p",
        text: "The person taking it down removes the screws in the wall bracket and supports the weight before the last screw comes out. A canopy that drops onto a glass hob will crack the hob. Two people, and a cover on the hob if it is staying.",
      },
      {
        type: "p",
        text: "Take the grease filters out. They are metal mesh, often full of oil. Bag them. A glass visor on the front of some hoods should be padded or left on only if it is secure. Say if the glass is already cracked. Oil on the mesh will mark a white cabinet if you set the filters on the worktop. Put them straight into the bag.",
      },
      { type: "h2", text: "The flue and the filters" },
      {
        type: "p",
        text: "Slide the chimney sections apart if they are meant to separate, and tape the edges. A long flue will not turn on a landing in one piece. Do not bend it in half. Dents are fine for a hood that is waste. A kink that leaves a sharp corner is what catches a door frame. Stack the short sections inside the canopy if they fit, so you are not carrying three loose tubes.",
      },
      {
        type: "p",
        text: "Charcoal filters are small and can travel in the same bag as the grease filters. Do not leave them in the cupboard and assume we will find them. The duct hose, if it is the flexible kind and it is already off the outside grille, can be coiled and taped. A rigid duct still fixed through the ceiling is not part of this collection.",
      },
      { type: "h2", text: "Getting the metal out" },
      {
        type: "p",
        text: "Measure the canopy against the kitchen door. Most hoods pass if the flue is separate. A canopy that still has the chimney attached will catch the top of the frame. Split those sections before the day if they slide. Tell us the floor and whether the building wants the service lift booked. We carry from any floor and sweep the kitchen we have crossed. We do not fit the new hood, and we do not plaster the screw holes. In a tower, do not leave the canopy in the corridor while you wait for the lift. It blocks the landing, and the edges are sharp.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. Metal is recycled where that is possible. We do not buy the hood as scrap, and we do not issue a recycling certificate.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the hood off the wall?" },
      {
        type: "p",
        text: "No. Have it unplugged or isolated, and taken down, before we arrive. We collect the pieces once they are on the floor or stacked out of the way.",
      },
      { type: "h3", text: "Can the hood go with the old oven?" },
      {
        type: "p",
        text: "Yes, if both are already free and both are in the photos. A hood still on the wall is not part of an oven collection.",
      },
      { type: "h3", text: "Do you take the outside vent as well?" },
      {
        type: "p",
        text: "No. The cowl on the outside wall stays, unless your own contractor has already removed it and left it with the hood. We do not work on the exterior.",
      },
    ],
  },
  {
    slug: "bathtub-disposal-dubai",
    title: "Bathtub disposal in Dubai: once the tub is free",
    description:
      "Bathtub disposal in Dubai after the tub is free of the waste and the wall: acrylic or metal, how it leaves a small bathroom, and what we will not disconnect.",
    date: "2026-12-19",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Bathtub disposal in Dubai is the tub itself, once a fitter has freed it from the waste, the taps and the wall. Acrylic, steel and cast iron do not weigh the same, and they do not flex the same way through a bathroom door. We collect the tub when it is loose. We do not disconnect the plumbing, and we do not jack a tub out of a tiled surround.",
      },
      {
        type: "p",
        text: "Photograph the tub, the doorway, and the path to the front door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Loose, or it stays in the bathroom",
        body: "A tub still on the waste pipe, or still built into the tiles, is not ready. Have it released first.",
      },
      { type: "h2", text: "Acrylic, steel or cast iron" },
      {
        type: "p",
        text: "Say what it is made of. An acrylic tub is light enough for two people if the path is clear, and it cracks if it is dropped on a corner. A pressed-steel tub is stiffer. A cast-iron tub is a different job again: it does not flex, and it needs a clear, straight route and enough people. Do not guess that every tub is the light modern kind. A photo of the underside, or of the rim, is enough for us to tell.",
      },
      {
        type: "p",
        text: "This is not the shower screen. That guide is the glass panels once they are off the wall. A screen can leave on the same day as the tub, but they are different pieces. Show both if both are going. Our [shower screen guide](/blog/shower-screen-disposal-dubai) is only the glass and the frame.",
      },
      { type: "h2", text: "Free it before collection" },
      {
        type: "p",
        text: "A plumber or the bathroom fitter disconnects the waste and the taps, and caps what must stay live. We do not do that. If water is still connected, we leave the tub. The same person cuts or lifts the tub out of the tiled apron. Silicone and a row of tiles are part of releasing it, not part of carrying it.",
      },
      {
        type: "p",
        text: "Do not smash a tub in the bathroom to make it smaller. Acrylic shatters into sharp curls. Cast iron does not break into handy pieces. A whole tub, turned on its side if the door allows, is safer than a pile of shards in the bath.",
      },
      {
        type: "p",
        text: "The panel on the front of the tub, if it is a plastic or tiled skin, comes off with the release. Bag loose tiles. A tap you are keeping should already be off the rim and set aside. A tap you are throwing can be taped to the tub or bagged so it does not drop on the stair. Feet or a plinth still bolted to the underside should be in the photo, because they change how the tub sits on the stair.",
      },
      { type: "h2", text: "The bathroom door is the limit" },
      {
        type: "p",
        text: "Measure the door, not the bathroom. Many Dubai apartment bathrooms have a door narrower than the tub is long. The tub then has to stand on end, which needs ceiling height and a turn into the hall. If that turn is a right angle into a corridor, photograph it. A tub that fits the bathroom door can still stick at the flat's front door.",
      },
      {
        type: "p",
        text: "Clear the path. A bath mat, a bin and a glass shelf are what get broken when a tub swings. Protect marble in the hall if the rim will scrape. We carry from any floor. Tell us the floor and whether the building wants the service lift booked. A tub does not go in a passenger lift the building has closed to goods, and it does not go over a balcony rail. If the only route is a spiral stair in an older flat, say so in the photos. A long tub will not turn inside a tight spiral, and the quote has to allow for that before anyone lifts it.",
      },
      {
        type: "p",
        text: "Who is responsible for the rest of a bathroom refit, including tiles and old fittings, sits in the [renovation waste rules](/blog/renovation-waste-rules-dubai). This page is the tub. Bagged tiles can share the visit when the photos show them. We do not retile, and we do not fit the new bath.",
      },
      { type: "h2", text: "After it is out" },
      {
        type: "p",
        text: "We sweep the bathroom we have crossed. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. We do not buy the tub as scrap, and we do not issue a recycling certificate for the metal or the acrylic.",
      },
      {
        type: "p",
        text: "A sound acrylic tub sometimes finds a buyer if it is out, clean, and not yellowed. Give that a short deadline before the fitter needs the room. A cracked rim, or a cast-iron tub you cannot honestly lift to a buyer's door, is a collection.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you disconnect the bath waste?" },
      {
        type: "p",
        text: "No. A plumber or your fitter does that, and caps the pipe. We collect the tub after it is free.",
      },
      { type: "h3", text: "Can the shower screen and the tub go together?" },
      {
        type: "p",
        text: "Yes, if the screen is already off the wall and wrapped, and the tub is already free, and both are in the photos. One still fixed does not ride with the other.",
      },
      { type: "h3", text: "Do you take a jacuzzi tub?" },
      {
        type: "p",
        text: "Only the shell, once the pump and the pipework are disconnected by your contractor and the tub is empty of water. Tell us if a motor is still attached. We do not drain it, and we do not unwire it.",
      },
    ],
  },
  {
    slug: "ceiling-fan-disposal-dubai",
    title: "Ceiling fan disposal in Dubai: after it's down",
    description:
      "Ceiling fan disposal in Dubai once the fan is off the ceiling: blades, a light kit, and who isolates a hard-wired supply before collection.",
    date: "2026-12-20",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Ceiling fan disposal in Dubai starts when the fan is already off the ceiling. Blades, a motor housing and sometimes a light kit come down as one small load. We collect those pieces once the power is dead. We do not unscrew a fan from a high ceiling, and we do not disconnect a hard-wired cable.",
      },
      {
        type: "p",
        text: "Photograph the fan, or the parts if they are already down, and the room they are in. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Down, and the cable safe",
        body: "A fan still on the ceiling stays there. Bare wires in the rose are an electrician's job, not a bag for the crew.",
      },
      { type: "h2", text: "What kind of fan it is" },
      {
        type: "p",
        text: "Say whether it is blades only, or blades with a light. A pull-chain fan, a remote-control fan and a fan on a wall switch all leave the same way once they are down. The difference is who isolates them. A plug is rare. Most Dubai fans are wired into a ceiling rose.",
      },
      {
        type: "p",
        text: "This is not a cooker hood. A hood is metal above a hob, and that job is in the [cooker hood guide](/blog/cooker-hood-disposal-dubai). A fan is the set of blades in a bedroom or a majlis. It is also not an air conditioner. Our [AC guide](/blog/ac-unit-disposal-dubai) is about refrigerant and a unit a technician has already taken off the wall. A ceiling fan has no gas to recover.",
      },
      {
        type: "p",
        text: "A fan with a long downrod, common in villas with high ceilings, is longer than it looks in a photo taken from the floor. Include the rod in the picture if it is still attached, or lay it next to the motor if it is already off.",
      },
      { type: "h2", text: "Isolate it, then take it down" },
      {
        type: "p",
        text: "Switch off the breaker for that room, or have an electrician do it, before anyone opens the canopy. If you are not sure the cable is dead, stop. We will not test it, and we will not tape a live conductor. The person who takes the fan down leaves the wires safe in the rose. A blank plate, or the new fitting, is their work. We do not make good the ceiling.",
      },
      {
        type: "p",
        text: "Two people should hold a fan while the last screw comes out. A motor that drops onto a tiled floor cracks, and the blades swing. Do not stand on a chair on a bed. If the ceiling is too high for a normal ladder, that ladder and the person using it are arranged by you. We arrive after the fan is on the floor.",
      },
      {
        type: "p",
        text: "Take the blades off if they unbolt, and bag the screws. Blades still on the motor catch a door. A glass shade on the light kit should be wrapped, or removed and boxed. Say if the shade is already broken. Coil the cable and tape it to the housing.",
      },
      { type: "h2", text: "Blades, shades and the downrod" },
      {
        type: "p",
        text: "Stack the blades flat. They bend if you lean them in a corner and then load other furniture on them. A bent blade is still waste, but a sharp edge from a cracked blade needs a wrap. The downrod is a thin tube. Do not leave it where someone will trip. Tape it to the motor or lay it with the blades.",
      },
      {
        type: "p",
        text: "Remote controls and wall senders are small. Bag them with the screws if they are going. A receiver still stuffed inside the canopy can stay there. You do not need to open the housing to find it. A wall plate you are keeping should already be back on the switch. Do not leave the switch hanging by its wires for us to find.",
      },
      {
        type: "p",
        text: "If several fans are coming out of one villa, count them. A 'few fans' that is six motors and eighteen blades is a different pile from one fan in a bedroom. Photograph the stack, not only the first ceiling.",
      },
      { type: "h2", text: "Getting the pieces out" },
      {
        type: "p",
        text: "A single fan fits a car, and it also fits a mixed collection if we are already there for other items. Tell us the floor. We carry from any floor and sweep where we have picked the pieces up. We do not fit a replacement fan, and we do not plaster screw holes. In a villa, fans from the majlis and the bedrooms can go in one visit if they are all down and stacked in one room. Leave them scattered on five ceilings and the visit is five ladders we will not climb.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. We do not buy the motor as scrap, and we do not issue a recycling certificate. A working fan sometimes finds a neighbour if the blades are straight and the wiring is still safe to reconnect. That reconnect is their electrician, not us.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the fan off the ceiling?" },
      {
        type: "p",
        text: "No. Have it isolated and taken down first. We collect the motor, the blades and the rod once they are down.",
      },
      { type: "h3", text: "Can a fan with a broken blade still go?" },
      {
        type: "p",
        text: "Yes. Wrap the broken blade so the edge is covered, and say so in the photo. It does not need to spin.",
      },
      { type: "h3", text: "Do you take the light fitting as well?" },
      {
        type: "p",
        text: "Yes, if it is part of the fan or it is already off the ceiling and in the same photos. A separate chandelier still hanging is not included.",
      },
    ],
  },
  {
    slug: "water-cooler-disposal-dubai",
    title: "Water cooler disposal in Dubai: bottle or plumbed",
    description:
      "Water cooler disposal in Dubai for a bottled or plumbed unit: empty it first, return a hired bottle, and keep it separate from a fridge.",
    date: "2026-12-20",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Water cooler disposal in Dubai is the freestanding cabinet that chills drinking water, not the tank that heats a shower. A bottle cooler and a plumbed cooler both have to be empty before they move. We collect the cabinet once it is unplugged, drained, and off any water pipe. We do not disconnect plumbing.",
      },
      {
        type: "p",
        text: "Photograph the cooler, the bottle if one is still on it, and the drip tray. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Empty, and off the pipe",
        body: "A full bottle, or a unit still plumbed in, stays where it is. Drain it, and have a plumber release a plumbed one, before the crew arrives.",
      },
      { type: "h2", text: "Bottle cooler or plumbed cooler" },
      {
        type: "p",
        text: "A bottle cooler has a large bottle on top, or a bottle in the bottom cabinet. The bottle may belong to the company that refills it. Return it to them if it is hired. We do not collect a stack of hired bottles as if they were junk, and we do not pay a deposit on them.",
      },
      {
        type: "p",
        text: "A plumbed cooler is connected to the kitchen or pantry water supply, often under a sink or in an office pantry. A plumber or the building's maintenance team isolates that pipe and caps it. We will not undo the fitting. If we arrive and it is still connected, the cooler stays.",
      },
      {
        type: "p",
        text: "This is not the geyser or the storage tank for the bathroom. That job is the [water heater guide](/blog/water-heater-disposal-dubai). It is also not the ice and water dispenser built into a fridge. Our [fridge guide](/blog/how-to-dispose-of-a-fridge-in-dubai) covers that appliance, including a plumber for a plumbed ice maker. Use this page for the standalone cooler.",
      },
      { type: "h2", text: "Empty it before it moves" },
      {
        type: "p",
        text: "Take the bottle off. Drain the cold tank and the hot tank if the cooler has both, using the taps, into a bucket. A cooler that still holds water will leak in a lift the moment it tilts. Leave the drip tray empty. Unplug the machine and coil the cable. Do not cut the cable.",
      },
      {
        type: "p",
        text: "Let a hot tank cool before you drain it. The water from that tap can scald. If you are not sure which tap is hot, wait and run a little into a cup before you commit a bucket. Do not tip the whole cabinet to hurry it.",
      },
      {
        type: "p",
        text: "Wipe the bottle seat. Standing water there drips down someone's back on the stairs. If the cooler smells because a bottle sat empty for months, say so. We still take it. We would rather know than open a cupboard in the truck and find it. Cups, a spare tap and a leaked bottle ring belong in a bag, not loose in the drip tray where they rattle out.",
      },
      { type: "h2", text: "Home, office and the way out" },
      {
        type: "p",
        text: "A cooler in a villa pantry is a short carry if the path is clear. A cooler in an office pantry may need the goods lift and a time the building allows contractors. Tell us the floor, and whether reception has to book the lift. We carry from any floor and sweep where we have taken it from.",
      },
      {
        type: "p",
        text: "The cabinet is taller than it is wide. It passes most doors upright. Do not lay it on its hot-tank side if you can avoid it, even after draining. The compressor, if you can hear one at the back, sits low. Keep that end down when you must tilt it through a door. A cooler wedged beside a fridge needs the fridge door shut and the gap clear. Measure that gap if the cooler has to come out sideways. Say if the feet are rusted to the floor tiles, because a seized foot changes the lift.",
      },
      {
        type: "p",
        text: "If the cooler is leaving with a desk and a chair, show all of them. One photo of a white box in a corner is not the desk. Cups, a kettle and a spare bottle are easy to leave behind a door. Point them out if they are going.",
      },
      { type: "h2", text: "What we will not take with it" },
      {
        type: "p",
        text: "We do not take a full bottle of water as waste, and we do not pump a plumbed line. We do not buy the compressor as scrap. Metal and plastic are recycled where that is possible. We do not issue a recycling certificate. A stained drip tray is still part of the cabinet. You do not need to replace it before we collect.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. A cooler that still chills, and is not hired, sometimes finds another pantry. Give that a few days. A leaking tap, or a cabinet you cannot describe as clean inside, is a collection.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you disconnect a plumbed water cooler?" },
      {
        type: "p",
        text: "No. A plumber or building maintenance isolates the supply and caps the pipe. We collect the cabinet after that, once it is drained and unplugged.",
      },
      { type: "h3", text: "Do you take the large water bottle?" },
      {
        type: "p",
        text: "Only if it is yours, empty, and you want it gone. A hired bottle goes back to the supplier. Do not leave a full bottle for us to carry as junk.",
      },
      { type: "h3", text: "Is this the same as a fridge with a water dispenser?" },
      {
        type: "p",
        text: "No. A dispenser built into a fridge leaves with the fridge, after any water pipe on that fridge is disconnected. This page is the separate cooler cabinet.",
      },
    ],
  },
  {
    slug: "microwave-disposal-dubai",
    title: "Microwave disposal in Dubai: countertop or built in",
    description:
      "Microwave disposal in Dubai for a countertop or a built-in unit: unplug it, pack the glass plate, and free a housed one before collection.",
    date: "2026-12-21",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Microwave disposal in Dubai depends on whether the oven sits on the counter or inside a housing. A countertop microwave unplugs and lifts off. A built-in one is screwed into a cabinet and often has a trim kit. We collect it once it is free and unplugged. We do not cut it out of a carcass, and we do not disconnect a hard-wired spur.",
      },
      {
        type: "p",
        text: "Photograph the front, the plug or the housing, and the glass plate if it is still inside. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Unplugged, and out of the hole",
        body: "A microwave still screwed into a tall housing stays there. Have it released, then we carry the box.",
      },
      { type: "h2", text: "Countertop or built in" },
      {
        type: "p",
        text: "A countertop microwave is a complete box with its own plug, usually above a fridge or at the end of a run. Lift it only when the turntable, the roller ring and the glass plate are out or taped so they cannot smash. The plate is the part that breaks in a stairwell.",
      },
      {
        type: "p",
        text: "A built-in microwave sits in a housing, sometimes above a conventional oven, with a frame that hides the gap. The screws are in that frame or in the cabinet sides. The person changing the kitchen takes those out. We are not kitchen fitters. If the trim is still on, the unit is wider than the opening and it will not slide.",
      },
      {
        type: "p",
        text: "This is not the full-size cooker. Our [oven guide](/blog/oven-disposal-dubai) is the gas or electric range. A microwave is the small oven, countertop or housed. If you are dropping a single small appliance at a public point, check what that point actually accepts in our [appliance drop-off guide](/blog/where-to-drop-off-used-appliances-dubai). A housed microwave will not fit a kiosk slot.",
      },
      { type: "h2", text: "Unplug it and empty it" },
      {
        type: "p",
        text: "Pull the plug. If the microwave is on a fused spur with no plug, leave that to an electrician. Do not cut the cable. Coil a plug-in cable and tape it to the back so it cannot catch a hand.",
      },
      {
        type: "p",
        text: "Take out the glass plate and the roller. Wrap the plate in a tea towel or cardboard. A loose plate in the cavity becomes a crack the first time the box tilts. Empty any food. A smell is fine to mention. We still take it. Wipe the door seal if it is wet so the stair stays dry.",
      },
      {
        type: "p",
        text: "The door should latch. If the latch is broken, tape the door shut. An open door doubles the width and catches the frame. Say so in the photo. A microwave that was used over a hob often has grease on the underside. That film marks a white wall if you stand the box against it. Wipe it, or put cardboard under the box while it waits.",
      },
      { type: "h2", text: "A housing is not the microwave" },
      {
        type: "p",
        text: "The cupboard around a built-in microwave can stay if you are keeping the kitchen. Only the appliance goes. If the whole run is waste, the housing can travel in the same visit once it is unscrewed, as kitchen furniture, not as part of the microwave's weight. Show both in the photos if both are going. A shelf that was cut around the microwave often has a notch. That shelf is cabinet waste, not part of the oven, and it should be stacked with the housing rather than left balanced on the worktop.",
      },
      {
        type: "p",
        text: "Do not tip a built-in unit forward out of the hole until the screws are out. The trim will tear the cabinet edge, and the unit can drop onto the oven below. Slide it onto a board or have someone take the weight. In a tower kitchen the worktop run is often tight against a wall. The unit then comes out towards you, not sideways. Clear the kettle and the chopping board before that pull, or they go with it.",
      },
      { type: "h2", text: "Getting the box out" },
      {
        type: "p",
        text: "A countertop microwave fits most doors and most car boots. It is still awkward if the plate is loose and the cable trails. Tell us the floor if it is part of a larger collection. We carry from any floor and sweep where we have taken it from. We do not fit the replacement, and we do not fill the hole in the housing. In a studio flat the microwave is often the only appliance leaving. That is still a normal job. Put the plate in a bag on top of the box so it is not left on the counter.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. We do not buy it as scrap, and we do not issue a recycling certificate. A working microwave sometimes goes to a neighbour. A dead one, or one with a cracked door, is a collection.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you remove a built-in microwave from the cabinet?" },
      {
        type: "p",
        text: "No. Have the screws and the trim released first. We collect the unit once it slides free.",
      },
      { type: "h3", text: "Can it go with the old oven?" },
      {
        type: "p",
        text: "Yes, if both are already free and both are in the photos. A microwave still in the housing is not part of an oven load.",
      },
      { type: "h3", text: "Do you take the glass plate if it is already cracked?" },
      {
        type: "p",
        text: "Yes. Wrap it, or tape it inside a box, and say there is broken glass. Do not leave shards loose in the cavity.",
      },
    ],
  },
  {
    slug: "chest-of-drawers-disposal-dubai",
    title: "Chest of drawers disposal in Dubai: take them out",
    description:
      "Chest of drawers disposal in Dubai: empty it, take the drawers out, and measure the carcase against the door before a crew collects it.",
    date: "2026-12-21",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Chest of drawers disposal in Dubai is easier once the drawers are out. The carcase is a box. Full of clothes, it is a dead weight that will not turn in a Dubai apartment corridor. We collect the carcase and the drawers after you have emptied them. We take flat-pack apart where the cams allow. We do not split a solid carcase to make it lighter.",
      },
      {
        type: "p",
        text: "Photograph the front, one side so the depth shows, and the narrowest door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Drawers out, clothes out",
        body: "A chest still full of clothes is not ready. Empty it, and stack the drawers beside the carcase, before the crew arrives.",
      },
      { type: "h2", text: "Empty it, then take the drawers out" },
      {
        type: "p",
        text: "Clothes, documents and small valuables come out first. People leave passports in a sock drawer. Check every drawer, including the shallow one at the top. Then lift the drawers out. Most lift once they are fully open, past a stop. If a stop blocks them, look for a plastic tab on the runner and press it. Do not yank until the runner tears out of the chipboard.",
      },
      {
        type: "p",
        text: "Stack drawers nested if they fit, or on their backs so the fronts do not scratch. Bag loose knobs. A mirror on a drawer front, or a glass top, gets taped. Say if a runner is already broken, because that drawer will not sit in the carcase for the carry and has to travel separately. Count the drawers in the message. A missing drawer is the one a buyer, or we, will ask about on the day.",
      },
      { type: "h2", text: "Flat-pack or solid wood" },
      {
        type: "p",
        text: "A flat-pack chest often comes apart at cam locks once the drawers and the back are off. Only do that if you know the fixings. A half-loosened cam leaves a wobbly box that collapses on the stair. If you are not sure, leave it whole and let us see it. We dismantle furniture where it needs to come apart to pass a door. We do not rebuild it.",
      },
      {
        type: "p",
        text: "Solid wood, or a chest with a marble top, usually stays one piece. The top may lift if it is only sitting on dowels. If it is glued, do not hammer it off. A cracked marble top is harder to carry and the chips cut. Tape a hairline crack and tell us.",
      },
      {
        type: "p",
        text: "This is not a fitted wardrobe. Our [wardrobe guide](/blog/wardrobe-disposal-dubai) is the tall unit with doors and a hanging rail. A chest is the low or mid-height drawer unit. A tallboy is still a chest if it is drawers rather than a hanging wardrobe. Say how many drawers, because five and eight are different widths on the stair.",
      },
      { type: "h2", text: "The door and the stair" },
      {
        type: "p",
        text: "Measure the carcase without the drawers, at the widest point, against the door frame. Feet and a cornice add height. A chest that looks fine in the bedroom sticks when it is tilted through a bathroom-width corridor in an older flat. Photograph the turn, not only the furniture.",
      },
      {
        type: "p",
        text: "Stairs need the drawers out. A full chest changes balance on a landing. Our guide to [furniture when there is no lift](/blog/heavy-furniture-removal-without-lift-dubai) covers landings in general. A chest is shorter than a wardrobe and heavier than it looks if anyone has left the drawers in. Clear rugs that slip. We carry from any floor.",
      },
      {
        type: "p",
        text: "Tell us the floor and whether the building wants the service lift booked. Do not book a passenger lift the building has closed to goods. A chest does not go over a balcony. Protect marble if the feet are raw wood or metal. In a villa the chest often leaves through a side door that is shorter than the front door. Measure that door too. A carcase that passes the bedroom can still jam under a maid's-room lintel.",
      },
      { type: "h2", text: "One chest or a bedroom set" },
      {
        type: "p",
        text: "A chest often leaves with a bed and a bedside table. Show the set if the set is going. One chest on its own is a normal small job. We sweep where we have carried. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      {
        type: "p",
        text: "A sound chest in solid wood sometimes sells if the runners work. Give a listing a few days, with the drawers in the photos so a buyer can see the count. A swollen chipboard base, or missing runners, will not sell before a handover. Then it is a collection. We do not buy it as scrap. If a buyer is collecting it themselves, they still need the same empty carcase and the same door measurement you would send us.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do I have to take the drawers out?" },
      {
        type: "p",
        text: "Yes, before we arrive, if you can. A chest that still has every drawer in it is heavier and wider to tilt. If a drawer is jammed, say so and leave that one. We will see it in the photo.",
      },
      { type: "h3", text: "Will you take the chest apart?" },
      {
        type: "p",
        text: "Where it is flat-pack and the fixings allow, and the door will not pass otherwise, yes. We do not saw a solid carcase in half.",
      },
      { type: "h3", text: "Can two chests go on the same visit?" },
      {
        type: "p",
        text: "Yes, if they are at the same address and both are in the photos. Count the drawers on each so the price matches the pile.",
      },
    ],
  },
  {
    slug: "toilet-disposal-dubai",
    title: "Toilet disposal in Dubai: after the plumber's done",
    description:
      "Toilet disposal in Dubai once the pan, cistern or basin is off the pipes: drain and clean it, keep the ceramic whole, and know what we will not disconnect.",
    date: "2026-12-22",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Toilet disposal in Dubai starts after a plumber has shut off the water, freed the pan and cistern, and capped the pipes. The same goes for a wash basin, its pedestal and the vanity under it. We collect the pieces once they are loose, drained and clean. We do not disconnect plumbing, and we do not break ceramic out of a floor or a wall.",
      },
      {
        type: "p",
        text: "Photograph each piece, the bathroom door, and the route to the front door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Off the pipes, and empty",
        body: "A toilet that still flushes, or a basin still on its tap, stays where it is. Have it released and capped first.",
      },
      { type: "h2", text: "Pan, cistern, basin or vanity" },
      {
        type: "p",
        text: "A close-coupled toilet is a floor pan with the cistern bolted on top. It comes off as two pieces, and it should travel as two pieces. A wall-hung pan sits on a steel frame hidden in the wall, with the cistern behind a panel. The pan can come away. The frame and the concealed cistern are part of the wall, so they belong to whoever is opening it up.",
      },
      {
        type: "p",
        text: "A pedestal basin is a bowl on a ceramic leg. A vanity is a cabinet, often with a stone or composite top and a basin set into it. Say which you have. A marble top on a vanity is heavier than the cabinet under it and goes as a separate piece once it is lifted. We collect the cabinet as bathroom furniture, emptied of toiletries and cleaning bottles.",
      },
      {
        type: "p",
        text: "This page is the sanitary ware. A bath has its own [bathtub guide](/blog/bathtub-disposal-dubai), and glass panels are in the [shower screen guide](/blog/shower-screen-disposal-dubai). If the whole bathroom is being stripped, they can all leave on one visit when the photos show everything.",
      },
      { type: "h2", text: "Disconnected, drained and clean" },
      {
        type: "p",
        text: "The plumber or the bathroom fitter closes the isolation valve, unhooks the supply, and frees the pan from the soil pipe. They also cap or plug that pipe so the bathroom does not smell of drains for the rest of the refit. We do not do any of that. If a tap still turns on at the basin, the basin is not ready.",
      },
      {
        type: "p",
        text: "Flush the cistern dry before it comes off, then sponge out what is left in the pan's trap. A pan always holds some water. Tip it into the open pipe before it is capped, not across the bathroom floor. Clean the bowl and the rim. A toilet is fine to collect once it has been cleaned like any other day. It is not fine with a bowl of standing water.",
      },
      {
        type: "p",
        text: "Unscrew the seat and bag it, or tape the lid shut. A loose lid swings open on a stair and snaps at the hinge. Put the bolts, washers and brackets in one bag and tape it to the cistern, so small metal is not left on the bathroom floor for the tiler to kneel on.",
      },
      { type: "h2", text: "Keep the ceramic whole" },
      {
        type: "p",
        text: "Do not smash a toilet to make it lighter. Vitreous china breaks into thick blades with edges as sharp as glass, and a bag of them cuts through the plastic and the hand under it. A whole pan has a shape you can hold. Broken pieces do not.",
      },
      {
        type: "p",
        text: "The cistern lid is the part that breaks first, because it sits loose. Take it off, wrap it in cardboard and stand it on its edge. If something is already cracked, tape the crack and tell us in the message. Shards that have already come off go in a closed, taped box marked as broken ceramic, not in an open rubble bag. Our guide to [bagging rubble and tiles](/blog/how-to-bag-rubble-for-collection) covers the rest of the bathroom floor.",
      },
      { type: "h2", text: "Getting it out of the building" },
      {
        type: "p",
        text: "A ceramic pan is heavy for its size and awkward to grip, because nothing on it is a handle. Carry it upright, never by the rim. Clear the path of bath mats and wet tiles first. In a tower, tell us the floor and whether the building wants the service lift booked. Sanitary ware is renovation waste, so follow your building's rule on which lift it may use.",
      },
      {
        type: "p",
        text: "We carry from any floor and sweep the route we have used. We do not fit the new toilet, seal the floor, or replace a cistern panel. Who is responsible for the wider refit, and what a contractor should be removing themselves, is in our [renovation waste rules guide](/blog/renovation-waste-rules-dubai). On a villa refit the old suite often waits in the garden for days. Keep it off the drive and away from the gate, so it is not mistaken for something left out for the municipal truck.",
      },
      {
        type: "p",
        text: "Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job. A used toilet seldom finds a buyer. A boxed, unused basin left over from the fit-out sometimes does, so give that a listing before it goes on our truck.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the toilet off the floor?" },
      {
        type: "p",
        text: "No. A plumber or your fitter disconnects it and caps the soil pipe. We collect it once it is free and drained.",
      },
      { type: "h3", text: "Can a wall-hung frame go with the pan?" },
      {
        type: "p",
        text: "Yes, if your contractor has already taken it out of the wall and it is in the photos. We do not open the wall to reach it.",
      },
      { type: "h3", text: "Does the vanity have to be empty?" },
      {
        type: "p",
        text: "Yes. Take out toiletries, medicines and cleaning products first. Half-used chemicals are not part of the collection, and a leaking bottle inside a cabinet soaks the board.",
      },
    ],
  },
  {
    slug: "mirror-disposal-dubai",
    title: "Mirror disposal in Dubai: wall mirrors and big frames",
    description:
      "Mirror disposal in Dubai for wall, floor and wardrobe mirrors: who takes it down, how to tape and wrap the glass, and what to do with a broken one.",
    date: "2026-12-22",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Mirror disposal in Dubai is easy once the mirror is off the wall, taped and wrapped. Then it is a careful carry, not a risk. We collect wall mirrors, floor mirrors and mirrored doors once they are down and on the floor. We do not prise a glued mirror off a wall, and we do not disconnect a lit bathroom cabinet.",
      },
      {
        type: "p",
        text: "Photograph the mirror, its back or its fixings if you can see them, and the route to the front door. Send those on WhatsApp and we reply with a fixed price before anything moves. There is no call-out fee.",
      },
      {
        type: "callout",
        title: "Down, taped and on its edge",
        body: "A mirror still hanging is not ready. Once it is down, tape it and stand it upright where nobody can knock it.",
      },
      { type: "h2", text: "Hung, clipped or glued" },
      {
        type: "p",
        text: "How a mirror comes down depends on how it went up. A framed mirror on a hook, a wire or a wooden cleat lifts up and off. That needs two people for anything wider than your arms. One holds the weight while the other guides the bottom edge off the wall.",
      },
      {
        type: "p",
        text: "A frameless mirror is often held by metal clips screwed into the wall. Someone has to hold the glass while the last clip comes off, or it drops straight onto the basin. A mirror glued flat to the wall, common in Dubai bathrooms and gym rooms, is a job for a contractor. The adhesive can pull plaster with it, and the glass can snap halfway.",
      },
      {
        type: "p",
        text: "A bathroom mirror cabinet with lights or a demister is wired in. An electrician isolates and disconnects it first. Leave the cable safe and the cabinet empty, and we collect it once it is down.",
      },
      { type: "h2", text: "Tape and wrap before anyone lifts it" },
      {
        type: "p",
        text: "Run masking tape in a large cross from corner to corner on the glass. Tape does not stop a mirror breaking. It holds the pieces together if it does. Then cover both faces with flattened boxes or a blanket and tape the edges and corners. Corners are where a mirror takes a knock in a doorway.",
      },
      {
        type: "p",
        text: "Write \"glass\" on the wrapping. Stand the mirror on its edge against a wall, on a towel or a piece of cardboard, never lying flat on tiles. A large mirror lifted flat from the middle bends and cracks. It is carried upright, by two people on the edges.",
      },
      {
        type: "p",
        text: "Wipe the back of an old bathroom mirror before you wrap it. Black spotting at the edges, where the silvering has gone, is common on old bathroom mirrors. It does not change the collection, but it shows in the photo and tells us the backing is soft.",
      },
      { type: "h2", text: "Floor mirrors, ornate frames and mirrored doors" },
      {
        type: "p",
        text: "A full-length floor mirror is tall rather than heavy. It catches on ceiling lights and door frames when it is tilted, so measure it against the lowest point on the route. A gilt or carved frame can weigh more than the glass. Say if the frame is plaster, because plaster mouldings chip as soon as they touch a wall.",
      },
      {
        type: "p",
        text: "A dressing table mirror usually unbolts from the table, and the two travel separately. Sliding wardrobe doors with mirror panels are part of the wardrobe. Our [wardrobe guide](/blog/wardrobe-disposal-dubai) explains how those doors come off the track. A glass table top is a different shape again, and is in the [dining table guide](/blog/dining-table-disposal-dubai).",
      },
      { type: "h2", text: "A broken mirror" },
      {
        type: "p",
        text: "If it has already cracked, leave it in the frame if you can, and tape over the whole surface. Pieces that have fallen out go in a closed, taped box, marked as broken glass. Do not put them in a bin bag. They cut through it and into the person who picks it up.",
      },
      {
        type: "p",
        text: "Do not leave a mirror, whole or broken, beside the building's bins or in the bin room. Security staff and cleaners move those areas by hand. Tell us there is broken glass in the message, so the crew knows before they lift anything.",
      },
      { type: "h2", text: "Getting it out, and other options" },
      {
        type: "p",
        text: "In a tower, a tall mirror may not stand up in the passenger lift, and laying it diagonally is how it cracks. Tell us the floor and whether the building wants the service lift booked. In a villa, the stair turn is the limit, so photograph it. We carry from any floor, protect the corners on the way out, and sweep where we have been.",
      },
      {
        type: "p",
        text: "A good framed mirror often sells or finds a new home, especially in a moving-out sale. Give it a few days with a clear photo and its measurements. A large mirror with spotting at the edges, or one that was glued and came off in pieces, will not. Then it is a collection. Same-day collection happens only when a slot is free. It is not guaranteed. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Payment is after the job.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the mirror off the wall?" },
      {
        type: "p",
        text: "No. Have it taken down first, whether it hangs on a hook or is glued. We collect it once it is on the floor and wrapped.",
      },
      { type: "h3", text: "Can several mirrors go in one visit?" },
      {
        type: "p",
        text: "Yes, if they are at the same address and all of them are in the photos. Wrap each one separately. Glass on glass scratches and cracks in transit.",
      },
      { type: "h3", text: "Is a mirrored wardrobe door priced as a mirror?" },
      {
        type: "p",
        text: "It goes with the wardrobe it came from. Show the whole unit, and say if the doors are already off the track.",
      },
    ],
  },
  {
    slug: "massage-chair-disposal-dubai",
    title: "Massage chair disposal in Dubai: heavy and wired",
    description:
      "Massage chair disposal in Dubai: unplug it, check which parts come off, decide if it's worth selling, and plan the lift before a crew collects it.",
    date: "2026-12-22",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Massage chair disposal in Dubai is a two-person carry, not a bin job. The chair is full of motors, rollers and a steel frame, so it is far heavier than a recliner of the same size. Unplug it, take off any parts that come off without tools, and book a collection with the lift or the stairs in mind.",
      },
      {
        type: "p",
        text: "This guide is about the full-body massage chair: the one in the corner of the living room or the study that nobody sits in any more. Ordinary recliners and sofa beds are covered in our sofa guide. The questions here are weight, the wiring, and whether anyone will buy it.",
      },
      {
        type: "callout",
        title: "Photograph the label as well as the chair",
        body: "Send a photo of the chair, the model label and the route to the door on WhatsApp. We reply with a fixed price, there is no call-out fee, and you pay after the job.",
      },
      { type: "h2", text: "Why massage chairs are heavier than they look" },
      {
        type: "p",
        text: "From the front, a massage chair looks like an armchair with a remote. Inside, it is a machine. The weight sits in the backrest, where the roller track and motors run, and in the base.",
      },
      {
        type: "ul",
        items: [
          "A roller mechanism runs the length of the backrest, on a steel track",
          "Air bags, pumps and hoses fill the arms, seat and leg rest",
          "The leg rest often has its own motor, and it swings out when the chair is tilted",
          "A control box and wiring loom run under the seat, with the power cable at the back",
        ],
      },
      {
        type: "p",
        text: "Older and larger chairs are the heaviest. A compact chair may be manageable for two people on a lift. A large zero-gravity model on the second floor of a villa with a turning staircase is a different job, and the photos tell us which one we are planning for.",
      },
      { type: "h2", text: "Before collection: unplug and take off what comes off" },
      {
        type: "p",
        text: "You don't have to take the chair apart. Doing the easy steps first makes the carry quicker and safer.",
      },
      {
        type: "ol",
        items: [
          "Return the chair to the upright position while it still has power, then switch it off and unplug it",
          "Coil the power cable and tape it to the back, so it doesn't catch under a foot on the stairs",
          "Take off loose pads, pillows and covers, and bag them",
          "If the manual says the backrest, arms or leg rest lift off, take them off and keep the screws in a taped bag. If it doesn't, leave it in one piece",
          "Clear a path from the chair to the door, and measure the tightest doorway against the chair's width and depth",
        ],
      },
      {
        type: "p",
        text: "If the chair has stuck in a reclined position and won't power up, say so. A chair stuck flat is longer and harder to turn through a doorway.",
      },
      { type: "h2", text: "Is it worth selling?" },
      {
        type: "p",
        text: "Sometimes. Working chairs from known brands, a few years old, do find buyers. Chairs with torn upholstery, a dead roller or a fault code mostly do not.",
      },
      {
        type: "ul",
        items: [
          "Worth listing: a working chair, clean, with the remote, the manual and a short video of every programme running",
          "Worth saying: the floor you are on and the lift size. A buyer has to move the chair too, and many will not",
          "Not worth listing: split leather, a chair that stops mid-programme, or one with no remote",
          "Not worth waiting for: a sale that is still open on the day your movers arrive",
        ],
      },
      {
        type: "p",
        text: "Our guide to [selling used furniture in Dubai](/blog/sell-used-furniture-dubai) explains where people list and when a sale stops being worth the effort. Give a massage chair a firm cut-off date. It is the hardest piece in the house for a private buyer to collect.",
      },
      { type: "h2", text: "Towers, villas and stairs" },
      {
        type: "p",
        text: "A massage chair goes out on a trolley where the floor allows, and by hand where it doesn't. Access is most of the planning.",
      },
      {
        type: "ul",
        items: [
          "Towers: book the service lift. Our guide to a [junk pickup from a Dubai tower](/blog/junk-pickup-from-a-dubai-tower) covers lift bookings and loading bays",
          "Measure the lift cabin. A chair that doesn't fit standing up may fit on its back, but only if the cabin is deep enough",
          "Villas: say which floor and whether the stairs turn. A turning staircase is where a heavy chair needs the most care",
          "Walk-ups: heavy pieces on stairs are covered in our guide to [furniture removal without a lift](/blog/heavy-furniture-removal-without-lift-dubai)",
        ],
      },
      {
        type: "p",
        text: "Our [furniture removal](/services/furniture-removal) crews dismantle what needs dismantling, carry from any floor and sweep up. Usable furniture is reused where its condition allows, and the rest is recycled or disposed of properly. Same-day is sometimes possible when a slot is free. It is never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Is a massage chair e-waste?" },
      {
        type: "p",
        text: "It has motors, a control board and wiring, so it is electrical as well as furniture. It is far too big for a small-electricals drop-off, so most people book a collection. Small items such as a spare remote or a power adapter can go to the routes in our [e-waste guide](/blog/e-waste-disposal-dubai).",
      },
      { type: "h3", text: "Can you take a massage chair that no longer works?" },
      {
        type: "p",
        text: "Yes. A dead chair is collected the same way as a working one. Tell us if it is stuck reclined, because that changes how it goes through doors.",
      },
      { type: "h3", text: "Do I need the manual?" },
      {
        type: "p",
        text: "No, but it helps. It shows which parts come off and how. If you don't have it, a photo of the model label lets us check before the day.",
      },
    ],
  },
  {
    slug: "door-disposal-dubai",
    title: "Door disposal in Dubai: old doors after a refit",
    description:
      "Door disposal in Dubai after a refit: check who owns the doors, get them off the hinges, wrap any glass panels, and book them out with the debris.",
    date: "2026-12-22",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Door disposal in Dubai is usually the last part of a refit. Once the old doors are off their hinges and the frames are out of the wall, they are collected with the rest of the renovation debris. Before any of that, check that the doors are yours to throw away. In a rented home, they almost certainly are not.",
      },
      {
        type: "p",
        text: "This guide covers internal doors, frames and the occasional old front or balcony door after it has been replaced. Sliding wardrobe doors belong with the wardrobe, and glass shower screens have a guide of their own.",
      },
      {
        type: "callout",
        title: "Stack them flat and count them",
        body: "Send a photo of the stacked doors and frames on WhatsApp, and say how many there are and whether any have glass. We reply with a fixed price, and you pay after the job.",
      },
      { type: "h2", text: "Check who owns the doors first" },
      {
        type: "p",
        text: "Doors are part of the property, not the contents. That matters more than it sounds.",
      },
      {
        type: "ul",
        items: [
          "Tenants: don't remove or replace doors without the landlord's written agreement. A missing door is a deduction from the deposit, not a clear-out",
          "Owners in a tower: front doors are often fire doors and may be covered by the building's rules. Ask building management before you change one",
          "Owners in a villa: the doors are yours, but a community may still want to approve visible changes such as a new front door",
          "Landlords between tenants: our [landlord property clearance guide](/blog/landlord-property-clearance-dubai) covers what goes and what stays",
        ],
      },
      {
        type: "p",
        text: "If you are not sure, ask in writing before the contractor starts. A door is easy to remove and expensive to match later.",
      },
      { type: "h2", text: "Off the hinges and out of the frame" },
      {
        type: "p",
        text: "Taking a door off its hinges is a carpentry job. Cutting a frame out of a wall is part of the building work. Both are for your contractor, a handyman or you, before we arrive.",
      },
      {
        type: "ol",
        items: [
          "Take off the handles, locks and hinges if you want to keep or sell them. Otherwise leave them on and say so",
          "Pull or bend over any nails and screws sticking out of the frames. Loose nails catch hands and lift walls",
          "Lay the doors flat on top of each other, largest at the bottom, with cardboard between any that have glass",
          "Tie long frame sections into bundles, and keep them apart from bags of rubble",
          "Keep the stack clear of the route, so the crew can carry other items past it",
        ],
      },
      {
        type: "p",
        text: "We collect doors and frames once they are free. Taking doors down and cutting frames out belong to the building work, so book that with your contractor and plan the collection for afterwards.",
      },
      { type: "h2", text: "Glass panels, fire doors and solid wood" },
      {
        type: "p",
        text: "Not every door weighs the same. The photos should show what each one is made of.",
      },
      {
        type: "ul",
        items: [
          "Hollow-core internal doors: light, and the easiest to move. They break if they are dropped on a corner",
          "Solid wood and fire doors: much heavier, and usually a two-person lift. Fire doors are built to be dense",
          "Doors with glass panels: tape a cross on the glass and cover both faces with cardboard. A cracked panel is taped before anyone lifts it",
          "Old aluminium or uPVC balcony doors: say if the glass is still in the frame. Large sheets need the same care as a shower screen. Our [shower screen guide](/blog/shower-screen-disposal-dubai) explains how to wrap one",
        ],
      },
      {
        type: "p",
        text: "Good-quality solid doors in standard sizes are sometimes worth offering to a neighbour or a carpenter before collection. Painted hollow doors with damage rarely are.",
      },
      { type: "h2", text: "Collecting doors with the rest of the debris" },
      {
        type: "p",
        text: "Doors are part of renovation waste, so they go with the tiles, the offcuts and the old fittings. Our guide to [construction waste rules for residents](/blog/renovation-waste-rules-dubai) explains why that waste can't go in household bins.",
      },
      {
        type: "ul",
        items: [
          "Towers: book the service lift for the debris collection. Long doors usually travel standing in the cabin, so measure its height",
          "Villas: stack the doors in the garage or the driveway, out of the sun if they are going to be reused",
          "Mixed jobs: bag the rubble separately, and leave doors and frames as a separate stack",
        ],
      },
      {
        type: "p",
        text: "Our [renovation debris removal](/services/construction-debris-removal) takes doors and frames, bagged rubble, tiles, gypsum offcuts and old fittings from small and mid-size refits. Usable items are reused where possible, and the rest is disposed of properly. For a large site with heavy demolition, a skip from a licensed contractor is the better option, and we'll say so.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take a door off its hinges?" },
      {
        type: "p",
        text: "Plan for it to be off before we arrive. Removing doors is part of the refit, so it sits with your contractor, a handyman or you. We collect the door once it is off the hinges and on the floor.",
      },
      { type: "h3", text: "What about sliding wardrobe doors?" },
      {
        type: "p",
        text: "Those belong with the wardrobe, not the refit. They lift off a track rather than hinges, and mirrored panels need wrapping. Our [wardrobe disposal guide](/blog/wardrobe-disposal-dubai) explains how they come off and how the carcase is taken out.",
      },
      { type: "h3", text: "Can I leave old doors beside the bins?" },
      {
        type: "p",
        text: "No. Renovation waste doesn't go in or beside household bins, and Dubai treats goods left near a waste container as a violation. Book a collection or ask your contractor to remove them.",
      },
      { type: "h3", text: "Do you take door frames with nails in them?" },
      {
        type: "p",
        text: "Yes, but bend over or pull any nails that stick out, and tie the frames into bundles. Loose frames with exposed nails are a hazard on the stairs and in the lift.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "suitcase-disposal-dubai",
    title: "Suitcase disposal in Dubai: old and broken luggage",
    description:
      "Suitcase disposal in Dubai for cracked hard-shells and worn luggage: remove smart batteries, check donation rules, nest bags, and book collection.",
    date: "2026-12-23",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Suitcase disposal in Dubai depends on whether the bag still rolls and zips. Clean, working luggage can be given away or sold locally, while cracked hard-shells, jammed zips and missing wheels belong in a bulky collection rather than a tower waste chute or a charity clothes bin. Remove any built-in battery or tracker before a case leaves the flat.",
      },
      {
        type: "p",
        text: "Send a photo of the suitcases stacked together on WhatsApp, and say whether they are going on their own or with other storeroom items. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Empty every zipped lining pocket",
        body: "Before a suitcase leaves your flat, open the divider zips and outer sleeves. Passports, spare house keys, boarding passes, Emirates ID copies and small tracking tags turn up inside old luggage more often than people expect.",
      },
      { type: "h2", text: "What to check inside before it leaves" },
      {
        type: "p",
        text: "Luggage sits at the top of a wardrobe or in a tower basement cage for years, so people forget what stayed inside after the last trip. Check every compartment once the cases are on the floor.",
      },
      {
        type: "ul",
        items: [
          "Outer front pockets and slim back sleeves, where flight paperwork, loyalty cards and luggage tags with your phone number and address stay tucked away",
          "Inner zipped mesh dividers and laundry pockets, which often hold travel adaptors, spare keys, foreign coins or sunglasses",
          "Personal name tags and airline barcode stickers on the handles, which are quick to tear off before the bag leaves",
          "Nested smaller bags, washbags or laptop sleeves stored inside a large check-in case",
        ],
      },
      {
        type: "p",
        text: "If you are emptying a whole apartment before relocating, luggage is usually only one part of the pile. Our guide to [leaving Dubai for good](/blog/leaving-dubai-for-good-furniture-and-appliances) sets out the order for everything else.",
      },
      { type: "h2", text: "Smart luggage, power banks and trackers" },
      {
        type: "p",
        text: "Modern cabin bags often come with a built-in USB power bank, an electronic scale or a Bluetooth tracker dropped into the lining. Treat those parts separately from the shell.",
      },
      {
        type: "ul",
        items: [
          "Removable smart-luggage batteries: unclip the pack and keep it out of the general load",
          "Non-removable or swollen lithium packs: tell us beforehand. Swollen or damaged lithium batteries are a fire risk and do not go in a mixed junk truck",
          "Coin-cell luggage trackers and digital scales: pop out the battery before the case is collected",
        ],
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide directs household batteries to a Smart Sustainability Oasis or an approved e-waste processor rather than general waste. Our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) explains where those cells go safely.",
      },
      { type: "h2", text: "Donate, sell or collect" },
      {
        type: "p",
        text: "A suitcase is made from mixed materials: polycarbonate or ABS shell, steel telescopic rods, nylon fabric, foam and rubber wheels. Because those layers are riveted and glued together, standard drop-off recycling bins do not take whole broken suitcases. That leaves three realistic routes.",
      },
      {
        type: "ul",
        items: [
          "Give away or donate: only if the zips close cleanly, the handle locks, the wheels roll straight and the lining is clean and dry. Check with the charity or recipient first rather than assuming they accept luggage",
          "Sell locally: branded hard-shells and clean cabin sets in good condition sell on residents' groups in towers across Dubai Marina, JLT and Business Bay. Scuffed no-name cases rarely draw buyers",
          "Book a collection: the practical option for cracked shells, broken zips, missing wheels, mouldy fabric or a full nest of worn cases",
        ],
      },
      {
        type: "p",
        text: "If you have good furniture leaving alongside usable luggage, our [furniture donation guide](/blog/donate-furniture-dubai) covers how charities assess condition before they send a van. For what drop-off stations in the city actually accept, see our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide).",
      },
      { type: "h2", text: "Why old suitcases don't belong in chutes or charity bins" },
      {
        type: "p",
        text: "Even a small cabin bag can jam a residential tower's waste chute, and security cameras in most bin rooms catch bulky items left beside the containers. Under Dubai's public cleanliness rules, leaving bulky household goods beside outdoor bins is treated as a violation. Our guide to [dumping fines in Dubai](/blog/dumping-furniture-next-to-bin-dubai-rules) explains why leaving items by the kerb or bin room causes trouble with building management too.",
      },
      {
        type: "p",
        text: "The same caution applies to street-side charity clothing boxes. Those containers are for clean, wearable textiles and usable items that fit inside the slot. Forcing a cracked hard-shell suitcase into a donation bin, or leaving it on the pavement beside one, creates disposal work for the charity rather than a donation.",
      },
      { type: "h2", text: "Packing and booking a pickup" },
      {
        type: "p",
        text: "Because [junk removal pricing](/pricing) follows truck space as well as access, nesting smaller cabin bags and backpacks inside your largest check-in case keeps the load compact. Just make sure every bag inside is empty of hazardous items and visible in the photo or mentioned in your message.",
      },
      {
        type: "ol",
        items: [
          "Empty all pockets, take off luggage tags and remove any power banks or coin-cell trackers",
          "Nest smaller broken bags inside larger ones, or stack the cases neatly by the front door",
          "Combine them with other storeroom leftovers — old cardboard boxes, broken fans, odd chairs or unwanted coats — so everything leaves in one visit",
          "Check with reception if your tower requires a service lift booking or move-out pass for a mixed load",
        ],
      },
      {
        type: "p",
        text: "Our [mixed junk collection](/services/junk-removal) takes old luggage alongside bags, boxes and storeroom clutter from any floor, and crews sweep up afterwards. Usable cases are set aside for reuse where possible, and damaged ones are disposed of properly. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm. Same-day collection is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I put a broken suitcase in the green recycling bin?" },
      {
        type: "p",
        text: "No. Suitcases combine hard plastic, metal frames, fabric and rubber wheels, so they are not accepted in Dubai's dry-recyclable green bins or Smart Sustainability Oasis kiosks. Dispose of broken cases through a bulky collection.",
      },
      { type: "h3", text: "Can I fill an old suitcase with other junk for collection?" },
      {
        type: "p",
        text: "Yes, as long as everything inside is safe household junk and shown or described when you ask for a quote. Keep out paint tins, aerosols, chemicals, food waste and loose batteries, and leave the case light enough to lift safely.",
      },
      { type: "h3", text: "Do you take cardboard moving boxes along with old suitcases?" },
      {
        type: "p",
        text: "Yes. Flatten the boxes and stack them next to the luggage so we can quote both in one photo. Our [cardboard box disposal guide](/blog/moving-boxes-packing-waste-dubai) also explains how to drop clean flattened boxes at recycling stations yourself.",
      },
      { type: "h3", text: "Will you collect just one or two suitcases?" },
      {
        type: "p",
        text: "Yes, we collect single items as well as larger mixed loads. That said, pairing one or two cases with other cupboard or balcony clutter usually gives better value for a single truck visit.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "pergola-disposal-dubai",
    title: "Pergola disposal in Dubai: timber, metal and gazebos",
    description:
      "Pergola disposal in Dubai for weathered timber frames, aluminium gazebos and shade sails: check approvals, disconnect wiring, and stack for pickup.",
    date: "2026-12-23",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "garden-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Pergola disposal in Dubai starts once the structure is unbolted, clear of concrete footings and disconnected from any garden lighting or fans. We collect broken pergolas, dismantled timber beams, aluminium frames and torn shade gazebos from villa gardens across the city. We do not break concrete pads, demolish masonry walls or disconnect hard-wired garden electrics.",
      },
      {
        type: "p",
        text: "Send a wide photo of the pergola or the dismantled stack on WhatsApp, along with the side-gate access to your garden. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Fixed structures come down first",
        body: "If posts are set in concrete, bolted to the villa wall or wired with lights and a ceiling fan, have your landscaper, contractor or electrician take the frame down and isolate the supply before we arrive.",
      },
      { type: "h2", text: "Check ownership and community rules first" },
      {
        type: "p",
        text: "In Dubai villa communities, a garden pergola sits under stricter rules than a loose patio chair. Check who owns the structure and whether your master developer expects notice before work starts.",
      },
      {
        type: "ul",
        items: [
          "Tenants: never remove a timber or aluminium pergola without the landlord's written consent. Fixed shade structures are treated as part of the property, not tenant clutter",
          "Owners in gated communities: developments such as Arabian Ranches, Emirates Living, Dubai Hills Estate and DAMAC Hills set rules on contractor working hours, waste placement and exterior modifications. Check with community management if you are stripping out or replacing a permanent pergola",
          "Kerbsides and verges: do not stack old beams outside the villa gate waiting for pickup. Community waste rules prohibit leaving bulky garden or construction material on common paths and verges",
        ],
      },
      {
        type: "p",
        text: "If a landscaping crew is installing a new pergola, ask in writing whether removing the old one is included in their quote. When they leave the old timber behind, we can collect it straight after they finish.",
      },
      { type: "h2", text: "Freestanding gazebos vs fixed pergolas" },
      {
        type: "p",
        text: "How much preparation is needed depends on how the shade structure meets the ground and the house.",
      },
      {
        type: "ul",
        items: [
          "Pop-up gazebos and bolted flat-pack frames: lightweight steel or aluminium frames sitting on patio tiles with weighted bases are the simplest. Fold the canopy, unclip the fabric side curtains and show the frame in your photos. Our crew can handle basic disassembly of straightforward freestanding frames where bolts still turn",
          "Timber pergolas with rusted brackets: Dubai's summer sun and irrigation moisture seize screws and warp rafters. A carpenter or landscaper with a reciprocating saw and impact driver is faster and safer for taking down tall beams",
          "Wall-mounted lean-to pergolas and tiled roof structures: removing ledger boards fixed into villa blockwork risks cracking plaster and waterproofing. Leave that demolition to your contractor, and book us once the material is safely on the ground",
        ],
      },
      {
        type: "p",
        text: "If patio sofas, loungers or sun-damaged rattan sets are going at the same time, they can ride on the same truck. Our [outdoor furniture disposal guide](/blog/outdoor-furniture-disposal-dubai) covers how to prepare cushions, glass table tops and rusted chairs.",
      },
      { type: "h2", text: "Lights, fans, misting lines and concrete footings" },
      {
        type: "p",
        text: "Many Dubai pergolas are fitted out as outdoor rooms, which means utilities are often threaded through the rafters.",
      },
      {
        type: "ol",
        items: [
          "Electrical wiring: switch off the outdoor breaker and have an electrician disconnect fixed LED strips, downlights, sockets and outdoor fans. Our [ceiling fan disposal guide](/blog/ceiling-fan-disposal-dubai) covers taking the fan itself away once it is down",
          "Misting systems and irrigation pipes: shut off the water feed and detach misting hoses or drip lines clipped to the posts",
          "Concrete footings: if timber or steel posts were poured into concrete, a landscaper should cut them flush or lift the footings first. Concrete chunks should be bagged as rubble rather than mixed with loose slats",
          "Climbing plants: cut bougainvillea or jasmine back from the trellis before the beams come down so thorny branches do not tangle in the load",
        ],
      },
      {
        type: "p",
        text: "If the pergola removal is part of a wider courtyard rebuild with broken patio tiles or masonry blocks, our [renovation waste rules guide](/blog/renovation-waste-rules-dubai) explains what counts as construction waste under Dubai law.",
      },
      { type: "h2", text: "Stacking timber, metal and shade cloth safely" },
      {
        type: "p",
        text: "A neat stack makes a pergola collection quicker, safer and easier to price accurately from photos.",
      },
      {
        type: "ul",
        items: [
          "Pull or hammer flat any rusty nails, coach bolts and sharp metal brackets sticking out of timber beams",
          "Keep timber lengths manageable if a carpenter is cutting them down — long four-metre rafters are awkward through narrow villa side passages",
          "Stack aluminium or steel poles separately from rotted wood, and fold torn shade sails, canvas canopies and bamboo screening into one bundle",
          "Bag loose sawdust, broken slats and rusted hardware in heavy-duty sacks so screws are not left in the lawn or around the pool deck",
        ],
      },
      {
        type: "p",
        text: "Dry timber and metal in good, straight lengths are sometimes worth offering to a handyman or neighbour before disposal. Sun-split pine, termite-damaged slats and rusted hollow steel go straight for collection.",
      },
      { type: "h2", text: "Villa access and garden collection" },
      {
        type: "p",
        text: "Tell us whether the crew can reach the back garden through an external side gate or whether beams have to pass through the villa. Mention narrow corners, low archways or fragile glass doors along the route, and keep the stack inside your boundary wall near the garage or driveway if you can.",
      },
      {
        type: "p",
        text: "Our [garden waste removal](/services/garden-waste-removal) collects broken pergolas alongside branches, dead plants, old planters and lifted turf. If you also have trimmings or excavated sand waiting from the same makeover, see our [garden waste collection guide](/blog/garden-waste-collection-dubai) and our [soil and turf removal guide](/blog/soil-turf-removal-dubai). Check our [pricing page](/pricing) to see how volume, weight and access affect the quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew demolish a standing wooden pergola?" },
      {
        type: "p",
        text: "We handle basic dismantling of lightweight, freestanding gazebos and bolted frames that are not fixed to walls or poured into concrete. Permanent timber or aluminium pergolas fixed to the house or set in concrete need a landscaper or contractor to take them down first.",
      },
      { type: "h3", text: "Do you take polycarbonate roof sheets and shade sails?" },
      {
        type: "p",
        text: "Yes, once they are unfixed from the frame. Stack rigid sheets flat and fold fabric shade cloth or bamboo rolls neatly so they can be quoted accurately from your photos.",
      },
      { type: "h3", text: "Can you remove concrete post footings with the pergola?" },
      {
        type: "p",
        text: "We do not dig out or break concrete footings. Once your landscaper has lifted and broken them into manageable pieces, we can collect bagged rubble alongside the frame — just show the bags in your photos because concrete adds weight.",
      },
      { type: "h3", text: "Will you disconnect pergola lights or an outdoor ceiling fan?" },
      {
        type: "p",
        text: "No. Have an electrician isolate the circuit and remove wired lights, sockets or fans before collection. Once the fixtures are disconnected and down, we can take them away with the rest of the load.",
      },
    ],
    sources: [
      { label: "Emaar Community Management: Master Community Rules, Villas, Arabian Ranches I (section 9, waste and trash management)", url: "https://www.ecm.ae/wp-content/uploads/2025/12/Emaar-Master-Community-Rules-Villas-Arabian-Ranches-I-1.pdf" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "tv-unit-disposal-dubai",
    title: "TV unit disposal in Dubai: media stands and consoles",
    description:
      "TV unit disposal in Dubai for freestanding consoles and unfixed media stands: clear cables, wrap glass, check lift sizes, and know what needs a handyman.",
    date: "2026-12-23",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "TV unit disposal in Dubai is straightforward for a freestanding console once the television, cables and loose glass shelves are off it. Wall-mounted floating units and fitted media walls are different: a handyman or carpenter needs to unfix them from the wall and an electrician should clear any concealed wiring before a crew collects the panels.",
      },
      {
        type: "p",
        text: "Send a photo of the TV unit on WhatsApp, with the floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Unplug and clear the unit first",
        body: "Take off the TV, soundbar, gaming console, router and extension leads before collection day. Cables threaded through the back panel snag quickly once a crew starts lifting.",
      },
      { type: "h2", text: "Freestanding consoles vs wall-mounted media units" },
      {
        type: "p",
        text: "In Dubai apartments and villas, TV furniture falls into three very different types, and only two are ready to lift straight out.",
      },
      {
        type: "ul",
        items: [
          "Freestanding lowboards and TV stands: wooden, MDF, metal or glass consoles sitting on legs or a plinth. We carry these out whole where lifts and doorways allow, or dismantle standard flat-pack units on site",
          "Floating wall-mounted units: cabinets bolted into blockwork or gypsum partition walls. Because pulling brackets out can tear plaster or hit hidden power cables, have a handyman take the unit off the wall first. We collect it once it is sitting on the floor",
          "Built-in media walls and joinery: floor-to-ceiling panelling, backlit gypsum alcoves and fitted shelving belong to the building fit-out. Strip those out with a carpenter or fit-out contractor, and confirm with your landlord before touching fitted joinery in a rented home",
        ],
      },
      {
        type: "p",
        text: "If you are also clearing bedroom storage on the same visit, our [chest of drawers guide](/blog/chest-of-drawers-disposal-dubai) and [wardrobe disposal guide](/blog/wardrobe-disposal-dubai) cover how those pieces come apart.",
      },
      { type: "h2", text: "Clearing the electronics, cables and drawers" },
      {
        type: "p",
        text: "A media console hides more loose gear than almost any other living room piece. Clear it out the evening before so nothing you need leaves with the cabinet.",
      },
      {
        type: "ol",
        items: [
          "Lift the television, soundbar and speakers off the top and set them somewhere safe away from the front-door route",
          "Unplug your internet router, TV box, game consoles and power strips, then pull the cables back through the rear cut-outs",
          "Empty all drawers and cupboards of remote controls, manuals, HDMI leads, passports, tenancy files and spare batteries",
          "Remove loose wooden or glass shelves and any small metal shelf pins so they do not slide out in transit",
          "Tape cupboard doors and drawers closed with low-tack tape, or leave removable drawers stacked beside the unit",
        ],
      },
      {
        type: "p",
        text: "If an old television, monitor or tangled box of dead electronics is leaving as well, keep them separate from the wooden stand. We direct electronics towards recycling, and our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai) explains the options for old TVs and cables.",
      },
      { type: "h2", text: "Glass shelves, marble tops and wide lowboards" },
      {
        type: "p",
        text: "Modern living room consoles in Dubai often run two metres or longer, and many pair MDF carcases with toughened glass or a stone slab.",
      },
      {
        type: "ul",
        items: [
          "Glass tops and doors: tell us in your photo message if the unit has glass panels or a glass top. Tape a cross over any cracked pane and wrap loose glass shelves in cardboard or a blanket",
          "Marble or sintered stone tops: these are far heavier than hollow wood and need the right crew size. Mention whether the slab lifts off or is glued down",
          "Flat-pack vs solid glued units: cam-lock flat-pack consoles can be taken apart when they will not clear a tight turn. Solid or glued MDF consoles are carried whole and are not sawn in half inside your living room",
        ],
      },
      {
        type: "p",
        text: "Flag heavy stone or long single-piece consoles in your WhatsApp message so we send the right number of hands on the first visit.",
      },
      { type: "h2", text: "Sell, donate or book a collection" },
      {
        type: "p",
        text: "Before paying for removal, check whether the console is worth passing on. Clean, neutral-coloured TV stands without water swelling or sagging shelves often move quickly on building noticeboards and local classifieds.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: suits clean IKEA, modern oak or stone-top units if you have a few days before your new delivery. Our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai) explains what tends to attract real buyers",
          "Donate: usable, intact units can be offered to charities, though many charities decline flat-pack MDF with chipped corners or missing doors. Check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a pickup",
          "Book a collection: the cleanest route for peeling veneer, sagging chipboard, cracked glass or a tight delivery window",
        ],
      },
      {
        type: "p",
        text: "Delivery teams bringing a new media unit rarely take the old one away, so book collection for the day before or the morning of your delivery.",
      },
      { type: "h2", text: "Getting a long TV unit out of a Dubai tower" },
      {
        type: "p",
        text: "The main surprise with a low TV console is its length. A 220 cm unit looks small against a living room wall, yet it will not lie flat inside a standard passenger lift and often needs to stand upright inside the service lift.",
      },
      {
        type: "ul",
        items: [
          "Measure the unit's length and check with reception whether a service lift booking or move-out NOC is required",
          "Tell us your floor number and whether the lift lobby has a tight 90-degree turn",
          "Clear rugs, floor lamps and hall tables from the path to the front door",
        ],
      },
      {
        type: "p",
        text: "Our guide to [tower junk pickups in Dubai](/blog/junk-pickup-from-a-dubai-tower) walks through booking the goods lift and loading bay smoothly. Our [furniture removal service](/services/furniture-removal) handles dismantling of standard flat-pack units, carries from any floor, sweeps up afterwards and sets aside clean, usable pieces for reuse where possible. See our [pricing page](/pricing) for how volume and access set the quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm, with same-day slots offered when available, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you unmount a floating TV unit from the wall?" },
      {
        type: "p",
        text: "No. Wall-mounted cabinets and brackets bolted into blockwork or gypsum need a handyman or carpenter to take them down safely. Once the unit is unfixed and resting on the floor, we carry it out and dispose of it.",
      },
      { type: "h3", text: "Can you take the old TV and cables at the same time?" },
      {
        type: "p",
        text: "Yes. Show the TV, soundbar or box of old cables in your photos so we include them in the fixed quote. We keep electronics separate from wooden furniture and direct them towards recycling.",
      },
      { type: "h3", text: "What if the TV unit is too long for our building's lift?" },
      {
        type: "p",
        text: "Tell us the length and your floor when you message. If it is a standard flat-pack unit, our crew can dismantle it so the panels fit cleanly in the service lift. Solid glued units that cannot clear the lift may need stair access where the building allows it.",
      },
      { type: "h3", text: "Do I need to empty the drawers before the crew arrives?" },
      {
        type: "p",
        text: "Yes. Empty drawers make the unit lighter, stop fragile items rattling during the carry, and keep spare remotes, cables and documents from leaving by mistake.",
      },
    ],
  },
  {
    slug: "bookcase-disposal-dubai",
    title: "Bookcase disposal in Dubai: shelves and tall units",
    description:
      "Bookcase disposal in Dubai for tall shelving, cube units and glass display cabinets: unfix wall brackets, empty shelves, wrap glass, and book pickup.",
    date: "2026-12-24",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Bookcase disposal in Dubai starts with emptying every shelf and releasing any wall-anchoring straps or L-brackets at the top. Freestanding flat-pack bookcases, cube units and solid wooden shelving can then be carried out or dismantled on site. Built-in shelving alcoves and wall-mounted track systems need a carpenter or handyman to unfix them before collection.",
      },
      {
        type: "p",
        text: "Send a photo of the bookcase on WhatsApp, with your floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Check the top for wall brackets",
        body: "Tall bookcases in Dubai apartments are often screwed to the wall with anti-tip straps or angle brackets. Unscrew those before collection day so the unit is freestanding and ready to move without tearing gypsum board.",
      },
      { type: "h2", text: "Freestanding bookcases vs wall-fixed shelving" },
      {
        type: "p",
        text: "Before booking a truck, check how the unit meets the wall. Not every set of shelves is freestanding furniture.",
      },
      {
        type: "ul",
        items: [
          "Freestanding bookcases and cube units: flat-pack shelving towers, open room dividers and solid timber bookcases sitting on the floor. Once empty and unclipped from any anti-tip strap, our crew carries them out or dismantles standard flat-pack frames",
          "Glass-fronted display cabinets: tall vitrines and half-glazed bookcases are fine to collect once emptied. Flag them in your photo so the crew brings the right hands for the glass",
          "Wall-mounted shelves and fitted alcoves: floating planks, metal wall tracks and floor-to-ceiling joinery fixed into gypsum or blockwork belong to the building fit-out. Have a handyman or carpenter take them down first, and check with your landlord before touching fitted shelving in a rented home",
        ],
      },
      {
        type: "p",
        text: "If you are clearing a living room or bedroom at the same time, we have separate guides for [TV unit disposal](/blog/tv-unit-disposal-dubai), [chest of drawers disposal](/blog/chest-of-drawers-disposal-dubai) and [wardrobe disposal](/blog/wardrobe-disposal-dubai).",
      },
      { type: "h2", text: "Emptying the shelves and handling glass doors" },
      {
        type: "p",
        text: "Paper weighs far more than people remember. Lifting a loaded bookcase twists thin chipboard back panels and snaps shelf pins in seconds.",
      },
      {
        type: "ol",
        items: [
          "Clear all books, folders, ornaments and storage baskets off the shelves before the crew arrives. If the books are going too, our guide on [how to get rid of books in Dubai](/blog/get-rid-of-books-dubai) covers donation, selling and paper recycling",
          "Lift out loose wooden or glass shelves and collect the small metal or plastic shelf pegs into one bag so they do not scatter across tiled floors",
          "Wrap loose glass shelves in cardboard or an old blanket, and tape a cross over any cracked glass door panel so shards stay put",
          "Tape hinged cupboard doors shut with low-tack tape so they do not swing open in a corridor or lift",
          "Pull the bookcase a few centimetres away from the wall to check behind it for lost cables, extension leads or wall plugs",
        ],
      },
      {
        type: "p",
        text: "If you are leaving the books for collection alongside the shelves, pack them into small boxes that one person can lift rather than overloading a single large carton.",
      },
      { type: "h2", text: "Flat-pack disassembly vs solid wood frames" },
      {
        type: "p",
        text: "Most tall bookcases in Dubai are particleboard flat-pack units held together by cam locks, dowels and a thin nailed backing board. Those come apart cleanly when a hallway or passenger lift is tight.",
      },
      {
        type: "ul",
        items: [
          "Cam-lock flat-pack units: our crews bring tools to dismantle standard flat-pack shelving on site when it will not fit through a door or lift",
          "Glued chipboard and solid hardwood bookcases: fixed carcases travel whole. We do not saw solid bookcases in half inside an apartment, because sawdust and split timber damage floors and lifts",
          "Metal utility shelving: bolted steel garage or storeroom racks come apart cleanly once empty. Let us know if the bolts are rusted solid",
        ],
      },
      {
        type: "p",
        text: "If a tall bookcase has swollen at the base from floor mopping or an air-conditioning drip, mention it in your message. Water-softened chipboard loses strength as soon as it tilts.",
      },
      { type: "h2", text: "Sell, donate or collect" },
      {
        type: "p",
        text: "Plain white, oak or black bookcases in clean condition are among the easier pieces to pass on in Dubai, because new tenants move in every week looking for cheap storage.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: intact flat-pack towers and cube units often sell within a few days on building residents' groups in JVC, Dubai Marina, JLT and Business Bay. Our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai) explains when listing is worth the time",
          "Donate: clean, sturdy shelves with no sagging boards or missing backs can be offered to charities. Check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a charity van",
          "Book a collection: the direct option for bowed chipboard shelves, peeled veneer, water-damaged bases, cracked glass or a tight move-out deadline",
        ],
      },
      {
        type: "p",
        text: "Avoid leaving a dismantled bookcase beside the building bin room. Most towers treat bulky furniture in bin rooms as a breach of house rules and recover removal costs from the flat.",
      },
      { type: "h2", text: "Lifts, hallways and booking collection" },
      {
        type: "p",
        text: "Standard tall bookcases often stand over two metres high. Measure the height of the unit against your lift door and cabin diagonal if it is a solid piece that cannot be dismantled.",
      },
      {
        type: "ul",
        items: [
          "Towers: check with reception whether bulky furniture needs a service lift booking or a move-out permit. Our guide to [tower junk pickups in Dubai](/blog/junk-pickup-from-a-dubai-tower) sets out what building security normally asks for",
          "Villas: mention if the bookcase is on the first floor and needs to turn down a narrow staircase",
          "Quote details: show the full height of the unit, any glass doors and the number of units in your WhatsApp photo",
        ],
      },
      {
        type: "p",
        text: "Our [furniture removal service](/services/furniture-removal) dismantles standard flat-pack shelving, carries from any floor and sweeps up afterwards, setting aside clean, usable units for reuse where possible. See our [pricing page](/pricing) for how load size and access set your quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day slots are offered when available, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew unscrew a bookcase that is bolted to the wall?" },
      {
        type: "p",
        text: "Unfasten anti-tip straps and wall brackets yourself, or ask a handyman, before we arrive. Pulling anchors out of painted gypsum can leave holes that need patching, especially in a rented flat.",
      },
      { type: "h3", text: "Can you take a bookcase and the books together?" },
      {
        type: "p",
        text: "Yes, as long as the books are cleared off the shelves and packed into manageable boxes or bags first. Show both the shelves and the boxes in your photo so the fixed quote covers everything.",
      },
      { type: "h3", text: "Do I need to dismantle a flat-pack bookcase myself?" },
      {
        type: "p",
        text: "No. Standard flat-pack dismantling is part of the job when a unit needs to come apart to fit the lift or doorway. Taking it apart yourself beforehand can still save time if you already have the tools out.",
      },
      { type: "h3", text: "What if the bookcase has glass doors that are already cracked?" },
      {
        type: "p",
        text: "Run wide packing tape across the cracked glass to hold it together, keep the door closed, and mention the crack in your WhatsApp message so the crew handles it safely.",
      },
    ],
  },
  {
    slug: "vacuum-cleaner-disposal-dubai",
    title: "Vacuum cleaner disposal in Dubai: corded and cordless",
    description:
      "Vacuum cleaner disposal in Dubai for corded canisters, cordless stick vacuums and robot models: remove lithium batteries, empty tanks, and recycle safely.",
    date: "2026-12-24",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Vacuum cleaner disposal in Dubai is an e-waste job, not general bin rubbish. Empty the dustbin or bag, remove any detachable lithium battery from a cordless stick or robot model, and either drop a single working or dead machine at an electronics collection point or book an e-waste pickup alongside other unwanted items.",
      },
      {
        type: "p",
        text: "Send a photo of the vacuum cleaner and any other electronics or household junk on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Separate swollen cordless batteries",
        body: "If a cordless stick vacuum or robot vacuum battery is bulging, leaking or smells sharp, do not pack it in a bag with other electronics. Tell us before booking, as damaged lithium batteries cannot go in our truck.",
      },
      { type: "h2", text: "Corded canisters, cordless sticks and robot vacuums" },
      {
        type: "p",
        text: "Every household vacuum contains a motor, copper wiring, circuit boards and rigid plastics, so Dubai treats it as electrical waste rather than recyclable dry packaging. What you need to check before disposal depends on the type.",
      },
      {
        type: "ul",
        items: [
          "Corded canister and upright vacuums: unplug, coil the cable and clip the hose and wand together so loose tubes do not whip around in transit",
          "Cordless stick vacuums: check whether the lithium-ion battery pack clicks off the handle, and unscrew any wall-mounted charging bracket yourself before moving out",
          "Robot vacuums: lift the unit off its charging dock, gather the power adaptor and remove the robot from its phone app if you plan to give it away or sell it",
          "Wet-and-dry garage vacuums: tip out all dirty water and let the drum dry overnight so it does not leak across carpets or in a tower lift",
        ],
      },
      {
        type: "p",
        text: "If you are replacing a robot vacuum that maps your home over Wi-Fi, unlink it from your account and run a factory reset through the manufacturer's app before it leaves your flat. We collect hardware and do not issue data-destruction certificates.",
      },
      { type: "h2", text: "Lithium batteries and charging docks" },
      {
        type: "p",
        text: "Cordless stick vacuums and robot cleaners are the reason old vacuums need care in Dubai. High cupboard temperatures and years of charging degrade lithium-ion packs.",
      },
      {
        type: "ol",
        items: [
          "Check the handle or underside for a removable battery clip and slide the pack out if it is designed to detach",
          "Tape over exposed battery terminals with electrical or masking tape so the contacts cannot short against metal wands or plugs",
          "Inspect the casing for swelling, cracks or heat marks. Never force open a sealed robot vacuum to pry out an internal battery",
          "Keep the charging dock, wall adaptor and loose attachments in one small box or bag next to the machine",
        ],
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide directs household batteries and small electrical waste away from general bins and towards a Smart Sustainability Oasis or an approved e-waste processor. Our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) explains how to handle intact and swollen lithium packs safely.",
      },
      { type: "h2", text: "Emptying dustbins, filters and wet-dry tanks" },
      {
        type: "p",
        text: "A quick empty takes two minutes and keeps fine desert dust out of corridors and recycling sorting areas.",
      },
      {
        type: "ul",
        items: [
          "Bagged canisters: remove the used dust bag, seal it in a black general-waste sack and put it in your regular household bin",
          "Bagless stick and cylinder units: empty the canister into a tied rubbish bag and brush loose hair off the roller head",
          "Wet-and-dry or carpet-washing machines: drain both the clean-water and dirty-water tanks completely, and rinse out any cleaning solution",
        ],
      },
      {
        type: "p",
        text: "Do not leave half-full bottles of carpet shampoo or stain remover taped to the machine. Household chemicals are handled separately from electrical items.",
      },
      { type: "h2", text: "Where to drop off an old vacuum in Dubai" },
      {
        type: "p",
        text: "If you only have one broken vacuum cleaner and you have a car, dropping it off yourself is usually the simplest free option.",
      },
      {
        type: "ul",
        items: [
          "Retail and electronics take-back points: some large home-improvement and electronics stores in Dubai accept small household appliances for recycling. Our guide on [where to drop off used appliances in Dubai](/blog/where-to-drop-off-used-appliances-dubai) lists verified drop-off options and what to check before driving over",
          "Municipal recycling stations: check what your nearest Smart Sustainability Oasis accepts before you go, as slot sizes and accepted items vary by station. See our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide)",
          "Give away or sell: a working cordless vacuum that only needs a replacement battery or filter often finds a buyer quickly on community groups in Dubai Marina, JLT or Arabian Ranches — just be honest about the battery runtime",
        ],
      },
      {
        type: "p",
        text: "Do not drop a whole vacuum cleaner down a tower waste chute or leave it beside the outdoor bin enclosure. Leaving electrical goods next to public bins breaches Dubai's public cleanliness rules; our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules) explains why.",
      },
      { type: "h2", text: "When to book e-waste collection instead" },
      {
        type: "p",
        text: "Booking a truck for one handheld vacuum on its own rarely makes sense unless you cannot carry or transport it. Collection earns its keep when the vacuum is leaving alongside other dead electronics, small kitchen appliances, old TVs, cables or move-out furniture.",
      },
      {
        type: "p",
        text: "Our [e-waste collection service](/services/e-waste-removal) picks up household and office electronics from any floor, keeps them separate from general junk and directs them towards recycling. For the wider picture on old TVs, laptops and tangled boxes of adaptors, read our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai), or check our [pricing page](/pricing) to see how mixed loads are quoted. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is offered when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I put a broken vacuum cleaner in the green recycling bin?" },
      {
        type: "p",
        text: "No. Green dry-recyclable bins are for clean paper, cardboard, plastics and cans, not electrical appliances with motors, wiring and batteries. Take a broken vacuum to an electronics drop-off point or include it in an e-waste collection.",
      },
      { type: "h3", text: "Will you unscrew a cordless vacuum charging dock from the wall?" },
      {
        type: "p",
        text: "Unscrew the wall dock yourself before we arrive so the paint and wall plugs stay tidy. Once the dock, cable and vacuum are loose on the floor, we collect the full set together.",
      },
      { type: "h3", text: "Do you take a cordless vacuum with a dead battery?" },
      {
        type: "p",
        text: "Yes, as long as the battery casing is intact and not swollen, cracked or leaking. If the battery is damaged or bulging, tell us before booking so we can advise — damaged lithium packs cannot travel in our truck.",
      },
      { type: "h3", text: "Should I cut the power cord off an old corded vacuum?" },
      {
        type: "p",
        text: "No need. Simply unplug it and coil the cable loosely around the handle or wand. Leaving the cord intact keeps the machine tidy to carry and avoids exposed copper wires.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "blinds-disposal-dubai",
    title: "Blinds disposal in Dubai: roller, Venetian and tracks",
    description:
      "Blinds disposal in Dubai for roller, blackout, Venetian and motorised blinds: check your lease, unfix brackets, remove batteries, and bundle safely.",
    date: "2026-12-25",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Blinds disposal in Dubai starts once the roller tubes, Venetian headrails and tracks are unclipped from the window recess or ceiling pelmet. We collect old roller, blackout, wooden, aluminium and vertical blinds once they are down on the floor. We do not climb ladders to strip ceiling boxes, and we do not disconnect hard-wired motorised blind circuits.",
      },
      {
        type: "p",
        text: "Send a photo of the bundled blinds and tracks on WhatsApp, with the longest length and whether any other move-out clutter is going too. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Check your tenancy inventory first",
        body: "Fitted blackout and roller blinds in Dubai apartments often belong to the landlord, even in unfurnished lets. Confirm in writing before taking them down so you do not lose part of your deposit at handover.",
      },
      { type: "h2", text: "Check who owns the blinds first" },
      {
        type: "p",
        text: "Window fittings sit in a grey area during a move-out. A set you bought and paid a fitter to install is yours to take or remove, provided the wall or ceiling holes are patched back as agreed. Blinds that were already hanging when you picked up the keys normally belong to the flat.",
      },
      {
        type: "ul",
        items: [
          "Tenants: check your move-in snagging photos and inventory before removing roller or blackout blinds. Our [Dubai move-out security deposit guide](/blog/security-deposit-dubai-move-out-items) covers what landlords normally check at handover",
          "Owners replacing blinds: ask the new blinds company whether taking away the old tubes and tracks is included in their fitting quote. Many installers leave the old set stacked in the hallway",
          "Curtains and rugs going too: fabric curtains, rails, carpets and rugs are covered separately in our [carpet and curtain disposal guide](/blog/carpet-rug-disposal-dubai)",
        ],
      },
      {
        type: "p",
        text: "If you are leaving behind blinds you installed yourself, agree that with the landlord in writing rather than assuming they want them.",
      },
      { type: "h2", text: "Off the brackets and clear of ceiling pelmets" },
      {
        type: "p",
        text: "Dubai's floor-to-ceiling apartment windows mean blinds are often recessed deep inside gypsum ceiling pelmets three metres up. Taking them down safely needs a proper step ladder and the right driver bits.",
      },
      {
        type: "ul",
        items: [
          "Standard roller and Venetian blinds: roll the fabric all the way up first, release the spring pin or locking tab at one end bracket, and lift the tube clear before unscrewing the brackets",
          "Gypsum ceiling tracks and pelmets: have your new blinds fitter or a handyman unscrew brackets fixed into gypsum ceiling boxes so plasterboard edges do not crumble",
          "Work at height: our crews collect blinds once they are off the window and stacked on the floor. Removing high overhead fixtures sits with a handyman or installer, just as with our [ceiling fan disposal guide](/blog/ceiling-fan-disposal-dubai)",
        ],
      },
      {
        type: "p",
        text: "Drop loose mounting brackets, wall plugs and screws into a small cardboard box or heavy zip bag so sharp metal does not scatter across tiled floors.",
      },
      { type: "h2", text: "Motorised blinds, remotes and tubular batteries" },
      {
        type: "p",
        text: "Smart and motorised roller blinds are common in newer towers across Dubai Marina, Downtown Dubai and Dubai Hills Estate. Check how they are powered before the tubes come down.",
      },
      {
        type: "ol",
        items: [
          "Hard-wired blind motors: switch off the breaker and have an electrician isolate and cap the mains cable inside the pelmet before removing the roller tube",
          "Rechargeable battery wands and tubular packs: unplug external battery wands and remove AA or coin-cell batteries from handheld wall remotes",
          "Swollen or damaged lithium packs: tell us beforehand. Damaged lithium batteries are a fire risk and cannot travel in a mixed junk truck",
        ],
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide directs household batteries to a Smart Sustainability Oasis or an approved e-waste processor rather than general waste. See our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) for where to drop spent cells safely.",
      },
      { type: "h2", text: "Bundling roller tubes, metal slats and tracks" },
      {
        type: "p",
        text: "Loose blinds are awkward to carry through a lift lobby because beaded chains dangle, slats bend and three-metre aluminium tracks catch door frames.",
      },
      {
        type: "ul",
        items: [
          "Roll fabric roller blinds tightly and secure each roll with tape or twine, with the pull chain tucked inside",
          "Tie Venetian and wooden blinds closed at both ends so loose slats do not fan out or scratch lift walls",
          "Wrap bent aluminium Venetian slats in cardboard or an old sheet — creased metal edges slice hands quickly",
          "Tape slim aluminium tracks and plastic vertical-blind wands into one tight bundle, and measure the longest piece so we know if it fits your building's service lift",
        ],
      },
      {
        type: "p",
        text: "Clean, standard-width IKEA or wooden blinds with intact brackets sometimes find a taker on a building residents' group. Custom-cut Dubai window widths, sun-brittle vinyl slats and frayed blackout fabric rarely resell.",
      },
      { type: "h2", text: "Why old blinds don't go in green bins or chutes" },
      {
        type: "p",
        text: "Window blinds mix coated blackout fabric, steel springs, aluminium tubes, PVC cords and timber or metal slats. They do not fit apartment waste chutes, and they are not accepted in green dry-recyclable containers or charity clothing boxes. Our [Dubai waste segregation guide](/blog/dubai-waste-segregation-rules) explains what building recycling bins actually take.",
      },
      {
        type: "p",
        text: "Leaving long blind tracks propped beside an outdoor bin enclosure is also treated as a violation under Dubai's public cleanliness rules; our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules) covers the rules. Instead, pair bundled blinds with other cupboard, balcony or refit clutter so everything leaves in one visit. Our [mixed junk collection](/services/junk-removal) carries bundled blinds and household clutter from any floor and sweeps up afterwards. Check our [pricing page](/pricing) to see how volume and access affect the quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew take blinds down from the window?" },
      {
        type: "p",
        text: "No. Have your blinds fitter, a handyman or yourself unclip the blinds and unscrew the brackets before we arrive. We collect the blinds, tracks and hardware once they are down on the floor.",
      },
      { type: "h3", text: "What if the roller tracks are over three metres long?" },
      {
        type: "p",
        text: "Tell us the length and your floor number in your WhatsApp message. Long tracks often need the service lift upright or stair access, so knowing the length beforehand avoids surprises on the day.",
      },
      { type: "h3", text: "Can you collect blinds that still have the tubular motor inside?" },
      {
        type: "p",
        text: "Yes, once an electrician has disconnected any hard-wired feed and you have removed loose remote batteries or external battery packs. Tell us if the blind contains a rechargeable lithium battery.",
      },
      { type: "h3", text: "Do charities in Dubai accept used window blinds?" },
      {
        type: "p",
        text: "Rarely, because blinds are usually cut to exact window widths and sun-faded along the backing. Offer clean standard sizes to neighbours in the same building first, since their windows share the same measurements.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "armchair-disposal-dubai",
    title: "Armchair disposal in Dubai: accent chairs and ottomans",
    description:
      "Armchair disposal in Dubai for accent chairs, wingbacks, swivel lounge chairs and ottomans: empty storage bases, check doorways, and book collection.",
    date: "2026-12-25",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "sofa-removal",
    blocks: [
      {
        type: "p",
        text: "Armchair disposal in Dubai is one of the quicker furniture pickups because most accent chairs, wingbacks and living-room ottomans fit straight into a lift without heavy dismantling. Empty any storage footstool first, unscrew tall wooden legs only if a doorway is tight, and declare any pest concern beforehand so the crew wraps the upholstery before carrying it through the building.",
      },
      {
        type: "p",
        text: "Send a photo of the armchair or ottoman on WhatsApp, with your floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Empty storage ottomans before lifting",
        body: "Blankets, children's toys, spare cables and old papers often live inside a hinged footstool. Clear it out before collection day so nothing important leaves with the chair.",
      },
      { type: "h2", text: "Accent chairs, swivel bases and storage ottomans" },
      {
        type: "p",
        text: "Single lounge seats vary far more in weight and balance than they look in a photo. Knowing which type you have helps us send the right crew and plan the route out.",
      },
      {
        type: "ul",
        items: [
          "Fabric and leather accent chairs or wingbacks: usually a straightforward carry for two crew members, though wide rolled arms can catch narrow apartment doorways",
          "Swivel armchairs and nursery gliders: steel swivel plates and rocking mechanisms make the base heavier than the backrest and can swing unexpectedly in a corridor",
          "Living-room ottomans, pouffes and footstools: light once emptied, though oversized square coffee-table ottomans take up nearly as much lift width as a small armchair",
        ],
      },
      {
        type: "p",
        text: "This guide covers freestanding upholstered armchairs and living-room ottomans only. Multi-seat couches, recliners and sofa beds sit in our [sofa disposal guide](/blog/how-to-dispose-sofa-in-dubai), full-body electric chairs have their own [massage chair disposal guide](/blog/massage-chair-disposal-dubai), wheeled desk chairs belong with [office furniture disposal](/blog/office-furniture-disposal-dubai), and patio loungers are in our [outdoor furniture guide](/blog/outdoor-furniture-disposal-dubai). If you have an ottoman storage bed with gas struts, see our [bed frame disposal guide](/blog/bed-frame-disposal-dubai).",
      },
      { type: "h2", text: "Preparing the chair and protecting your floors" },
      {
        type: "p",
        text: "Five minutes of preparation protects your porcelain tiles, lifts and door frames when the chair leaves.",
      },
      {
        type: "ol",
        items: [
          "Lift out loose seat and back cushions, and check down the sides of the frame for keys, phones, coins and remote controls",
          "Empty hinged storage ottomans completely and run a strip of low-tack tape over the lid so it stays shut on stairs or in the lift",
          "Check whether tall tapered wooden legs unscrew easily by hand — removing legs gives extra centimetres through tight bedroom doors in older flats in Bur Dubai, Al Karama or JLT",
          "Clear side tables, floor lamps and hallway rugs along the path to the front door",
        ],
      },
      {
        type: "p",
        text: "Do not drag a metal-based swivel chair across marble or glossy floor tiles before we arrive. Exposed screw heads underneath worn felt pads gouge stone quickly.",
      },
      { type: "h2", text: "Sell, donate or collect" },
      {
        type: "p",
        text: "Because an armchair fits into the back seat or boot of a large SUV, clean accent pieces are much easier to rehome locally than a three-metre L-shaped sofa.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: neutral bouclé, linen or leather accent chairs with firm foam and clean wooden legs sell well on residents' groups in Dubai Marina, JVC, Downtown Dubai and Arabian Ranches. See our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai) for pricing and timing tips",
          "Donate: clean, odour-free armchairs without rips, sagging webbing or pet damage may be accepted by local charities. Check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a pickup slot",
          "Book a collection: the practical choice for peeled faux leather, pet-clawed velvet, broken springs, damp odours or a replacement arriving tomorrow",
        ],
      },
      {
        type: "p",
        text: "If you are only clearing one small footstool or armchair, pairing it with an old rug, a spare side table or storeroom clutter usually gives better value for a single visit.",
      },
      { type: "h2", text: "Stains, pet damage and pest wrapping" },
      {
        type: "p",
        text: "Condition does not stop us collecting an armchair. Faded sun-bleached upholstery, split bonded leather and scratched wooden arms go straight out on the truck.",
      },
      {
        type: "p",
        text: "The one thing you must tell us upfront is any sign of bed bugs or other pests. There is no judgement — telling us beforehand simply means the crew brings wrap so the chair is sealed before it enters shared corridors and lifts. Infested upholstery is never set aside for reuse. Our [bed bug furniture disposal guide](/blog/bed-bug-furniture-disposal-dubai) explains how to time removal around pest control.",
      },
      { type: "h2", text: "Getting a single chair out of a Dubai tower or villa" },
      {
        type: "p",
        text: "Even a single armchair counts as bulky furniture in most managed towers. Check with reception whether security wants a move-out permit or a service lift booking before the crew arrives — our guide to [tower junk pickups in Dubai](/blog/junk-pickup-from-a-dubai-tower) sets out what buildings ask for.",
      },
      {
        type: "p",
        text: "Our [sofa removal service](/services/sofa-removal) collects armchairs, accent chairs and ottomans from any floor, protects door frames and lift interiors on the way out, sweeps up afterwards and sets aside clean, usable pieces for reuse where possible. See our [pricing page](/pricing) for how volume and access set the quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is offered when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you collect a single armchair on its own?" },
      {
        type: "p",
        text: "Yes. Single-item furniture pickups are common, especially before a new chair arrives. Send a photo and your area on WhatsApp for a fixed price before you decide.",
      },
      { type: "h3", text: "Do you take peeled faux-leather armchairs?" },
      {
        type: "p",
        text: "Yes. Faux leather flakes heavily in Dubai's heat and air-conditioning, so we collect flaking chairs all the time. If it is shedding badly, let us know in your message so we keep the route tidy and sweep up afterwards.",
      },
      { type: "h3", text: "Can a matching ottoman go in the same collection?" },
      {
        type: "p",
        text: "Yes. Include the chair and ottoman in the same WhatsApp photo so both are covered in one fixed quote.",
      },
      { type: "h3", text: "What if the armchair will not fit through my bedroom door?" },
      {
        type: "p",
        text: "Tell us if the door is narrow or the chair was carried in before a wardrobe was fitted. Taking off the legs or tilting the chair around the frame usually solves it. If an old chair genuinely cannot clear the door intact, we agree any dismantling with you before cutting anything.",
      },
    ],
  },
  {
    slug: "coffee-machine-disposal-dubai",
    title: "Coffee machine disposal in Dubai: home and office units",
    description:
      "Coffee machine disposal in Dubai for capsule makers, bean-to-cup units and plumbed office machines: drain boilers, disconnect water lines, and recycle.",
    date: "2026-12-26",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Coffee machine disposal in Dubai depends on the size of the machine and whether it is plumbed in. A small domestic capsule or drip maker can be emptied and dropped at an electronics take-back point, while heavy bean-to-cup and plumbed office pantry machines need to be disconnected from the water line, cooled and drained before an appliance crew collects them.",
      },
      {
        type: "p",
        text: "Send a photo of the coffee machine and any other kitchen or pantry appliances going with it on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Disconnect plumbed lines and cool the boiler",
        body: "Commercial and office espresso machines plumbed into a water feed or inline filter must be isolated, disconnected and drained by a technician before collection. Our crew does not unplumb water lines or move hot pressurised boilers.",
      },
      { type: "h2", text: "Home capsule makers vs plumbed office machines" },
      {
        type: "p",
        text: "Every coffee maker contains heating elements, pumps, wiring and mixed plastics or stainless steel, so it counts as electrical waste rather than regular kitchen rubbish. How much preparation it needs depends on the setup.",
      },
      {
        type: "ul",
        items: [
          "Capsule and filter coffee makers: light countertop units that simply unplug. Empty the water reservoir and used-pod bin before moving or dropping them off",
          "Domestic bean-to-cup and pump espresso machines: heavier than they look because of internal brass or steel boilers and grinders. Detach loose milk frothers, portafilters and glass carafes so they do not shatter in transit",
          "Plumbed office pantry and commercial machines: connected to a mains water tap, inline softener cartridge and sometimes a drain hose or dedicated high-amp socket. A coffee technician or building maintenance plumber must isolate and disconnect the unit first",
        ],
      },
      {
        type: "p",
        text: "Check whether an office coffee machine is leased before booking removal. Many Dubai offices rent bean-to-cup units under a monthly coffee-supply contract, in which case the supplier owns the machine and collects it themselves.",
      },
      { type: "h2", text: "Draining water tanks, boilers and coffee grounds" },
      {
        type: "p",
        text: "Old coffee machines hold stale water and damp grounds inside the drip tray and internal pipes. Tipping a machine sideways without draining it leaves dark stains across corridors and lift floors.",
      },
      {
        type: "ol",
        items: [
          "Switch the machine off at the wall and leave a boiler machine to cool completely for several hours",
          "Empty and rinse the detachable water tank, milk jug and drip tray, then leave them to dry",
          "Tip out damp coffee pucks, spent capsules and leftover beans from the hopper into your kitchen waste bin",
          "Remove liquid descaler bottles, cleaning tablets and milk-line detergents — chemical cleaners do not travel inside an appliance load",
          "Coil the power cord and pack loose portafilters, tampers, cups and water tanks into a small box next to the machine",
        ],
      },
      {
        type: "p",
        text: "If you have used aluminium coffee capsules left over, keep them apart from the machine itself. Some capsule brands run their own return schemes in Dubai, though drop-off points change — check the brand's current UAE page before saving a bag.",
      },
      { type: "h2", text: "Drop-off points, resale and when to book a crew" },
      {
        type: "p",
        text: "A working domestic espresso machine or branded bean-to-cup unit often finds a buyer quickly on community groups in Dubai Marina, JLT, JVC or Arabian Ranches, provided you state honestly whether it needs descaling or a new seal. Broken low-cost pod makers rarely attract buyers.",
      },
      {
        type: "ul",
        items: [
          "Drop off a single small unit: if you only have one dead countertop coffee maker and a car, an electronics or small-appliance take-back point is usually the simplest free route. Our guide on [where to drop off used appliances in Dubai](/blog/where-to-drop-off-used-appliances-dubai) lists verified options",
          "Check municipal stations first: Dubai Municipality's Waste Segregation Guide directs electrical waste away from general bins towards a Smart Sustainability Oasis or an approved e-waste processor. See our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide) before driving over",
          "Book a collection: makes sense for heavy commercial espresso machines, leased-office pantry clear-outs or when a broken home coffee maker is leaving alongside a microwave, water cooler or other kitchen items",
        ],
      },
      {
        type: "p",
        text: "Do not drop a coffee maker into a building green recycling bin or leave it beside the bin room. Green bins are for dry recyclable packaging, not electrical appliances.",
      },
      { type: "h2", text: "Pantry clearances and commercial espresso units" },
      {
        type: "p",
        text: "Office pantries and small cafés rarely dispose of a coffee machine on its own. Usually a broken espresso unit leaves alongside a microwave, under-counter fridge or water dispenser. We have separate guides for [microwave disposal](/blog/microwave-disposal-dubai), [water cooler disposal](/blog/water-cooler-disposal-dubai) and full [restaurant equipment disposal](/blog/restaurant-equipment-disposal-dubai).",
      },
      {
        type: "p",
        text: "Our [appliance removal service](/services/appliance-removal) carries disconnected countertop and heavy commercial units from kitchens, offices and ground-floor cafés, protects floors on the way out and directs electrical equipment towards recycling where possible. For smaller boxes of dead kitchen gadgets and cables, see our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai), or visit our [pricing page](/pricing) to see how volume, weight and access set a quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I throw a broken pod coffee machine in the household bin?" },
      {
        type: "p",
        text: "Avoid putting electrical appliances in household or green recycling bins. Take a single small machine to an electronics drop-off point, or include it with other unwanted items in an appliance or e-waste collection.",
      },
      { type: "h3", text: "Will your crew disconnect a plumbed office coffee machine?" },
      {
        type: "p",
        text: "No. Have your coffee supplier's technician or building maintenance isolate the water valve, disconnect the inline filter and drain the boiler first. We collect the machine once it is unplugged, dry and free of pipes.",
      },
      { type: "h3", text: "Do you take broken commercial two-group café espresso machines?" },
      {
        type: "p",
        text: "Yes, once a technician has disconnected water, drain and dedicated power feeds and drained the boiler. Send a photo showing the machine and the doorway route so we send the right crew for the weight.",
      },
      { type: "h3", text: "Should I remove the grinder beans and water filter first?" },
      {
        type: "p",
        text: "Yes. Empty the bean hopper, dump wet grounds and take out any loose water-filter cartridge inside the tank so stale water does not spill during the carry.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "office-partition-disposal-dubai",
    title: "Office partition disposal in Dubai: screens and cubicles",
    description:
      "Office partition disposal in Dubai for desk dividers, acoustic screens and modular cubicles: what crews dismantle, what needs a contractor, and tower passes.",
    date: "2026-12-26",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "office-clearance",
    blocks: [
      {
        type: "p",
        text: "Office partition disposal in Dubai splits cleanly into two jobs: freestanding desk dividers, acoustic screens and modular cubicle panels can be dismantled and carried out by an office clearance crew, while fixed floor-to-ceiling gypsum or glass fit-out walls must be stripped by a fit-out contractor and cleared of live wiring before collection.",
      },
      {
        type: "p",
        text: "Send wide photos of the workstation rows and partition runs on WhatsApp, with your tower name, floor and loading-bay rules. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Fixed walls belong to fit-out, not furniture removal",
        body: "Full-height glass meeting rooms, gypsum stud walls and ceiling-tracked partitions are part of the office fit-out. Have a fit-out contractor strip them out and isolate any embedded power or fire-alarm wiring before booking debris collection.",
      },
      { type: "h2", text: "Freestanding cubicles vs fixed fit-out walls" },
      {
        type: "p",
        text: "Before booking a clearance in Business Bay, DIFC, JLT or Dubai Silicon Oasis, check how the partitions are fixed to the desks, floor and ceiling.",
      },
      {
        type: "ul",
        items: [
          "Desk-mounted acoustic screens and modesty panels: fabric, felt or perspex dividers clamped or screwed onto workstation tops. Our crews unbolt and remove these alongside the desks",
          "Freestanding modular cubicle systems: interlocking fabric or laminate panels standing on levelling feet between workstations. We dismantle standard freestanding cubicle runs once power and data leads are disconnected",
          "Floor-to-ceiling glass or gypsum partitions: framed into aluminium ceiling channels or bolted through raised-floor tiles. Stripping these risks damaging sprinkler heads, ceiling grids and floor boxes, so a fit-out contractor handles demolition first",
        ],
      },
      {
        type: "p",
        text: "If you are clearing desks, task chairs and filing cabinets from the same floor, our [office furniture disposal guide](/blog/office-furniture-disposal-dubai) covers how to separate reusable pieces from scrap.",
      },
      { type: "h2", text: "Power trunking, data cables and landlord rules" },
      {
        type: "p",
        text: "Many modular cubicle spines hide power rails, floor-box extensions and Ethernet patch cables along the bottom skirting channel. Those must be cleared before panels are unclipped.",
      },
      {
        type: "ol",
        items: [
          "Check your lease reinstatement clause first: some Dubai landlords expect the unit returned to shell-and-core, while others ask to keep existing meeting-room glass",
          "Have your building electrician or IT team switch off and disconnect any hard-wired power trunking running inside cubicle bases",
          "Unplug desktop PCs, monitors, IP phones and patch leads from desk grommets and lift out IT hardware first — our [IT asset disposal guide](/blog/it-asset-disposal-dubai) explains data wiping and hardware separation",
          "Remove whiteboards, pinboards, nameplates and company signage attached to the screens",
        ],
      },
      {
        type: "p",
        text: "If a fit-out contractor is also demolishing fixed gypsum walls or ceilings, remember that construction and demolition waste must be handled separately under Dubai's waste rules; our [renovation waste rules guide](/blog/renovation-waste-rules-dubai) sets out who is responsible.",
      },
      { type: "h2", text: "Glass dividers, acoustic panels and aluminium frames" },
      {
        type: "p",
        text: "Office screens look light until 20 of them are stacked together in a corridor. Sorting materials cleanly speeds up loading and protects commercial lifts.",
      },
      {
        type: "ul",
        items: [
          "Tempered glass desk dividers and half-height glazing: remove loose glass inserts where possible, wrap edges in cardboard and tape a cross across any chipped or cracked pane. For handling large sheets of unfixed glass after a refit, see our [shower screen disposal guide](/blog/shower-screen-disposal-dubai)",
          "Fabric and acoustic foam panels: stack flat against one wall away from fire exits so the crew can trolley them straight to the goods lift",
          "Aluminium connector posts, feet and brackets: bundle long extrusions with tape or cable ties and bag loose bolts so screws are not trodden into commercial carpet tiles",
        ],
      },
      {
        type: "p",
        text: "Clean, matching modular cubicle sets with all posts and brackets intact sometimes attract a secondhand office furniture buyer if you have two weeks before lease end. Faded fabric screens, mismatched sizes and scratched perspex rarely resell.",
      },
      { type: "h2", text: "Booking loading bays, goods lifts and after-hours slots" },
      {
        type: "p",
        text: "In Dubai commercial towers, the paperwork takes longer than the unbolting. Most buildings restrict bulky office clearances to evenings or weekends so crews do not block tenant lifts during working hours.",
      },
      {
        type: "ul",
        items: [
          "Request the landlord's NOC, move-out permit or contractor gate pass early — commercial hubs and free zones can take several working days to approve access",
          "Reserve the loading bay and goods lift window, and check maximum vehicle height in basement docks",
          "Send us any crew ID or vehicle registration details the building requires so we provide them ahead of the slot",
        ],
      },
      {
        type: "p",
        text: "Our [free zone office clearance guide](/blog/free-zone-office-clearance-dubai) and [office relocation checklist](/blog/office-relocation-clearance-checklist-dubai) cover gate passes and lease-handover sequencing in detail.",
      },
      { type: "h2", text: "Reuse, recycling and clearing the rest of the floor" },
      {
        type: "p",
        text: "Our [office clearance service](/services/office-clearance) dismantles workstations and freestanding partitions, works evenings or weekends where your building allows it, carries everything out through the goods lift and sweeps the cleared area. Clean, usable panels and furniture are set aside for reuse where possible, aluminium and electronics are kept separate for recycling where possible, and the rest is disposed of properly.",
      },
      {
        type: "p",
        text: "See our [pricing page](/pricing) to understand how load volume, dismantling time and tower access shape your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day clearance is offered only when a crew and your building pass are both available, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew remove full-height glass meeting-room partitions?" },
      {
        type: "p",
        text: "No. Fixed floor-to-ceiling glass or gypsum partitions are part of the building fit-out and must be taken down by a fit-out contractor. Once the panels and frames are safely unfixed and stacked, we can quote to collect them.",
      },
      { type: "h3", text: "Can you clear office partitions outside working hours?" },
      {
        type: "p",
        text: "Yes, evening and weekend clearances are standard for Dubai commercial towers, subject to your building's permitted working hours and our published operating hours.",
      },
      { type: "h3", text: "Do we need to strip power sockets out of the cubicle dividers first?" },
      {
        type: "p",
        text: "Yes. Any hard-wired power rail or floor-box connection feeding a cubicle spine must be isolated and disconnected by an electrician before we dismantle the panels. Simple plug-in extension leads can just be unplugged.",
      },
      { type: "h3", text: "Can you provide crew and truck details for a tower gate pass?" },
      {
        type: "p",
        text: "Yes. Send us your building or free-zone access form as early as possible so we can supply the crew and vehicle details in time for approval.",
      },
    ],
    sources: [
      { label: "JLT / DMCC: Retail Tenant Handbook (access, contractors and loading bays)", url: "https://jlt.ae/hubfs/JLT/Community%20Governance%20web/Retail%20Tenant%20Handbook%20R4.pdf" },
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
    ],
  },
  {
    slug: "planter-disposal-dubai",
    title: "Planter disposal in Dubai: heavy pots and dead plants",
    description:
      "Planter disposal in Dubai for concrete troughs, cracked terracotta pots and balcony planters: bag loose soil, save healthy plants, and book garden pickup.",
    date: "2026-12-27",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "garden-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Planter disposal in Dubai comes down to weight and soil control. Empty plastic and fibreglass pots are light to carry, while concrete troughs and large glazed ceramic planters filled with wet potting mix and drainage gravel can weigh as much as a heavy appliance. Empty loose soil into sturdy sacks before collection from a tower balcony, or show full planters in your photos so bagging is included in the quote.",
      },
      {
        type: "p",
        text: "Send a photo of the planters on WhatsApp, with your floor or villa gate access and whether the pots are empty or full of soil. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Stop watering two days before collection",
        body: "Dry potting soil weighs a fraction of waterlogged compost and does not drip muddy water through living rooms, corridors or tower lifts. Turn off balcony drip lines or skip watering ahead of pickup day.",
      },
      { type: "h2", text: "Concrete, terracotta, ceramic and plastic planters" },
      {
        type: "p",
        text: "Dubai's summer sun and irrigation salts break down outdoor pots fast, and different materials travel in very different ways.",
      },
      {
        type: "ul",
        items: [
          "Plastic and resin pots: light once empty, though sun-baked plastic cracks into brittle strips when squeezed. Stack smaller ones inside larger tubs",
          "Fibreglass and lightweight composite troughs: common on high-rise terraces in Dubai Marina, JBR and Downtown Dubai. Light on their own, yet heavy when packed with expanded clay pebbles and damp soil",
          "Terracotta and glazed ceramic pots: heavy and fragile. Hairline cracks split open as soon as a full pot is tilted, so empty them first or tell us if any pot is already cracked",
          "Cast concrete and stone planters: very heavy and often a two-person lift even empty. Note that built-in blockwork planter beds cemented to a villa wall or terrace floor are masonry structures, not freestanding planters, and need a contractor to demolish",
        ],
      },
      {
        type: "p",
        text: "Broken terracotta and ceramic pots do not go into Dubai's green dry-recyclable bins. Dubai Municipality's Waste Segregation Guide limits dry recyclables to clean packaging materials rather than ceramic shards or garden soil; see our [Dubai waste segregation guide](/blog/dubai-waste-segregation-rules) for what building bins accept.",
      },
      { type: "h2", text: "Emptying wet soil, gravel and dead roots" },
      {
        type: "p",
        text: "A full planter is hard to grip cleanly because the rim can snap under the weight of the soil. A few minutes of preparation keeps hallways spotless and speeds up loading.",
      },
      {
        type: "ol",
        items: [
          "Pull out dead stems, dried palm shoots and woody root balls first, and shake loose compost back into the pot",
          "Scoop soil, sand and drainage gravel into heavy-duty rubble sacks filled only halfway so each bag can be lifted cleanly",
          "Wrap broken ceramic or sharp terracotta shards in newspaper or cardboard inside a sturdy box rather than dropping jagged edges into thin plastic bin liners",
          "Detach plastic saucers, bamboo stakes, plant cages and drip-irrigation emitters clipped into the rim",
        ],
      },
      {
        type: "p",
        text: "If a wider garden clear-out has also left heaps of excavated sand, lifted turf or lawn spoil, our [soil and turf removal guide](/blog/soil-turf-removal-dubai) covers how heavy landscaping loads are quoted.",
      },
      { type: "h2", text: "Saving healthy plants and intact pots" },
      {
        type: "p",
        text: "Before throwing everything out ahead of a move, check whether the plants or pots still have life left in them.",
      },
      {
        type: "ul",
        items: [
          "Healthy potted plants: established palms, bougainvillea, ficus and snake plants go quickly when offered free or cheap on community groups in JVC, Arabian Ranches, Emirates Living and Mirdif",
          "Clean, uncracked ceramic or fibreglass planters: empty and wipe them down, and neighbours will often collect them the same day without needing a van",
          "Dead plants, root-bound tubs and cracked concrete troughs: go straight to collection rather than sitting on a balcony until handover inspection",
        ],
      },
      {
        type: "p",
        text: "Do not tip unwanted soil into communal flowerbeds or leave cracked pots beside building bin enclosures without permission.",
      },
      { type: "h2", text: "Getting heavy planters off a Dubai tower balcony" },
      {
        type: "p",
        text: "Balcony planters have to cross your living room and apartment corridor to reach the lift. We do not leave soil trails in a building lift, so loose soil in a balcony planter should be bagged first or clearly shown in your photos so bagging on site is priced in.",
      },
      {
        type: "ul",
        items: [
          "Check with reception whether bulky terrace items require a service lift booking or move-out pass — our guide to [tower junk pickups in Dubai](/blog/junk-pickup-from-a-dubai-tower) sets out what security usually asks for",
          "Roll up living-room rugs between the balcony sliding door and the front door",
          "If old balcony chairs, drying racks or storage boxes are leaving at the same time, include them in the same photo; our [balcony junk removal guide](/blog/balcony-junk-removal-dubai) covers full terrace clear-outs",
        ],
      },
      { type: "h2", text: "Villa garden planters and mixed landscaping loads" },
      {
        type: "p",
        text: "In a villa, line empty pots and soil bags near the side gate or driveway so the crew has a straight run to the truck. If your landscaper has also left trimmed branches, dead hedges or a dismantled shade frame behind, everything can go on one visit. See our guides on [garden waste collection](/blog/garden-waste-collection-dubai), [palm frond disposal](/blog/palm-frond-disposal-dubai) and [pergola disposal](/blog/pergola-disposal-dubai).",
      },
      {
        type: "p",
        text: "Our [garden waste removal service](/services/garden-waste-removal) collects planters, dead plants, bagged soil, cuttings and outdoor garden clutter across Dubai, and sweeps the cleared area afterwards. Visit our [pricing page](/pricing) to see how weight, volume and access set your quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Do I have to empty soil out of villa planters before you arrive?" },
      {
        type: "p",
        text: "For ground-floor villa gardens, smaller pots can stay filled as long as they are shown in your photos so we price the weight accurately. Large concrete troughs and any planters coming through a tower lift should be emptied into sacks first, or quoted for bagging on site.",
      },
      { type: "h3", text: "Can you remove a built-in brick or concrete planter bed?" },
      {
        type: "p",
        text: "No. Fixed masonry planter boxes built into a terrace or boundary wall require a landscaping or renovation contractor to break out first. Once demolished and bagged as rubble, we can collect the debris.",
      },
      { type: "h3", text: "Will you take cracked terracotta pots and ceramic shards?" },
      {
        type: "p",
        text: "Yes. Place loose broken pieces inside a closed cardboard box or heavy rubble sack so sharp ceramic edges cannot cut through bags during carrying.",
      },
      { type: "h3", text: "Can I throw small plastic nursery pots in the green recycling bin?" },
      {
        type: "p",
        text: "Only clean, dry, accepted plastic packaging belongs in green dry-recyclable bins. Soil-stained nursery pots and brittle UV-damaged planters should be rinsed or disposed of with general or garden waste rather than contaminating recycling.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "light-fixture-disposal-dubai",
    title: "Light fixture disposal in Dubai: lamps and chandeliers",
    description:
      "Light fixture disposal in Dubai for chandeliers, ceiling pendants and floor lamps: isolate wiring first, pack glass shades, separate bulbs, and book pickup.",
    date: "2026-12-27",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Light fixture disposal in Dubai starts with separating plug-in lamps from hard-wired ceiling and wall lights. Floor lamps and table lamps simply unplug and have their bulbs removed, whereas chandeliers, ceiling pendants and wall sconces must be isolated at the breaker and taken down by an electrician before a crew collects them.",
      },
      {
        type: "p",
        text: "Send a photo of the removed fixtures or lamps on WhatsApp, with any other household items going in the same visit. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Off the ceiling and electrically dead first",
        body: "We collect chandeliers, pendants and wall lights once an electrician has disconnected the wiring, capped the terminals and set the fixture safely on the floor. Our crew does not work at height on ladders or disconnect live electrical circuits.",
      },
      { type: "h2", text: "Plug-in lamps vs hard-wired ceiling lights" },
      {
        type: "p",
        text: "Not every light in a home needs a tradesperson, so separate what plugs into a socket from what is wired into the ceiling.",
      },
      {
        type: "ul",
        items: [
          "Floor lamps, arc lamps and table lamps: unplug from the wall, unscrew the shade and bulb, and coil the cord. Heavy marble-base arc lamps are fine for our crew to carry once unplugged",
          "Ceiling pendants, flush mounts and wall sconces: wired into ceiling roses or gypsum cutouts. Have a qualified electrician switch off the circuit, bring the fitting down and cap any exposed wires",
          "Villa chandeliers in double-height foyers: common in Emirates Living, Mirdif, Jumeirah and Nad Al Sheba. Taking down a heavy crystal chandelier from a high ceiling needs proper scaffolding or a specialist installer, never a quick tug from a household step ladder",
        ],
      },
      {
        type: "p",
        text: "If you live in a rented flat or villa, check your move-in inventory before removing fixed light fittings. Taking down a landlord's ceiling lights or leaving bare wires exposed at handover causes deductions; our [Dubai move-out security deposit guide](/blog/security-deposit-dubai-move-out-items) covers what landlords inspect. If a ceiling fan with an integrated light is also coming down, see our [ceiling fan disposal guide](/blog/ceiling-fan-disposal-dubai).",
      },
      { type: "h2", text: "Separating LED, halogen and fluorescent bulbs" },
      {
        type: "p",
        text: "Light bulbs should always come out of a fixture before it is moved or packed, both to stop glass shattering in transit and because certain lamps need special disposal.",
      },
      {
        type: "ul",
        items: [
          "Compact fluorescent lamps (CFLs) and linear fluorescent tubes: contain small amounts of mercury and must not be snapped or tossed into general household rubbish",
          "LED bulbs and recessed LED spotlights: contain small electronic drivers and circuit boards, so treat them as e-waste rather than glass packaging",
          "Smart bulbs and battery-powered motion sensor lights: remove any replaceable AA or lithium batteries first; our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) explains where spent cells go",
        ],
      },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide directs lamps and electrical waste to a Smart Sustainability Oasis or an approved e-waste processor rather than general or green bins. Check our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide) and [e-waste guide for Dubai](/blog/e-waste-disposal-dubai) for current drop-off options.",
      },
      { type: "h2", text: "Packing crystal drops, glass shades and long stems" },
      {
        type: "p",
        text: "Light fittings are awkward because thin glass globes, crystal chains and bent metal arms snag on doorways and shatter easily on porcelain floor tiles.",
      },
      {
        type: "ol",
        items: [
          "Remove every bulb and pack intact fluorescent or LED lamps in a separate small box lined with paper",
          "Unclip loose crystal garlands, glass globes and fabric lamp shades, wrapping glass shades individually in newspaper or cardboard",
          "Lay a dismantled chandelier flat on a sheet of cardboard or inside a wide open carton so metal arms do not bend or scrape walls",
          "Tape any cracked glass diffuser across both sides and mark the box clearly so nobody reaches inside bare-handed",
          "Bag ceiling mounting plates, chains, canopies and wire nuts together beside the fitting",
        ],
      },
      {
        type: "p",
        text: "For tall metal floor lamps with screw-together stems, leave them standing or unscrew the shaft into shorter sections if your apartment lift is tight.",
      },
      { type: "h2", text: "Sell, donate or collect" },
      {
        type: "p",
        text: "Quality lighting holds secondhand value far better than worn flat-pack furniture, provided all shades and brackets are still with it.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: intact brass pendants, branded floor lamps and crystal chandeliers in good condition often sell on local classifieds or community groups if you include a photo of the fixture switched on before the electrician takes it down. See our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai)",
          "Donate: clean, working plug-in table and floor lamps with undamaged shades may be accepted by local charities; check our [furniture donation guide](/blog/donate-furniture-dubai) before assuming a pickup",
          "Book a collection: the cleanest route for corroded bathroom sconces, yellowed plastic diffusers, snapped floor-lamp bases, mismatched refit fittings or broken glass chandeliers",
        ],
      },
      {
        type: "p",
        text: "Never leave broken glass shades or long fluorescent tubes propped beside a building waste chute or outdoor bin enclosure.",
      },
      { type: "h2", text: "Booking a collection for old lighting" },
      {
        type: "p",
        text: "One small table lamp on its own is easy to drop off with other small electricals, whereas a heavy villa chandelier, an arc lamp with a marble base or a box of old refit fittings is simpler to pair with a home or renovation clear-out.",
      },
      {
        type: "p",
        text: "Our [mixed junk collection](/services/junk-removal) takes removed light fixtures, floor lamps and household clutter from any floor, keeps electrical items separate where possible, sets aside clean usable pieces for reuse and sweeps up afterwards. Check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew take a chandelier down from the ceiling?" },
      {
        type: "p",
        text: "No. Hard-wired ceiling lights and chandeliers must be disconnected and lowered by a qualified electrician or specialist installer first. Once the fitting is off the ceiling and resting safely on the floor, we can collect it.",
      },
      { type: "h3", text: "Can I throw old LED bulbs or fluorescent tubes in the glass recycling bin?" },
      {
        type: "p",
        text: "No. Glass recycling bins are for food jars and bottles, not light bulbs containing electronics, coatings or mercury. Take lamps and tubes to a Smart Sustainability Oasis or an approved e-waste drop-off point.",
      },
      { type: "h3", text: "Do you take heavy marble-base arc floor lamps?" },
      {
        type: "p",
        text: "Yes. Unplug the lamp, remove the bulb and shade, and show the marble base in your WhatsApp photo so we send the right crew for the weight.",
      },
      { type: "h3", text: "What if a glass chandelier shade is already broken?" },
      {
        type: "p",
        text: "Carefully place the broken glass inside a taped cardboard box labelled as broken glass and leave it beside the metal frame. Mention it in your message so the crew handles the box safely.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "dehumidifier-disposal-dubai",
    title: "Dehumidifier disposal in Dubai: refrigerant and tanks",
    description:
      "Dehumidifier disposal in Dubai for compressor and desiccant units: empty water tanks, keep refrigerant sealed, check drop-offs, and book appliance pickup.",
    date: "2026-12-28",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Dehumidifier disposal in Dubai requires treating the machine as an electrical appliance — and, for compressor models, as a refrigerant-bearing unit like a small fridge. Empty the water tank, detach any continuous-drain hose and let the coils dry for 24 hours before dropping a single unit at an appliance collection point or booking an appliance pickup.",
      },
      {
        type: "p",
        text: "Send a photo of the dehumidifier and any other appliances or household clutter going with it on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Keep the sealed cooling coils intact",
        body: "Do not break open, crush or dismantle a compressor dehumidifier to strip copper pipes. Piercing the sealed circuit vents refrigerant gas, which is unsafe and regulated in the UAE.",
      },
      { type: "h2", text: "Compressor vs desiccant dehumidifiers" },
      {
        type: "p",
        text: "Portable dehumidifiers are common in coastal Dubai towers across Dubai Marina, JBR, Palm Jumeirah and Dubai Creek Harbour, as well as ground-floor villa storerooms. Check the rating sticker on the back panel to see which type you own.",
      },
      {
        type: "ul",
        items: [
          "Compressor dehumidifiers: the most common household type in Dubai. They are heavier, hum like a small fridge and list a refrigerant gas code on the rear label. They must stay intact and upright so refrigerant and compressor oil do not leak",
          "Desiccant dehumidifiers: lighter, quieter units that use an internal silica wheel and heater instead of a compressor. They contain no refrigerant, yet still contain circuit boards, fans and heating elements and count as e-waste",
          "Mini thermoelectric Peltier dehumidifiers: small plug-in wardrobe boxes that belong with small electrical waste rather than household rubbish",
        ],
      },
      {
        type: "p",
        text: "If you are also replacing a fridge, freezer or split AC unit during the same clear-out, we have separate guides for [fridge disposal](/blog/how-to-dispose-of-a-fridge-in-dubai) and [AC unit disposal](/blog/ac-unit-disposal-dubai).",
      },
      { type: "h2", text: "Draining the tank and drying the hose" },
      {
        type: "p",
        text: "A dehumidifier that ran recently still holds condensation inside the internal drip tray and lower coils. Moving it straight from a humid bathroom or laundry room leaves stale water dripping across corridors and lift floors.",
      },
      {
        type: "ol",
        items: [
          "Switch the machine off at the wall and leave it standing upright for 24 hours so water finishes draining into the bucket",
          "Pull out the water collection tank, tip it into a sink or floor drain and wipe it dry before sliding it back in",
          "Unscrew any continuous-drain plastic hose from the back port, coil it and drain standing water out of the tubing",
          "Tape the tank drawer closed with low-tack tape so it does not slide out on stairs or over lift thresholds",
          "Coil the power cord neatly and tape it to the side handle so it does not snag castors or doorways",
        ],
      },
      {
        type: "p",
        text: "If the unit was stored in a damp villa storeroom and the mesh air filter is mouldy, wipe the outer casing or bag the loose dust filter before collection.",
      },
      { type: "h2", text: "Why refrigerant units don't go in household bins" },
      {
        type: "p",
        text: "Under UAE rules regulating ozone-depleting and cooling substances, refrigerant-bearing appliances should go through proper specialist recovery rather than general waste. Dubai Municipality's Waste Segregation Guide also separates electrical waste from general and dry-recyclable building bins.",
      },
      {
        type: "p",
        text: "Never drop a broken dehumidifier into a green recycling container or leave it beside an outdoor bin enclosure. Leaving bulky electrical appliances beside public bins is treated as a violation under Dubai's public cleanliness rules; our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules) explains why.",
      },
      { type: "h2", text: "Resale, drop-off points or appliance collection" },
      {
        type: "p",
        text: "Because Dubai's coastal humidity peaks every summer and autumn, a clean, working dehumidifier with an intact tank and clean filter sells quickly on building residents' groups. Broken compressor units or machines with dead sensors rarely attract buyers.",
      },
      {
        type: "ul",
        items: [
          "Drop off a single small unit yourself: if you have a car and only one dead portable dehumidifier, check retail small-appliance take-back points or municipal e-waste stations first. Our guides on [where to drop off used appliances in Dubai](/blog/where-to-drop-off-used-appliances-dubai) and [Dubai recycling centres](/blog/dubai-recycling-centres-guide) cover what to verify before driving over",
          "Book a collection for heavy or mixed loads: practical for bulky 20-litre or 50-litre commercial compressor units, tower apartments without easy car access or when a broken dehumidifier is leaving alongside a washing machine, old furniture or move-out clutter",
        ],
      },
      {
        type: "p",
        text: "Our [appliance removal service](/services/appliance-removal) carries unplugged dehumidifiers and heavy household appliances from any floor, protects floors on the way out and directs electrical equipment towards specialist recycling where possible. For boxes of smaller dead electronics and cables leaving on the same trip, see our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai), or check our [pricing page](/pricing) to see how volume and access set your quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "How do I know if my dehumidifier contains refrigerant gas?" },
      {
        type: "p",
        text: "Check the specification plate on the rear panel. Compressor models list a refrigerant code such as R290, R134a or R410A along with the charge weight in grams. Desiccant units do not list a refrigerant gas.",
      },
      { type: "h3", text: "Can a dehumidifier lie flat while waiting for collection?" },
      {
        type: "p",
        text: "Keep compressor models standing upright. Laying a compressor unit on its side lets residual water spill from internal trays and can shift compressor oil inside the cooling circuit.",
      },
      { type: "h3", text: "Do you take heavy commercial building-drying dehumidifiers?" },
      {
        type: "p",
        text: "Yes, once unplugged and drained. Send a photo showing the machine and the access route on WhatsApp so we send the right crew for the weight.",
      },
      { type: "h3", text: "Can you collect a dehumidifier on its own or only with other items?" },
      {
        type: "p",
        text: "We collect single items as well as mixed loads. That said, pairing one portable dehumidifier with other unwanted storeroom or balcony clutter usually gives better value for a truck visit.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "ILO NATLEX: UAE Cabinet Resolution No. 26 of 2014 on the national regime of ozone-depleting substances", url: "https://natlex.ilo.org/dyn/natlex2/r/natlex/fe/details?p3_isn=98630" },
    ],
  },
  {
    slug: "home-desk-disposal-dubai",
    title: "Home desk disposal in Dubai: study and standing desks",
    description:
      "Home desk disposal in Dubai for study tables, electric standing desks and gaming setups: clear cables, unbolt heavy legs, wrap glass, and book pickup.",
    date: "2026-12-28",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Home desk disposal in Dubai starts with unplugging monitors, cable trays and standing-desk power bricks, then emptying pedestal drawers so the frame can be lifted or unbolted cleanly. Freestanding study tables, corner gaming desks and motorised sit-stand frames are dismantled on site when they will not clear a bedroom doorway, while wall-mounted floating desks need a handyman to unfix them from the wall first.",
      },
      {
        type: "p",
        text: "Send a photo of the desk on WhatsApp, with your floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Lower electric standing desks before unplugging",
        body: "Bring a motorised sit-stand desk down to its lowest height before switching it off at the wall. Extended telescopic legs are top-heavy, catch low door frames and are much harder to unbolt safely.",
      },
      { type: "h2", text: "Study desks, electric standing desks and wall-mounted tops" },
      {
        type: "p",
        text: "Most Dubai spare bedrooms and living-room work corners hold one of four desk styles, and each moves differently.",
      },
      {
        type: "ul",
        items: [
          "Flat-pack study desks and IKEA trestle tables: light particleboard tops with bolt-on legs or drawer pedestals. Our crew carries them whole where lifts allow or dismantles standard fixings on site",
          "Motorised standing desks: much heavier than they look because of twin steel lift columns, crossbars and power control boxes. Unplug the power lead and mention in your photo message that it is an electric sit-stand frame",
          "L-shaped gaming desks and glass computer tables: wide corners rarely turn out of a narrow bedroom doorway assembled, and tempered glass tops need separate wrapping",
          "Floating wall-mounted desks and built-in study alcoves: bolted into gypsum board or blockwork. Have a handyman or carpenter unfix them from the wall first, and check with your landlord before removing fitted joinery in a rented flat",
        ],
      },
      {
        type: "p",
        text: "This guide covers residential home desks only. Commercial workstation runs and corporate clearances sit in our [office furniture disposal guide](/blog/office-furniture-disposal-dubai) and [office partition disposal guide](/blog/office-partition-disposal-dubai).",
      },
      { type: "h2", text: "Clearing monitors, cable trays and drawers" },
      {
        type: "p",
        text: "A home workstation hides far more loose kit underneath the desktop than people expect. Clear it the night before so nothing you need leaves clamped to the frame.",
      },
      {
        type: "ol",
        items: [
          "Unclamp monitor arms, ring lights, microphone booms and webcam mounts from the rear edge of the tabletop",
          "Unplug power strips, laptop chargers, USB hubs and under-desk cable trays, pulling every cord out of desktop grommets",
          "Empty drawers and side pedestals of passports, notebooks, spare keys, hard drives and stationery",
          "Tape sliding keyboard trays and built-in drawers shut with low-tack tape, or remove loose drawers so the carcase is lighter to carry",
        ],
      },
      {
        type: "p",
        text: "If an old laptop, broken monitor or box of tangled cables is going on the same visit, keep electronics separate from the desk and wipe personal data first. See our [laptop wiping guide](/blog/wipe-laptop-before-recycling-dubai) and [e-waste guide for Dubai](/blog/e-waste-disposal-dubai).",
      },
      { type: "h2", text: "Unbolting wide tabletops, glass tops and heavy steel frames" },
      {
        type: "p",
        text: "Most modern home desks measure 140 cm to 180 cm wide. They came into your apartment flat-packed in cardboard, which is why they often need their legs taken off before leaving.",
      },
      {
        type: "ul",
        items: [
          "Bolted metal or wooden legs: our crews bring tools to unbolt standard legs and flat-pack frames so the tabletop rides flat in the service lift",
          "Glass desktops: flag glass panels in your WhatsApp photo. Wrap loose glass sheets in cardboard or a blanket, and run wide packing tape across any cracked glass pane",
          "Solid glued wooden desks: fixed antique or heavy joinery writing desks travel whole and are not sawn in half inside your room. Measure bedroom doorways and hallway turns first",
        ],
      },
      {
        type: "p",
        text: "If a broken electric standing desk has a dead motor, leave the steel legs attached at their current height and show them in your photo so the crew plans the lift route accurately.",
      },
      { type: "h2", text: "Sell, donate or book a collection" },
      {
        type: "p",
        text: "Working standing desks, clean white study tables and solid oak desks are popular with remote workers and students moving into Dubai flats.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: clean sit-stand desks and intact IKEA sets often sell within a few days on building residents' groups in Dubai Marina, JLT, JVC and Business Bay. Our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai) explains when listing is worth your time",
          "Donate: sturdy, clean study desks without peeling edges or broken drawers may be accepted by charities; check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a pickup",
          "Book a collection: the direct option for water-swollen chipboard, sagging desktops, dead standing-desk motors, cracked glass tops or a tight handover deadline",
        ],
      },
      {
        type: "p",
        text: "If a worn rolling desk chair is leaving alongside the desk, include both in the same photo so one fixed quote covers the whole corner.",
      },
      { type: "h2", text: "Getting a home desk out of a Dubai tower or villa" },
      {
        type: "p",
        text: "In managed towers, carrying a desk through the lobby normally requires a service lift booking or move-out pass. Check with reception a day or two ahead; our guide to [tower junk pickups in Dubai](/blog/junk-pickup-from-a-dubai-tower) sets out what security usually asks for.",
      },
      {
        type: "p",
        text: "Our [furniture removal service](/services/furniture-removal) dismantles standard flat-pack and bolted desks, carries from any floor, protects door frames on the way out, sweeps up afterwards and sets aside clean, usable desks for reuse where possible. Check our [pricing page](/pricing) to see how volume and access affect your quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew dismantle a motorised standing desk?" },
      {
        type: "p",
        text: "Yes, standard bolted tabletops and legs can be separated on site when the desk will not fit through a doorway or lift intact. Lower the desk to its minimum height and unplug all cables before we arrive.",
      },
      { type: "h3", text: "Can you take a wall-mounted folding or floating desk off the wall?" },
      {
        type: "p",
        text: "No. Wall-mounted desks bolted into gypsum or blockwork should be unfixed by a handyman or yourself beforehand so the wall stays undamaged. Once it is down on the floor, we collect it.",
      },
      { type: "h3", text: "Will you take my old desk chair and broken monitor in the same trip?" },
      {
        type: "p",
        text: "Yes. Show the desk, chair and any old monitors or cables together in your WhatsApp photo so everything is included in one fixed quote. We keep electronics separate for recycling.",
      },
      { type: "h3", text: "Do I need to keep the original Allen key or manual?" },
      {
        type: "p",
        text: "No, our crews carry standard tools for flat-pack and bolted desks. If your standing desk uses an unusual security bolt, keeping that key handy saves time.",
      },
    ],
  },
  {
    slug: "air-purifier-disposal-dubai",
    title: "Air purifier disposal in Dubai: HEPA units and filters",
    description:
      "Air purifier disposal in Dubai for HEPA towers, smart purifiers and spent filters: bag dusty cartridges, check UV lamps, drain tanks, and recycle safely.",
    date: "2026-12-29",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Air purifier disposal in Dubai separates the dusty filter cartridges from the electrical unit itself. Used HEPA and carbon filters go into a tied black general-waste bag, while the purifier housing — with its motor, fan, circuit board and sensors — counts as electrical waste and belongs at an electronics drop-off point or in an e-waste collection rather than a household bin.",
      },
      {
        type: "p",
        text: "Send a photo of the air purifier and any other electronics or household clutter leaving with it on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Bag spent HEPA filters before moving the unit",
        body: "Filters used through Dubai's summer dust storms hold packed desert grit and allergens. Seal old cartridges in a tied rubbish sack before carrying the purifier through bedrooms, hallways or tower lifts.",
      },
      { type: "h2", text: "HEPA towers, purifier-humidifiers and UV units" },
      {
        type: "p",
        text: "Home and office air purifiers vary in what sits inside the plastic shell, so check the model before unplugging and packing it.",
      },
      {
        type: "ul",
        items: [
          "Standard HEPA and carbon-filter purifiers: plug-in towers or tabletop cylinders with a brushless motor and air-quality sensor. Unplug, coil the cable and bag the dusty filter separately",
          "Purifier-humidifier combination units: empty the water reservoir completely, remove the damp evaporative wick and leave the tray open overnight so stale water does not drip in transit",
          "Units with internal UV-C sanitising lamps: some purifiers house a small glass UV bulb containing trace mercury. Keep the casing intact and never smash the lamp or toss the unit into general rubbish",
        ],
      },
      {
        type: "p",
        text: "If you are disposing of a compressor dehumidifier rather than an air purifier, those units contain sealed refrigerant gas and follow our [dehumidifier disposal guide](/blog/dehumidifier-disposal-dubai) instead.",
      },
      { type: "h2", text: "Removing and bagging spent HEPA and carbon filters" },
      {
        type: "p",
        text: "Most people wonder whether used air-purifier filters can go in the green recycling bin. They cannot: HEPA media blends fibreglass or synthetic fibres, plastic frames, rubber gaskets and trapped fine dust.",
      },
      {
        type: "ol",
        items: [
          "Switch the purifier off at the wall and open the rear or bottom filter hatch over a bin liner so loose dust falls straight into the bag",
          "Slide out the pre-filter mesh, HEPA drum and activated-carbon cartridge without shaking them indoors",
          "Tie the used filters inside a black general-waste bag and put that bag in your regular household rubbish bin",
          "Snap the empty hatch cover back onto the purifier housing and tape loose grilles shut so panels do not pop open while being carried",
        ],
      },
      {
        type: "p",
        text: "If you still have boxed, unopened replacement filters for a broken machine, offer those separately on a residents' group — genuine spare cartridges sell far faster than a faulty fan unit.",
      },
      { type: "h2", text: "Unlinking smart purifiers and checking remotes" },
      {
        type: "p",
        text: "Many modern purifiers in Dubai connect to home Wi-Fi networks or come with small magnetic remote controls.",
      },
      {
        type: "ul",
        items: [
          "Smart Wi-Fi purifiers: remove the device from its companion phone app and hold the reset button before donating or selling it so the next owner can pair it cleanly. We collect hardware and do not provide data-destruction certificates",
          "Magnetic handheld remotes: pop out the coin-cell lithium battery before disposal and keep spent cells out of general rubbish. Our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) explains where button cells go safely",
        ],
      },
      { type: "h2", text: "Where to drop off an old air purifier in Dubai" },
      {
        type: "p",
        text: "A working, clean purifier from a well-known brand often sells quickly on community groups in Dubai Marina, JLT, JVC or Arabian Ranches, especially if you mention the filter model number. A dead motor, noisy bearing or discontinued filter unit should head straight for e-waste recycling.",
      },
      {
        type: "ul",
        items: [
          "Small-appliance drop-off points: if you only have one dead desktop or bedroom purifier and a car, dropping it at a verified retail take-back point is usually the simplest free option. See our guide on [where to drop off used appliances in Dubai](/blog/where-to-drop-off-used-appliances-dubai)",
          "Municipal recycling stations: Dubai Municipality's Waste Segregation Guide directs electrical waste away from general and green bins towards a Smart Sustainability Oasis or an approved e-waste processor. Check our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide) before driving over",
        ],
      },
      {
        type: "p",
        text: "Do not drop an air purifier down a tower waste chute or leave it beside an outdoor bin enclosure; under Dubai's public cleanliness rules, leaving bulky electrical goods near bins is treated as a violation. Our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules) covers the rules.",
      },
      { type: "h2", text: "When to book e-waste collection instead" },
      {
        type: "p",
        text: "Booking a truck for one compact bedroom purifier rarely makes sense unless you have no car or cannot carry a heavy tower model. Collection works well when clearing tall multi-room purifiers, office units or a mixed box of dead electronics, cables and move-out furniture.",
      },
      {
        type: "p",
        text: "Our [e-waste collection service](/services/e-waste-removal) picks up household and office electrical items from any floor, keeps electronics separate from general junk and directs them towards recycling where possible. For old TVs, routers and boxes of adaptors leaving on the same visit, see our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai), or check our [pricing page](/pricing) to see how volume and access set a quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I put used HEPA air-purifier filters in the green recycling bin?" },
      {
        type: "p",
        text: "No. Spent HEPA and carbon filters combine glued fibres, plastic rims and trapped fine dust, so they belong sealed in a black general-waste bag rather than dry recycling.",
      },
      { type: "h3", text: "Should I leave the old filter inside the machine for e-waste pickup?" },
      {
        type: "p",
        text: "Take the dirty filter out, seal it in a rubbish bag and dispose of it in household general waste first. Leaving dust-packed filters inside makes the unit messy to handle and adds non-recyclable dust to the electronics stream.",
      },
      { type: "h3", text: "Do you take tall tower purifiers and bladeless fan-purifiers?" },
      {
        type: "p",
        text: "Yes. Unplug the unit, coil the power lead, remove the coin-cell battery from any remote control and include the full height in your WhatsApp photo.",
      },
      { type: "h3", text: "What if the purifier has a built-in UV-C bulb?" },
      {
        type: "p",
        text: "Leave the UV lamp seated inside the intact housing rather than trying to break or pry it loose. Tell us in your message so the unit stays upright and protected until it reaches e-waste processing.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "gypsum-board-disposal-dubai",
    title: "Gypsum board disposal in Dubai: drywall and offcuts",
    description:
      "Gypsum board disposal in Dubai after a ceiling or partition refit: bag dusty offcuts, bundle metal studs, keep it out of household bins, and book pickup.",
    date: "2026-12-29",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Gypsum board disposal in Dubai is treated as construction and renovation waste, never household rubbish. Stack intact leftover sheets flat, bag crumbled drywall scraps and chalky dust in heavy woven sacks, and separate sharp galvanised metal stud channels before booking a renovation debris collection. Crews collect unfixed sheets and bagged offcuts once your contractor has finished stripping the wall or ceiling.",
      },
      {
        type: "p",
        text: "Send a photo of the stacked boards, rubble bags and metal channels on WhatsApp, with your floor number or villa garage access. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Keep gypsum dust contained in tower lifts",
        body: "Broken plasterboard sheds fine white chalk across corridors and marble lobbies. Bag crumbled pieces and offcuts before collection, and ask your contractor to sweep loose powder before opening the front door.",
      },
      { type: "h2", text: "Why gypsum offcuts can't go in household or green bins" },
      {
        type: "p",
        text: "Almost every apartment ceiling bulkhead, pelmet and decorative TV wall in Dubai is built from gypsum board. Under Dubai's Law No. 18 of 2024 and Dubai Municipality construction-waste guidelines, renovation and fit-out debris must be transported through authorised waste routes rather than dumped into residential bin rooms or kerbside skips.",
      },
      {
        type: "p",
        text: "Do not put drywall offcuts into green dry-recyclable containers either, even though the faces are lined with paper — gypsum core contaminates paper recycling. Our [renovation waste rules guide](/blog/renovation-waste-rules-dubai) explains who is responsible for fit-out debris during a home remodel.",
      },
      { type: "h2", text: "Whole sheets, broken drywall and wet boards" },
      {
        type: "p",
        text: "How your contractor leaves the gypsum changes how fast it loads and how cleanly it travels out of your property.",
      },
      {
        type: "ul",
        items: [
          "Whole or half unused drywall sheets: stack flat against a garage wall or spare-room corner. Unused moisture-resistant boards sometimes find a taker if you offer them to a local handyman or neighbour doing a small repair",
          "Broken offcuts and stripped ceiling panels: snap awkwardly when lifted alone and crumble at the edges. Break oversized jagged pieces down cleanly in the work area and load them into woven polypropylene rubble sacks",
          "Water-damaged or AC-leak gypsum boards: wet plasterboard turns far heavier than dry board and collapses out of flimsy bin liners. Double-bag soggy chunks and keep them off carpet or parquet floors",
          "Half-used bags of joint compound or gypsum powder: tie open paper sacks tightly inside a plastic bag so dry powder does not spill in transit",
        ],
      },
      {
        type: "p",
        text: "Our crews do not demolish standing gypsum ceilings, bulkheads or partition walls. Strip-out work belongs to your contractor — including isolating any recessed spotlights or ceiling-mounted air-conditioning grilles before panels come down. For commercial offices removing fixed walls alongside modular cubicles, see our [office partition disposal guide](/blog/office-partition-disposal-dubai).",
      },
      { type: "h2", text: "Separating metal stud tracks, corner beads and screws" },
      {
        type: "p",
        text: "Gypsum partitions sit on thin galvanised steel C-channels, U-tracks and perforated metal corner beads. Those edges are razor sharp once pulled off the wall.",
      },
      {
        type: "ol",
        items: [
          "Pull or unscrew protruding black drywall screws from broken panels before stacking or bagging them",
          "Keep metal stud tracks, ceiling furring channels and bent corner beads separate from rubble sacks — steel strips slice straight through woven bags",
          "Tie long metal channels into tight bundles with wire or heavy tape, and mention the longest length if the load has to use an apartment service lift",
          "Keep insulation wool batts (rockwool or fibreglass) sealed inside closed heavy bags so loose fibres do not drift through the flat",
        ],
      },
      { type: "h2", text: "Bagging gypsum dust for tower lifts and villa garages" },
      {
        type: "p",
        text: "In managed towers across Dubai Marina, Downtown Dubai, JLT and Business Bay, building security will turn away an unbagged load of loose drywall scraps. Fill heavy-duty rubble sacks only halfway so each bag stays liftable and the mouth ties shut cleanly; our guide on [how to bag rubble and tiles](/blog/how-to-bag-rubble-for-collection) shows how to pack mixed refit waste safely.",
      },
      {
        type: "p",
        text: "Book the service lift and confirm contractor or move-out access hours with reception before scheduling pickup. Our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) sets out what tower management normally asks for. In villas across Arabian Ranches, Dubai Hills Estate or Mirdif, keep bagged gypsum and stacked sheets inside your garage or boundary wall rather than on the pavement verge.",
      },
      { type: "h2", text: "Truck collection vs skip hire for a gypsum strip-out" },
      {
        type: "p",
        text: "For a small or mid-size refit — a stripped TV feature wall, lowered hallway ceiling or spare-room partition — a hand-loaded truck saves you arranging skip permits and works where a skip cannot park. Our [renovation debris removal service](/services/construction-debris-removal) takes gypsum board, bagged rubble, broken tiles, wood offcuts and old fittings from garages, flats and small offices, and sweeps up afterwards.",
      },
      {
        type: "p",
        text: "For heavy demolition or a full-villa gut strip producing several tonnes of loose drywall and blockwork, a skip from a licensed demolition waste contractor is the right fit, and we will tell you straight away — we do not supply skips. See our [skip hire vs junk removal guide](/blog/skip-hire-vs-junk-removal-dubai) or our [pricing page](/pricing) for how volume, weight and access set a quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew pull down an old gypsum ceiling or TV wall?" },
      {
        type: "p",
        text: "No. Demolition of fixed gypsum ceilings, bulkheads and stud walls is a job for a renovation or fit-out contractor. Once the panels are down, unfixed and clear of live wiring, we quote to collect the debris.",
      },
      { type: "h3", text: "Do gypsum offcuts have to be bagged before collection?" },
      {
        type: "p",
        text: "Intact flat sheets can be stacked neatly, while broken scraps and dusty chunks should be bagged in heavy rubble sacks — especially in apartment towers. If scraps are still loose, show them in your photos so we can quote for bagging on site.",
      },
      { type: "h3", text: "Will you take rockwool insulation and metal stud channels with the drywall?" },
      {
        type: "p",
        text: "Yes. Seal insulation batts inside closed heavy bags and tie metal channels into neat bundles away from the rubble sacks, and show everything in your WhatsApp photo.",
      },
      { type: "h3", text: "What if an older building has cement board or suspected asbestos?" },
      {
        type: "p",
        text: "Stop work and speak to an approved hazardous-waste specialist before disturbing suspected asbestos. It cannot be handled or collected as ordinary gypsum or renovation debris.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Municipality: Technical Guidelines on Construction and Demolition Waste Collection and Transportation (2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf" },
    ],
  },
  {
    slug: "coffee-table-disposal-dubai",
    title: "Coffee table disposal in Dubai: low tables and nests",
    description:
      "Coffee table disposal in Dubai for marble slabs, tempered glass tables, lift-top units and nests: empty storage, wrap glass, and book home pickup.",
    date: "2026-12-30",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Coffee table disposal in Dubai is usually a fast carry, except when a low living-room table hides a solid marble plinth or a wide sheet of tempered glass. Clear magazines and chargers out of lift-top drawers, flag heavy stone slabs or loose glass tops in your photo, and let the crew carry it out without scratching your floor tiles or lift walls.",
      },
      {
        type: "p",
        text: "Send a photo of the coffee table or nesting set on WhatsApp, with your floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Tape lift-top lids closed before moving",
        body: "Spring-loaded lift-top coffee tables swing open as soon as they tilt through a doorway. Empty the storage box inside and run two strips of low-tack tape over the lid before collection day.",
      },
      { type: "h2", text: "Glass, marble, travertine and lift-top coffee tables" },
      {
        type: "p",
        text: "Low living-room tables look compact in a photo, yet the material sets how many hands are needed and how it travels.",
      },
      {
        type: "ul",
        items: [
          "Marble, travertine and sintered stone tables: popular across Dubai Marina, Downtown Dubai and Dubai Hills Estate villas. A solid stone plinth or thick marble slab can weigh as much as a heavy appliance and needs two crew members even for a short carry",
          "Tempered glass coffee tables: many rest loose on rubber suction pads over a metal or wooden base. Lift the glass off separately if it is unfixed so it does not slide off while tilting around a hallway corner",
          "Lift-top and drawer coffee tables: steel scissor hinges add weight and trap fingers if the lid pops loose in transit. Clear drawers of remotes, coasters, documents and charging leads first",
          "Nesting side tables and console sets: lightweight and easy to stack together for one trip, though thin welded frames bend if dropped on a corner",
        ],
      },
      {
        type: "p",
        text: "This guide covers low living-room coffee tables, end tables and nesting sets only. Full dining sets have their own [dining table disposal guide](/blog/dining-table-disposal-dubai), media consoles sit in our [TV unit disposal guide](/blog/tv-unit-disposal-dubai), and upholstered living-room ottomans are covered in our [armchair and ottoman guide](/blog/armchair-disposal-dubai).",
      },
      { type: "h2", text: "Emptying storage tops and wrapping loose glass" },
      {
        type: "p",
        text: "Five minutes of preparation protects porcelain floor tiles and keeps cracked glass safe on the way to the truck.",
      },
      {
        type: "ol",
        items: [
          "Remove trays, candles, books and coasters from the top, and empty every lower shelf and hidden storage compartment",
          "Check whether a stone or glass tabletop is bolted, glued or simply resting loose on the frame — mention which it is in your WhatsApp message",
          "Wrap loose glass panels in cardboard or an old blanket, and tape a wide cross across any cracked or chipped pane. Our [mirror disposal guide](/blog/mirror-disposal-dubai) shows how to tape fragile glass safely",
          "Tape drawers and lift-top lids shut with low-tack tape so they stay closed in the lift",
          "Clear living-room rugs and floor lamps along the path to the front door",
        ],
      },
      {
        type: "p",
        text: "Do not drag a heavy travertine plinth or rough steel coffee-table base across polished tiles before we arrive — grit trapped under stone bases scratches marble and porcelain fast.",
      },
      { type: "h2", text: "Sell, donate or book a collection" },
      {
        type: "p",
        text: "Because most coffee tables fit inside an SUV boot or hatchback with the seats folded, clean pieces are far easier to rehome locally than a large sofa or wardrobe.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: clean oak, marble-effect or modern nesting tables without heat rings or chipped corners often sell quickly on building residents' groups in JLT, JVC, Business Bay and Arabian Ranches. See our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai)",
          "Donate: sturdy, unscratched wooden tables may be accepted by local charities, though charities frequently decline glass-only tables or swollen chipboard. Check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a van",
          "Book a collection: the direct route for chipped marble corners, wobbly metal welds, scratched tempered glass, peeling veneer or a replacement arriving tomorrow",
        ],
      },
      {
        type: "p",
        text: "If you are only clearing one small side table, pairing it with a worn rug, spare lamp or storeroom boxes usually gives better value for a single visit.",
      },
      { type: "h2", text: "Lifts, marble weight and single-item pickups" },
      {
        type: "p",
        text: "Even a low coffee table counts as bulky furniture in most managed Dubai towers, particularly a wide 120 cm square glass or marble unit that needs the service lift. Check with reception a day ahead for any lift booking or move-out pass; our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) sets out what security usually asks for.",
      },
      {
        type: "p",
        text: "Our [furniture removal service](/services/furniture-removal) handles standard flat-pack disassembly where fixings allow, carries heavy stone and glass coffee tables from any floor, sweeps up afterwards and sets aside clean, usable pieces for reuse where possible. Solid glued wooden tables and stone slabs travel whole and are not sawn in half inside your apartment. Check our [pricing page](/pricing) to see how volume, weight and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take a coffee table with a cracked glass top?" },
      {
        type: "p",
        text: "Yes. Run wide packing tape across both sides of the cracked pane before anyone lifts it, and mention the crack in your WhatsApp message so the crew brings blankets and handles it safely.",
      },
      { type: "h3", text: "Can you carry a heavy solid marble coffee table down villa stairs?" },
      {
        type: "p",
        text: "Yes, once we see the size and stair turns in your photos so we send the right number of crew members. Tell us whether the marble top separates from the base or is one solid piece.",
      },
      { type: "h3", text: "Do I need to take the legs off an IKEA coffee table first?" },
      {
        type: "p",
        text: "No. Most low coffee tables leave whole, and standard leg removal or flat-pack disassembly is included when a doorway or lift is tight.",
      },
      { type: "h3", text: "Can nesting tables and end tables go in the same quote?" },
      {
        type: "p",
        text: "Yes. Group the coffee table and any matching side tables together in one photo on WhatsApp so everything is covered in one fixed price.",
      },
    ],
  },
  {
    slug: "patio-heater-disposal-dubai",
    title: "Patio heater disposal in Dubai: mushroom and infrared",
    description:
      "Patio heater disposal in Dubai for gas mushroom towers, pyramid heaters and electric terrace units: return the cylinder, drain weighted bases, and book pickup.",
    date: "2026-12-30",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Patio heater disposal in Dubai starts by removing the gas cylinder from a mushroom or pyramid tower and unplugging or isolating any electric infrared bar. Crews collect the metal heater body, reflector hood and stand once it is cool, dry and free of gas bottles or live wiring. LPG cylinders never go on a junk truck and must return to your gas supplier.",
      },
      {
        type: "p",
        text: "Send a photo of the patio heater on WhatsApp, showing whether it is gas or electric, freestanding or already unmounted, plus your garden or terrace access. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Gas bottles stay off the truck",
        body: "Shut off the cylinder valve, unscrew the regulator and lift the LPG bottle out before collection day. Even an empty gas cylinder is a pressurised vessel and goes back to your gas supplier, never in a junk load.",
      },
      { type: "h2", text: "Gas mushroom towers, pyramid heaters and infrared bars" },
      {
        type: "p",
        text: "Winter evenings bring patio heaters out across villa gardens in Arabian Ranches, Emirates Living, Jumeirah and Mirdif, as well as rooftop terraces and café courtyards. Salt air and summer heat rust burners and seize ignition switches quickly, leaving three main types to clear.",
      },
      {
        type: "ul",
        items: [
          "Gas mushroom patio heaters: tall stainless-steel or powder-coated towers with a wide circular reflector dome and a hollow base cabinet that hides a domestic gas bottle",
          "Glass-tube pyramid heaters: four-sided flame towers housing a tall central quartz glass tube inside a wire guard",
          "Electric infrared terrace heaters: freestanding tripod bars that unplug cleanly, or wall-mounted and pergola-mounted halogen heaters wired into an outdoor circuit",
        ],
      },
      {
        type: "p",
        text: "If an old outdoor grill is leaving from the same garden tidy-up, our [barbecue disposal guide](/blog/barbecue-disposal-dubai) covers grease trays and grill frames, while sun-damaged garden seating sits in our [outdoor furniture disposal guide](/blog/outdoor-furniture-disposal-dubai).",
      },
      { type: "h2", text: "Disconnect the gas cylinder and return it to your supplier" },
      {
        type: "p",
        text: "Dubai Municipality's Waste Segregation Guide keeps pressurised gas cylinders out of household and municipal waste streams, and our crews do not transport LPG bottles.",
      },
      {
        type: "ol",
        items: [
          "Turn the cylinder valve fully clockwise to off, let the burner cool completely and unclip or unscrew the gas regulator",
          "Lift the gas bottle out of the base cabinet and call your regular LPG supplier to collect it or exchange it for your deposit",
          "Leave the rubber hose and regulator attached to the heater stem if you are not reusing them, tucked inside the empty base housing",
          "If a commercial terrace heater is piped into a fixed mains gas line rather than a bottle, have a qualified gas technician isolate and cap the line first",
        ],
      },
      {
        type: "p",
        text: "For more on why pressurised canisters, aerosols and chemicals stay out of general collections, see our [hazardous household waste guide](/blog/hazardous-household-waste-dubai).",
      },
      { type: "h2", text: "Draining weighted bases and handling quartz glass tubes" },
      {
        type: "p",
        text: "Tall patio heaters blow over easily in winter gusts, so manufacturers build heavy ballast into the base. Checking the base and the glass before collection saves awkward spills.",
      },
      {
        type: "ul",
        items: [
          "Water-filled or sand-filled plastic ballast tanks: unscrew the drain plug underneath or at the side of the base and empty standing water onto the garden before collection day. Dry sand ballast should also be emptied or mentioned in your photo because it adds heavy dead weight",
          "Pyramid quartz glass tubes: these cylinders are brittle and shatter if a rusted frame twists. If the tube is intact and easily removable, wrap it in cardboard beside the frame; if it is already cracked, tape the outside and mark it clearly so nobody cuts a hand",
          "Top reflector domes: wide aluminium hoods catch narrow villa side gates and lift doors. Mention tight passages in your message — standard wing-nuts on the dome can usually be loosened if needed",
        ],
      },
      { type: "h2", text: "Wall-mounted electric heaters and restaurant terraces" },
      {
        type: "p",
        text: "Freestanding electric patio heaters with a standard plug simply unplug, have their cord coiled and head out as electrical waste — see our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai) for how electrical items are kept separate for recycling.",
      },
      {
        type: "p",
        text: "Electric infrared heaters bolted high onto villa walls or pergola beams are different. Have an electrician switch off the outdoor breaker, disconnect hard-wired feeds and bring the heater down to floor level before collection, just as with fixed outdoor fixtures in our [light fixture disposal guide](/blog/light-fixture-disposal-dubai) and [pergola disposal guide](/blog/pergola-disposal-dubai). If you are clearing multiple commercial terrace heaters from a café or hotel courtyard, our [restaurant equipment disposal guide](/blog/restaurant-equipment-disposal-dubai) covers commercial F&B clear-outs.",
      },
      { type: "h2", text: "Garden access and booking a collection" },
      {
        type: "p",
        text: "In villa communities where management notices ask residents to keep side courts clear, wheel empty heaters near the garage or side gate — never outside your boundary wall on the street verge. Clean, working patio heaters sell easily in Dubai between November and February on community groups; rusted burners, buckled reflectors and dead pilot valves go straight for collection.",
      },
      {
        type: "p",
        text: "Our [mixed junk collection](/services/junk-removal) removes disconnected gas patio heater frames, electric terrace heaters and garden clutter from villas, rooftops and commercial patios across Dubai, sweeps up afterwards and directs recoverable metal and electrical units towards recycling where possible. Check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will you take the empty gas cylinder inside my patio heater?" },
      {
        type: "p",
        text: "No. Even an empty LPG bottle remains pressurised and cannot travel in a junk truck. Disconnect the regulator and return the cylinder to your gas supplier before we arrive.",
      },
      { type: "h3", text: "Do I need to dismantle a tall mushroom patio heater before pickup?" },
      {
        type: "p",
        text: "Not usually, as long as the cylinder is out and any water ballast is drained. If the heater has to come through a narrow apartment lift or low doorway, mention the height in your WhatsApp message so we plan whether the top reflector dome needs unbolting.",
      },
      { type: "h3", text: "Will your crew unscrew a wall-mounted electric heater from my pergola?" },
      {
        type: "p",
        text: "No. Have an electrician disconnect hard-wired outdoor heaters and lower them from walls or pergola beams beforehand. Once unfixed and on the ground, we collect them.",
      },
      { type: "h3", text: "Can you collect a pyramid heater with a shattered glass tube?" },
      {
        type: "p",
        text: "Yes. Sweep loose glass shards into a taped cardboard box labelled as broken glass, keep the wire guard closed around the frame and mention the broken tube in your photo message.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "speaker-disposal-dubai",
    title: "Speaker disposal in Dubai: soundbars and home audio",
    description:
      "Speaker disposal in Dubai for soundbars, subwoofers, floor-standing hi-fi and Bluetooth speakers: unfix wall mounts, check lithium batteries, and recycle.",
    date: "2026-12-31",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "e-waste-removal",
    blocks: [
      {
        type: "p",
        text: "Speaker disposal in Dubai belongs in the e-waste stream, not the building bin room. Unplug soundbars, subwoofers and floor-standing hi-fi towers, unfix any wall-mounted brackets first, and flag portable Bluetooth speakers with swollen lithium batteries so every piece goes through safe electronics recycling rather than general rubbish.",
      },
      {
        type: "p",
        text: "Send a photo of the speakers, amplifier and any other unwanted electronics or furniture on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Check portable Bluetooth speakers for battery swelling",
        body: "Small rechargeable speakers stored in warm cupboards or balconies often develop swollen lithium batteries. Do not toss them in a mixed bag — tell us beforehand, as damaged lithium packs cannot travel in our truck.",
      },
      { type: "h2", text: "Floor-standing towers, soundbars and Bluetooth speakers" },
      {
        type: "p",
        text: "Even when a speaker sits inside a wooden cabinet, the inside holds heavy ferrite magnets, copper voice coils, amplifiers and circuit boards. Dubai Municipality's Waste Segregation Guide keeps electrical and electronic equipment out of general and green dry-recyclable bins.",
      },
      {
        type: "ul",
        items: [
          "Floor-standing towers and powered subwoofers: dense and far heavier than they look, especially active subwoofers with built-in metal amplifier plates",
          "Soundbars and wireless surround kits: slim, easy to carry once detached from wall mounts, often paired with a separate wireless bass box and remote control",
          "AV receivers, amplifiers and turntables: pack these alongside the speakers with their power leads coiled so loose plugs do not scratch cabinet veneers or floor tiles",
          "Smart Wi-Fi and Bluetooth speakers: unlink voice-assistant speakers from your phone app and factory reset them before selling or giving them away. We collect hardware and do not provide data-destruction certificates",
        ],
      },
      {
        type: "p",
        text: "If the media console underneath the soundbar is leaving on the same day, our [TV unit disposal guide](/blog/tv-unit-disposal-dubai) covers clearing cables and unfixing wall-mounted units.",
      },
      { type: "h2", text: "Unmounting wall brackets, receivers and speaker wire" },
      {
        type: "p",
        text: "Many Dubai living rooms have soundbars bolted under a wall-mounted television or rear satellite speakers fixed into gypsum corners.",
      },
      {
        type: "ol",
        items: [
          "Switch off the AV receiver and subwoofer at the wall socket before pulling out HDMI, optical or bare-wire speaker leads",
          "Unclip wall-mounted soundbars and unscrew small satellite brackets yourself, or ask a handyman, so painted gypsum walls stay tidy — our crews collect audio gear once it is down on the floor",
          "Take AA or coin-cell batteries out of soundbar and amplifier remote controls before disposal",
          "Coil speaker wire, power cords and optical cables into a small box or bag beside the cabinets",
          "Check built-in ceiling speakers in a rented flat or villa: recessed ceiling speakers wired into gypsum belong to the property unless your landlord agrees otherwise, and need an electrician to disconnect and remove",
        ],
      },
      {
        type: "p",
        text: "Do not strip speaker drivers out of glued MDF cabinets with a crowbar. Splitting particleboard indoors leaves fine dust and sharp staples across tiles without making collection any easier.",
      },
      { type: "h2", text: "Portable Bluetooth speakers and swollen lithium batteries" },
      {
        type: "p",
        text: "Rechargeable party speakers, waterproof beach speakers and smart portable units seal lithium-ion cells inside the casing. Leave intact batteries inside a sealed unit rather than prying the shell open.",
      },
      {
        type: "p",
        text: "If a speaker casing has split open, bulges or smells chemical, keep it upright in a cool dry spot away from flammable items and never put it in a household rubbish chute. Our [battery disposal guide](/blog/where-to-dispose-batteries-in-dubai) explains how Dubai handles intact and damaged lithium cells.",
      },
      { type: "h2", text: "Sell, drop off or book e-waste collection" },
      {
        type: "p",
        text: "Working hi-fi speakers, branded soundbars and clean subwoofers hold secondhand demand well on Dubai community groups in Dubai Marina, JLT, JVC and Business Bay, especially when you still have the remote and power brick. Blown cones, buzzing amplifiers and sun-perished foam surrounds belong in e-waste recycling.",
      },
      {
        type: "ul",
        items: [
          "Drop off small speakers yourself: if you only have one dead Bluetooth speaker or compact soundbar and a car, an electronics take-back counter or municipal station is usually the quickest free option. Check our guides on [where to drop off used appliances in Dubai](/blog/where-to-drop-off-used-appliances-dubai) and [Dubai recycling centres](/blog/dubai-recycling-centres-guide)",
          "Book e-waste collection for heavy or full sets: makes sense for heavy floor-standing towers, multi-piece home-theatre systems, commercial venue PA speakers or when old audio kit is leaving alongside a TV, desk or move-out clutter",
        ],
      },
      {
        type: "p",
        text: "Never leave old wooden speaker boxes beside a building bin enclosure — Dubai treats bulky goods left next to public bins as a violation; see our [dumping fines guide](/blog/dumping-furniture-next-to-bin-dubai-rules). Our [e-waste collection service](/services/e-waste-removal) picks up home and office speakers from any floor, keeps electronics separate from general junk and directs them towards recycling where possible. For old TVs, cables and laptops leaving together, read our [e-waste guide for Dubai](/blog/e-waste-disposal-dubai), or check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can wooden hi-fi speaker boxes go in wood or green recycling bins?" },
      {
        type: "p",
        text: "No. Speaker cabinets combine glued MDF, magnets, copper coils, acoustic foam and internal wiring, so they count as electrical waste rather than clean timber or dry recyclables.",
      },
      { type: "h3", text: "Will your crew take a wall-mounted soundbar off the wall?" },
      {
        type: "p",
        text: "No. Unclip the soundbar and unscrew wall brackets beforehand, or ask a handyman, so plaster and hidden cables stay protected. Once it is unplugged and on the floor, we collect it.",
      },
      { type: "h3", text: "Do you take a full 5.1 home-theatre set with the AV receiver and subwoofer?" },
      {
        type: "p",
        text: "Yes. Unplug the system, coil the leads and photograph all the cabinets together on WhatsApp so we include the whole set in one fixed quote.",
      },
      { type: "h3", text: "Can you collect a dead Bluetooth speaker with a built-in battery?" },
      {
        type: "p",
        text: "Yes, provided the casing is intact and not bulging, cracked or leaking. If the battery is swollen or damaged, tell us before booking because damaged lithium batteries cannot go in our truck.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
      { label: "Dubai Legislation Portal: Executive Council Resolution No. 14 of 2015", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2015/Executive%20Council%20Resolution%20No.%20(14)%20of%202015.html" },
    ],
  },
  {
    slug: "laminate-flooring-disposal-dubai",
    title: "Laminate flooring disposal in Dubai: planks and underlay",
    description:
      "Laminate flooring disposal in Dubai for lifted planks, engineered wood, parquet and foam underlay: bundle boards, pull staples, and book debris pickup.",
    date: "2026-12-31",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "construction-debris-removal",
    blocks: [
      {
        type: "p",
        text: "Laminate flooring disposal in Dubai is renovation waste, collected once the old planks, engineered wood boards and foam underlay have been lifted off the subfloor. Stack lifted planks into tied flat bundles, roll up the underlay and pull or flatten any exposed staples or nails from skirting strips before booking a renovation debris pickup. Our crews collect lifted flooring and offcuts; we do not rip up glued or nailed floors.",
      },
      {
        type: "p",
        text: "Send a photo of the stacked planks, rolled underlay and any skirting offcuts on WhatsApp, with your floor number or villa garage access. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Keep bundles light enough for one carry",
        body: "Laminate and engineered wood boards are dense fibreboard. Stacking 30 planks into one oversized bundle makes it too heavy to lift cleanly through tower lifts — tie manageable bundles of 10 to 15 planks instead.",
      },
      { type: "h2", text: "Click-lock laminate, engineered wood and glued parquet" },
      {
        type: "p",
        text: "Flooring refits in Dubai apartments and villas produce three distinct piles, and knowing which type came up helps us price the weight accurately from your photos.",
      },
      {
        type: "ul",
        items: [
          "Click-lock laminate planks: floating HDF boards that unclip cleanly in strips, usually leaving a separate layer of thin polyethylene foam or foil-backed underlay underneath",
          "Engineered wood and solid parquet boards: heavier than laminate, often backed with dried adhesive ridges or splintered tongue-and-groove edges after lifting",
          "Skirting boards, scotia beading and door threshold strips: long MDF or aluminium trim pieces that frequently come off with headless brads or nails still sticking out",
        ],
      },
      {
        type: "p",
        text: "This guide covers hard plank flooring — laminate, engineered wood and parquet — once lifted. Fitted carpet rolls, area rugs and sheet vinyl flooring sit in our [carpet and flooring disposal guide](/blog/carpet-rug-disposal-dubai).",
      },
      { type: "h2", text: "Why old laminate can't go in household or wood-recycling bins" },
      {
        type: "p",
        text: "Under Dubai's Law No. 18 of 2024 and Dubai Municipality construction-waste guidelines, lifted flooring counts as renovation and fit-out debris rather than household rubbish. Leaving stacks of old planks in a tower bin room or beside a villa kerbside bin breaches building and municipal waste rules; our [renovation waste rules guide](/blog/renovation-waste-rules-dubai) explains who is responsible for fit-out debris.",
      },
      {
        type: "p",
        text: "Laminate planks also cannot go into green dry-recyclable bins because high-density fibreboard is bonded with synthetic resins and coated with a melamine wear layer. Clean, unopened leftover boxes from a new installation sometimes sell quickly on community groups if you list the colour code and square-metre coverage; lifted, water-swollen or chipped planks go straight for debris collection.",
      },
      { type: "h2", text: "Bundling planks, rolling underlay and pulling nails" },
      {
        type: "p",
        text: "Loose laminate boards slide apart as soon as anyone picks them up, and loose underlay balloons in a corridor. Asking your flooring fitter to stack the waste neatly as they lift it saves time on collection day.",
      },
      {
        type: "ol",
        items: [
          "Separate intact planks from splintered offcuts, stacking full-length boards flat in bundles of 10 to 15 tied tightly at both ends with twine or packing tape",
          "Roll foam, cork or rubber underlay tightly and tape each roll shut so it carries like a rug",
          "Pull or hammer flat any nails, staples or metal tack strips sticking out of lifted skirting boards and wooden thresholds",
          "Bag small triangular saw offcuts, dried floor-adhesive chunks and sawdust inside heavy woven rubble sacks so fine grit does not scatter across lifts. Our guide on [how to bag rubble and tiles](/blog/how-to-bag-rubble-for-collection) shows how to fill sacks safely",
          "Double-bag water-damaged or mouldy planks lifted after a pipe or AC leak so damp fibreboard does not stain carpets or lift tiles",
        ],
      },
      { type: "h2", text: "Tower lifts, villa garages and landlord permissions" },
      {
        type: "p",
        text: "If you rent in Dubai, get written landlord approval before lifting existing laminate or parquet flooring, or returning an apartment to bare tiles at handover — unauthorised flooring changes are a common deposit deduction. See our [Dubai move-out security deposit guide](/blog/security-deposit-dubai-move-out-items) before starting work.",
      },
      {
        type: "ul",
        items: [
          "Towers: book the service lift and check contractor or debris-removal access hours with reception. Standard 1.2-metre laminate bundles fit easily in a goods lift, while long 2.4-metre skirting strips travel upright — mention the longest length in your message. See our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower)",
          "Villas: stack bundled planks and rolled underlay inside the garage or driveway away from the street verge",
        ],
      },
      { type: "h2", text: "Collecting old flooring with the rest of your refit" },
      {
        type: "p",
        text: "Flooring upgrades often run alongside ceiling or wall repairs. Our [renovation debris removal service](/services/construction-debris-removal) collects lifted laminate planks, engineered wood, underlay, skirting offcuts, bagged tiles and old fittings from small and mid-size residential or office refits, and sweeps up afterwards. If drywall scraps are waiting from the same job, see our [gypsum board disposal guide](/blog/gypsum-board-disposal-dubai).",
      },
      {
        type: "p",
        text: "For a full commercial floor or large villa strip-out producing several tonnes of glued parquet and screed rubble, a skip from an authorised demolition waste contractor is the right option, and we will tell you straight away — we do not supply skips. See our [skip hire vs junk removal guide](/blog/skip-hire-vs-junk-removal-dubai) or check our [pricing page](/pricing) to see how volume, weight and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew lift old laminate or glued parquet off my floor?" },
      {
        type: "p",
        text: "No. Pulling up flooring, scraping floor adhesive and removing skirting belong to your flooring installer or renovation contractor. We collect the planks, underlay and offcuts once they are lifted and stacked.",
      },
      { type: "h3", text: "Do I have to separate foam underlay from the wooden planks?" },
      {
        type: "p",
        text: "Yes, rolling foam or cork underlay separately from the tied plank bundles keeps the load tidy, prevents planks from slipping and makes loading through tower lifts much faster.",
      },
      { type: "h3", text: "Can you take metal door threshold strips and MDF skirting boards too?" },
      {
        type: "p",
        text: "Yes. Pull or flatten any sticking-out nails, tie long strips into a neat bundle and show the length in your WhatsApp photo.",
      },
      { type: "h3", text: "What if I only have two or three leftover boxes of unused laminate?" },
      {
        type: "p",
        text: "Try offering unopened boxes to neighbours in your building or on local classifieds first, since spare planks are useful for repairs. If nobody takes them, we can collect them on their own or alongside other storeroom clutter.",
      },
    ],
    sources: [
      { label: "Dubai Legislation Portal: Law No. 18 of 2024 Regulating Waste Management", url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html" },
      { label: "Dubai Municipality: Technical Guidelines on Construction and Demolition Waste Collection and Transportation (2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf" },
    ],
  },
  {
    slug: "shoe-cabinet-disposal-dubai",
    title: "Shoe cabinet disposal in Dubai: hallway racks and units",
    description:
      "Shoe cabinet disposal in Dubai for slim tilt-front units, wooden cupboards and hallway racks: unscrew wall anchors, clear shoes, tape doors, and book pickup.",
    date: "2027-01-01",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "furniture-removal",
    blocks: [
      {
        type: "p",
        text: "Shoe cabinet disposal in Dubai starts with emptying every compartment and unscrewing the wall-anchoring brackets that hold slim tilt-front units upright. Freestanding wooden shoe cupboards, open bamboo racks and unfixed entryway cabinets are carried out whole or dismantled on site if flat-pack. Built-in hallway joinery fixed into gypsum walls belongs to the property fit-out and needs a carpenter first.",
      },
      {
        type: "p",
        text: "Send a photo of the shoe cabinet or rack on WhatsApp, with your floor number and whether your building has a service lift. We reply with a fixed price before anything moves, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Unscrew wall anchors before moving slim cabinets",
        body: "Most two-leg and three-tier tilt-drawer shoe cabinets in Dubai flats are bolted directly into entryway walls so they cannot tip forward. Release those screws yourself, or ask a handyman, before collection day so painted gypsum stays intact.",
      },
      { type: "h2", text: "Tilt-front shoe cabinets, tall cupboards and open racks" },
      {
        type: "p",
        text: "Apartment foyers across Dubai Marina, JLT, JVC and Downtown Dubai rely on narrow shoe storage that looks light until you try lifting it.",
      },
      {
        type: "ul",
        items: [
          "Slim tilt-front shoe cabinets: narrow particleboard units with plastic pivot hinges and only two front legs. They are unstable once unbolted from the wall and their drop-front doors swing open unless taped shut",
          "Tall hinged shoe cupboards and mirrored entryway units: heavier carcases that need loose shelves removed and mirrored doors wrapped safely. If the cabinet has a large full-length mirror front, see our [mirror disposal guide](/blog/mirror-disposal-dubai)",
          "Slatted wooden, metal or plastic shoe racks: light and easy to stack alongside other hallway clutter, though rusted villa outdoor racks often snap at thin welds",
          "Bench-style shoe seats: sturdy boxes with padded tops that usually carry straight into the lift once cleared",
        ],
      },
      {
        type: "p",
        text: "If you are also clearing bedroom storage on the same visit, we have separate guides for [chest of drawers disposal](/blog/chest-of-drawers-disposal-dubai) and [wardrobe disposal](/blog/wardrobe-disposal-dubai).",
      },
      { type: "h2", text: "Unscrewing wall brackets and protecting entryway plaster" },
      {
        type: "p",
        text: "In rented Dubai apartments, landlords inspect entryway walls closely because hallways are the first thing visible at handover.",
      },
      {
        type: "ol",
        items: [
          "Tilt the top drawer open to reach the internal mounting screws or rear L-brackets anchored into the wall",
          "Support the cabinet while backing out the screws so it does not drop onto skirting boards or tear gypsum anchors",
          "Remove plastic wall plugs only if you plan to fill and touch up the paint — leaving flushed plugs ready for a painter avoids larger plaster chips",
          "Check the bottom plinth for water swelling from floor mopping; soft chipboard corners crumble if lifted by the base, so flag damp damage in your WhatsApp photo",
        ],
      },
      { type: "h2", text: "Sorting old shoes, polish tins and loose parts first" },
      {
        type: "p",
        text: "Entryway cabinets accumulate far more than footwear. Clear every pocket and top drawer before collection so nothing you need — or anything hazardous — stays inside.",
      },
      {
        type: "ul",
        items: [
          "Clean, wearable shoes: pair them with laces tied together and drop them at a charity textile container or Smart Sustainability Oasis. Dubai Municipality's Waste Segregation Guide directs wearable clothing and textiles to Oasis stations or approved organisations",
          "Worn-out, split or mouldy footwear: bag separately for general household waste or include in a mixed junk collection rather than jamming them into charity boxes",
          "Aerosol shoe sprays, waterproofers and liquid polish tins: keep pressurised spray cans and flammable polishes out of furniture collections — see our [hazardous household waste guide](/blog/hazardous-household-waste-dubai)",
          "Spare house keys, access cards, sunglasses and envelopes tucked into top entryway drawers: check every corner before taping the doors shut",
        ],
      },
      {
        type: "p",
        text: "Tape tilt-front drawers and hinged doors closed with low-tack tape so plastic pivots do not snap in transit. For what municipal drop-off kiosks accept across the city, see our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide).",
      },
      { type: "h2", text: "Sell, donate or book a collection" },
      {
        type: "p",
        text: "Clean white or oak tilt-front shoe cabinets are among the quickest hallway pieces to move on because almost every Dubai flat lacks built-in entryway storage.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: intact slim cabinets with unbroken plastic dividers sell well on building residents' groups in Business Bay, JVC, Dubai Marina and Al Barsha. See our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai)",
          "Donate: clean, odour-free wooden cupboards with solid shelves may be accepted by local charities; check our [furniture donation guide](/blog/donate-furniture-dubai) before waiting on a pickup",
          "Book a collection: the cleanest route for swollen mop-damaged bases, cracked plastic drawer hinges, peeling veneer or a tight move-out schedule",
        ],
      },
      { type: "h2", text: "Hallway lifts, move-outs and booking pickup" },
      {
        type: "p",
        text: "Even a slim entryway cabinet counts as bulky furniture in managed Dubai towers. Check with reception whether security asks for a service lift booking or move-out pass — our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) sets out what buildings ask for. If you are only clearing one narrow rack, pairing it with old suitcases, storeroom boxes or another spare piece usually gives better value for one visit.",
      },
      {
        type: "p",
        text: "Our [furniture removal service](/services/furniture-removal) dismantles standard flat-pack cabinets where fixings allow, carries from any floor, protects door frames, sweeps up afterwards and sets aside clean, usable pieces for reuse where possible. Check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew unscrew a slim shoe cabinet from the wall?" },
      {
        type: "p",
        text: "Unfasten wall screws and anti-tip brackets yourself, or ask a handyman, before we arrive. Pulling anchors from painted gypsum walls can leave holes that need patching before handover.",
      },
      { type: "h3", text: "Can I leave unwanted shoes inside the cabinet for collection?" },
      {
        type: "p",
        text: "Empty the cabinet first and bag any unwanted worn shoes separately. Loaded tilt-front drawers are heavy and pop open easily while being carried through corridors.",
      },
      { type: "h3", text: "Do you take tall shoe cabinets with mirrored doors?" },
      {
        type: "p",
        text: "Yes. Show the mirrored front in your WhatsApp photo and tell us if the glass has any cracks so the crew wraps it properly before carrying it to the lift.",
      },
      { type: "h3", text: "What if the bottom of the wooden shoe cabinet has swollen from water?" },
      {
        type: "p",
        text: "We collect water-damaged and swollen chipboard units all the time. Mention it in your message so the crew lifts it cleanly without dropping loose particleboard dust along the hallway.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "water-filter-disposal-dubai",
    title: "Water filter disposal in Dubai: RO tanks and cartridges",
    description:
      "Water filter disposal in Dubai for under-sink RO purifiers, storage tanks and villa filter canisters: shut off valves, drain housings, and book pickup.",
    date: "2027-01-01",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "appliance-removal",
    blocks: [
      {
        type: "p",
        text: "Water filter disposal in Dubai starts once a plumber or filter technician has shut off the cold-water valve, disconnected the under-sink reverse-osmosis (RO) manifold or whole-house canister and drained the pressurised storage tank. We collect disconnected water filter systems, empty steel tanks and housings once they are off the pipes and dry. We do not disconnect plumbing lines, cap drain saddles or isolate hard-wired UV steriliser feeds.",
      },
      {
        type: "p",
        text: "Send a photo of the disconnected filter unit, tank and any other kitchen appliances leaving with it on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Off the pipes and depressurised first",
        body: "An under-sink RO tank holds pressurised water even after the kitchen tap is closed. Have your plumber or filter technician shut the supply valve, empty the tank and cap the sink drain saddle before collection day.",
      },
      { type: "h2", text: "Under-sink RO units, whole-house canisters and countertop filters" },
      {
        type: "p",
        text: "Home drinking-water systems across Dubai range from compact countertop jugs to multi-stage villa filtration rigs, and each leaves differently.",
      },
      {
        type: "ul",
        items: [
          "Under-sink five-stage RO purifiers: combine a multi-canister plastic manifold, a 10-litre to 12-litre pressurised metal storage tank, thin push-fit tubing, an auxiliary drinking tap and often a small electric booster pump",
          "Whole-house villa filtration systems: tall blue or fibreglass sediment and carbon housings mounted near the villa pump room or rooftop tank in Arabian Ranches, Emirates Living, Mirdif and Jumeirah. These are heavy when filled with wet filter media and must be isolated by a plumber first",
          "Countertop electric water purifiers: plug-in units with internal heaters or chillers that simply unplug and drain, treated like small kitchen e-waste",
        ],
      },
      {
        type: "p",
        text: "This guide covers filtration hardware and cartridges only. Freestanding bottled or plumbed dispensers sit in our [water cooler disposal guide](/blog/water-cooler-disposal-dubai), hot-water geysers are in our [water heater disposal guide](/blog/water-heater-disposal-dubai), and full kitchen refits are covered in our [kitchen removal guide](/blog/old-kitchen-removal-dubai).",
      },
      { type: "h2", text: "Check whether the system is rented before removing it" },
      {
        type: "p",
        text: "Before unscrewing an under-sink purifier ahead of a move-out, check who owns the hardware.",
      },
      {
        type: "ul",
        items: [
          "Subscription or rental water filters: many Dubai residents lease RO systems on an annual maintenance contract. Check your agreement — the filter provider normally uninstalls and takes back rented hardware themselves",
          "Landlord-installed filters: in a rented flat or villa, confirm whether the drinking-water tap was listed on your move-in inventory. Removing a landlord's fitting or leaving an uncapped hole in a granite sink deck can trigger deductions; see our [Dubai move-out security deposit guide](/blog/security-deposit-dubai-move-out-items)",
        ],
      },
      { type: "h2", text: "Shutting off valves, capping drains and draining the tank" },
      {
        type: "p",
        text: "Filter housings trap litres of stale water even after the pipes are unclipped, so drain every canister over the sink before packing the parts.",
      },
      {
        type: "ol",
        items: [
          "Have a plumber or filter technician close the cold-water angle valve, switch off any under-sink booster pump or UV power adaptor, and open the drinking tap until water stops flowing",
          "Disconnect the feed tee, unclip the waste-water drain clamp and seal or replace the under-sink trap section so wastewater does not leak under the cupboard",
          "Unscrew the filter canisters over a bucket using the housing spanner, tip out standing water and let the plastic sumps dry on cardboard",
          "Check the RO storage tank weight: if the internal rubber bladder has failed, the steel tank stays waterlogged and heavy — mention a waterlogged tank in your photo message",
          "Coil the loose push-fit tubing and drop the unbolted chrome drinking tap, fittings and dry housings into one sturdy cardboard box",
        ],
      },
      { type: "h2", text: "What happens to spent filter cartridges and UV lamps" },
      {
        type: "p",
        text: "Water filter components mix plastics, activated carbon, composite RO membranes, steel tanks and sometimes electronic pumps or UV bulbs.",
      },
      {
        type: "ul",
        items: [
          "Used polypropylene sediment, carbon block and RO membrane cartridges: these are not accepted in Dubai's green dry-recyclable bins. Drain them well, seal them in a black general-waste bag and dispose of them with household rubbish unless your filter brand runs its own cartridge take-back",
          "Electric booster pumps, control boards and power adaptors: keep unplugged electrical components separate as e-waste. Dubai Municipality's Waste Segregation Guide directs electrical waste and lamps away from general bins towards a Smart Sustainability Oasis or an approved e-waste processor",
          "UV steriliser glass sleeves and mercury UV bulbs: leave the bulb intact inside its housing or wrap it carefully in cardboard rather than breaking it — treat UV lamps as e-waste alongside other bulbs. See our [Dubai recycling centres guide](/blog/dubai-recycling-centres-guide) and [e-waste guide for Dubai](/blog/e-waste-disposal-dubai)",
        ],
      },
      { type: "h2", text: "Booking a collection for old water filter hardware" },
      {
        type: "p",
        text: "One dry countertop jug filter or a pair of spent plastic cartridges does not need a truck. Collection makes sense when you are clearing a bulky under-sink RO tank and pump, heavy fibreglass whole-house villa canisters or an old purifier alongside kitchen appliances and move-out clutter.",
      },
      {
        type: "p",
        text: "Our [appliance removal service](/services/appliance-removal) collects disconnected water filter tanks, manifolds and kitchen appliances from apartments and villas across Dubai, protects floors on the way out and directs metal and electrical parts towards recycling where possible. Check our [pricing page](/pricing) to see how volume, weight and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew disconnect an under-sink RO filter from the water pipe?" },
      {
        type: "p",
        text: "No. Have a plumber or water-filter technician shut off the supply valve, remove the feed tee, cap the sink drain clamp and unplug the booster pump first. We collect the system once it is loose and drained.",
      },
      { type: "h3", text: "Can old water filter cartridges go in the green recycling bin?" },
      {
        type: "p",
        text: "No. Spent sediment, carbon and RO membrane cartridges contain trapped minerals and mixed materials, so they belong drained and sealed in a black general-waste bag rather than dry recycling.",
      },
      { type: "h3", text: "Do you take heavy whole-house villa filter canisters filled with media?" },
      {
        type: "p",
        text: "Yes, once disconnected from the villa water line and drained of standing water. Photograph the full height and tell us if the canister is filled with heavy sand or carbon media so we send the right crew.",
      },
      { type: "h3", text: "What if the metal RO storage tank is still heavy and will not empty?" },
      {
        type: "p",
        text: "A failed internal air bladder often leaves a storage tank full of water even after disconnection. Keep the small shut-off valve on top of the tank closed so it does not leak, and mention the waterlogged tank in your WhatsApp message.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
  {
    slug: "pool-table-disposal-dubai",
    title: "Pool table disposal in Dubai: slate beds and frames",
    description:
      "Pool table disposal in Dubai for slate-bed and MDF tables, snooker frames and foosball tables: how dismantling works, stairs, and booking pickup.",
    date: "2027-01-02",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "junk-removal",
    blocks: [
      {
        type: "p",
        text: "Pool table disposal in Dubai depends on what sits underneath the green felt. A lightweight MDF-bed home table or a foosball table unbolts in minutes, whereas a full-size slate-bed pool or snooker table hides one or three heavy stone slabs inside a bolted timber frame. Carrying a slate table intact through villa doors or down a staircase risks cracked tiles, damaged bannisters and injury, so it has to come apart in stages before leaving the room.",
      },
      {
        type: "p",
        text: "Send photos of the table, the underside frame if visible, and the route to the door or lift on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Removal for disposal, not precision relocation",
        body: "Our crews dismantle unwanted pool, snooker and billiard tables for disposal or scrap clearing. If you are moving a valuable slate table to a new villa and want it re-levelled and re-clothed for play, hire a specialist billiard table technician instead.",
      },
      { type: "h2", text: "Slate-bed vs MDF pool tables and foosball tables" },
      {
        type: "p",
        text: "Before booking a pickup, check which type of playing bed your table uses. Two tables that look identical in a wide room photo can need completely different crews.",
      },
      {
        type: "ul",
        items: [
          "Three-piece slate pool and snooker tables: common in eight-foot and nine-foot villa games rooms across Arabian Ranches, Emirates Hills, Jumeirah and Palm Jumeirah. Once the cloth and rails come off, the stone bed separates into three manageable slabs that leave one piece at a time",
          "One-piece slate tables: frequent in six-foot and seven-foot coin-operated or pub-style tables and office breakrooms. Even with the legs and frame removed, the single stone slab needs a clear, straight path and extra hands",
          "MDF or wood-bed home tables and folding multi-game tables: far lighter than slate, often bought for family lounges or children's playrooms. Legs unbolt cleanly, though water-swollen or warped fibreboard beds rarely hold value for resale",
          "Foosball and air-hockey tables: steel rods, cabinet shells and leg sets unbolt fairly quickly, though coin-op commercial cabinets are still heavy awkward carries through narrow corridors",
        ],
      },
      {
        type: "p",
        text: "If you are clearing a heavy timber or marble dining table instead, see our [dining table disposal guide](/blog/dining-table-disposal-dubai). Other extreme single-piece carries sit in our [piano disposal guide](/blog/piano-disposal-dubai).",
      },
      { type: "h2", text: "Why slate tables must come apart before leaving the room" },
      {
        type: "p",
        text: "Even on a ground floor with double patio doors, a full slate table is rarely carried out as one assembled unit. The stone slabs are bolted to the frame from above, and tilting the table on its side puts all that weight onto thin pocket castings and glued timber rails.",
      },
      {
        type: "ol",
        items: [
          "Remove pockets, corner castings and bolted cushion rails around the perimeter",
          "Peel back stapled or glued felt cloth to expose the countersunk slate screws and wax or plaster seam filler",
          "Unscrew and lift each slate section straight off the carcase, setting it vertically on padded edges for the carry",
          "Unbolt the four legs and main cabinet apron so the empty wooden frame turns cleanly through standard room doors",
        ],
      },
      {
        type: "p",
        text: "Tell us in your WhatsApp message if the table sits in an upstairs games room or a villa basement with a curved staircase. Our [heavy furniture removal without a lift guide](/blog/heavy-furniture-removal-without-lift-dubai) explains what crews check on narrow turns and landings before confirming the job.",
      },
      { type: "h2", text: "Packing cues, balls and unscrewing wall racks first" },
      {
        type: "p",
        text: "A games room clearance usually includes accessories scattered around the table. Gathering small items beforehand keeps the pickup quick and protects walls.",
      },
      {
        type: "ul",
        items: [
          "Pool balls, wooden triangles, chalk cubes, brushes and spare tips: pack them into one strong cardboard box so loose balls do not roll across tiled stairs",
          "Wooden cues and rest sticks: tape cues together in a bundle or stand them inside the accessory box",
          "Wall-mounted wooden cue racks and chalk scoreboards: unscrew these from gypsum walls yourself, or ask a handyman, before collection day so paintwork stays undamaged",
          "Overhead billiard pendant lamps: if a wired light canopy hangs directly over the table and is leaving too, have an electrician disconnect and lower it first. Our crews do not work on live wiring or ladders",
          "Coin-operated or electronic ball-return units: unplug the power lead and coil it safely before the crew arrives",
        ],
      },
      { type: "h2", text: "Sell or give away vs booking a disposal collection" },
      {
        type: "p",
        text: "A clean slate-bed table from a recognised brand can still find a buyer in Dubai, provided you have time before handover. The catch is transport: casual buyers rarely turn up with the tools, van and crew needed to strip a slate bed properly.",
      },
      {
        type: "ul",
        items: [
          "Sell locally: list clearly whether the bed is slate or MDF, state the external dimensions in centimetres and tell buyers they must bring a billiard mover or suitable crew. See our guide on [where to sell used furniture in Dubai](/blog/sell-used-furniture-dubai)",
          "Give away: works well for intact MDF tables or foosball tables offered to neighbours on community groups in JVC, Dubai Hills or Town Square",
          "Book a disposal collection: the practical option when felt is ripped, cushions have gone dead, legs are split, an office lease ends this week, or buyers keep cancelling after realising the weight",
        ],
      },
      { type: "h2", text: "Villas, office breakrooms, stairs and booking pickup" },
      {
        type: "p",
        text: "In office towers across Business Bay, DIFC, JLT and Media City, breakroom pool and foosball tables have to leave via the service lift inside building management's approved hours. Check whether reception asks for a gate pass or move-out permit — our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) outlines what security normally requests. In villas, clear parked cars from the driveway so the truck can load close to the door.",
      },
      {
        type: "p",
        text: "Our [junk removal service](/services/junk-removal) dismantles unwanted slate and MDF pool tables, carries slabs and frames from any floor, sweeps up plaster seam dust and stray staples afterwards, and separates usable timber, metal hardware and clean accessories where possible so nothing is dumped. Check our [pricing page](/pricing) to see how size, slate weight and stair access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Will your crew dismantle a slate pool table before carrying it out?" },
      {
        type: "p",
        text: "Yes. For disposal jobs, our crew strips the rails, cloth and bolted frame and carries the slate sections out one by one. Mention whether it is a one-piece or three-piece slate bed if you know, and include a photo of the stairs or lift route.",
      },
      { type: "h3", text: "Can you relocate and re-level a pool table at my new villa?" },
      {
        type: "p",
        text: "No. We are a removal and clearance crew, not specialist billiard installers. Moving a slate table for continued play requires precision re-levelling, seam waxing and cloth refitting by a dedicated billiard technician.",
      },
      { type: "h3", text: "Do you also take foosball tables and table tennis tables?" },
      {
        type: "p",
        text: "Yes. Folding table tennis tables, home foosball tables and air-hockey cabinets can go on their own or on the same visit as a pool table. Show every games-room item in your WhatsApp photos so the quote covers the full load.",
      },
      { type: "h3", text: "Will you unscrew a wall-mounted cue rack or overhead billiard lamp?" },
      {
        type: "p",
        text: "Unscrew wall-mounted cue racks yourself or with a handyman before collection, and have an electrician disconnect any hard-wired overhead billiard light first. Once loose and electrically safe, we load them with the table.",
      },
    ],
  },
  {
    slug: "maid-room-clearance-dubai",
    title: "Clearing a maid's room in Dubai: narrow doors and beds",
    description:
      "Maid room clearance in Dubai apartments and villas: navigating narrow doorways, dismantling single beds, sorting storage boxes, and move-out checks.",
    date: "2027-01-02",
    readMinutes: 5,
    tag: "How-to",
    relatedService: "house-villa-clearance",
    blocks: [
      {
        type: "p",
        text: "Maid room clearance in Dubai is rarely about floor area alone. Most maid's rooms in two-bedroom and three-bedroom flats and family villas are compact spaces behind the kitchen or laundry alcove, reached through a narrow doorway that turns tightly off a service corridor. Over a few years of tenancy, they fill with a single metal bed, a spare foam mattress, empty suitcases, flattened appliance cartons and cleaning supplies stacked right up to the door.",
      },
      {
        type: "p",
        text: "Whether you are emptying the room ahead of a tenancy handover, repurposing it as a study or clearing overflow storage after a household change, send photos from the doorway on WhatsApp. We reply with a fixed price before work starts, with no call-out fee, and you pay after the job.",
      },
      {
        type: "callout",
        title: "Clear the floor by the door before taking photos",
        body: "Because a maid's room is small, one tall pile near the entrance hides everything behind it. Pull loose bags aside for a clear view of the bed frame, mattress and boxes so your quote matches the full load.",
      },
      { type: "h2", text: "Why Dubai maid's rooms fill up fast" },
      {
        type: "p",
        text: "Across apartments in Dubai Marina, JLT, JVC, Downtown Dubai and Business Bay, as well as townhouses and villas in Arabian Ranches, Emirates Living and Mirdif, households without live-in staff routinely turn the maid's room into an indoor storeroom. When move-out week arrives, that small room often holds more bags and boxes than a main bedroom.",
      },
      {
        type: "p",
        text: "This guide focuses strictly on clearing a maid's room and its attached alcove. If you are planning a full property clear-out, start with our [villa clearance checklist](/blog/villa-clearance-checklist-dubai), or see our [garage clearance guide](/blog/garage-clearance-dubai) for external carports and villa storerooms.",
      },
      { type: "h2", text: "Narrow doorways, single metal beds and tight turns" },
      {
        type: "p",
        text: "Service-corridor doors into maid's rooms are often narrower than standard bedroom doors — sometimes close to 70 cm wide — with a washing-machine niche or kitchen wall directly opposite. Trying to force an assembled bed or flat-pack cabinet around that corner scrapes door frames you will pay to repaint at handover.",
      },
      {
        type: "ul",
        items: [
          "Single metal bed frames and compact bunk beds: unbolting the side rails and headboard inside the room turns an awkward carry into flat bars that clear the door cleanly. See our [bed frame disposal guide](/blog/bed-frame-disposal-dubai) for how crews handle slatted and welded frames",
          "Single foam and spring mattresses: thin foam mattresses flex through tight turns, while stiff sprung single mattresses need clear hallway space — our [mattress disposal guide](/blog/how-to-dispose-of-a-mattress-in-dubai) explains how old mattresses are collected",
          "Slim wardrobes, plastic drawer towers and narrow metal shelving: empty every shelf first so drawers do not slide out in the kitchen corridor",
          "Old hard-shell suitcases and seasonal boxes: nesting smaller bags inside larger broken cases saves trips; if damaged luggage is the main load, see our [suitcase disposal guide](/blog/suitcase-disposal-dubai)",
        ],
      },
      { type: "h2", text: "Sorting personal items, clothes and attached bathroom chemicals" },
      {
        type: "p",
        text: "Spend half an hour sorting before collection day. Small storerooms hide documents and restricted liquids that do not belong on a clearance truck.",
      },
      {
        type: "ol",
        items: [
          "Pull out personal papers first: spare villa keys, DEWA or tenancy folders, passports, old phones, photo albums and warranties often get tucked into top shelves or suitcase pockets",
          "Bag clean, wearable clothes, linens and shoes separately: Dubai Municipality's Waste Segregation Guide directs clean unwanted clothing and textiles to Smart Sustainability Oasis stations or approved charity organisations rather than general waste",
          "Keep attached maid's bathroom chemicals out of the junk load: open bleach bottles, drain unblockers, aerosol bug sprays, leftover touch-up paint tins and solvents cannot go in mixed household clearance. See our [hazardous household waste guide](/blog/hazardous-household-waste-dubai) for safe handling",
          "Set aside working small appliances such as spare irons, fans or rice cookers so they can be passed on or directed to e-waste recycling instead of crushed under heavier boxes",
        ],
      },
      { type: "h2", text: "Move-out inspections: what belongs to the landlord" },
      {
        type: "p",
        text: "Landlords and snagging inspectors always open the maid's room door during handover, even when the rest of the flat is spotless. Check your move-in inventory before stripping the space.",
      },
      {
        type: "ul",
        items: [
          "Built-in cupboards, overhead water-heater access hatches and fitted towel rails: leave landlord fixtures untouched. Our crews do not strip glued joinery or built-in cabinetry",
          "Adhesive hooks, over-door racks and tenant-fitted wall shelves: unscrew or peel these off carefully before handover if you added them yourself",
          "Attached bathroom floor drains and shower curtains: empty soap bottles and mouldy plastic caddies, and leave the floor swept clear for the final clean",
        ],
      },
      {
        type: "p",
        text: "Leaving a few forgotten boxes or a spare mattress behind the maid's room door is one of the easiest ways to lose money at handover — our [Dubai move-out security deposit guide](/blog/security-deposit-dubai-move-out-items) covers what landlords flag most often.",
      },
      { type: "h2", text: "Booking a maid's room clear-out from a flat or villa" },
      {
        type: "p",
        text: "You do not need to book a whole-house clearance just to empty one room. A maid's room job can run on its own or alongside balcony clutter, old dining chairs or moving cartons in the same visit. In residential towers, check whether building security requires a move-out permit or service-lift booking — our [tower junk pickup guide](/blog/junk-pickup-from-a-dubai-tower) sets out what reception asks for.",
      },
      {
        type: "p",
        text: "Our [house and villa clearance service](/services/house-villa-clearance) covers single maid's rooms as well as full properties: crews dismantle standard freestanding single beds and shelving, protect narrow door frames on the way out, sweep the floor afterwards, and set aside clean usable items for reuse where possible so nothing is dumped. Check our [pricing page](/pricing) to see how volume and access set your fixed quote. Hours are Saturday to Thursday, 7am to 10pm, and Friday, 9am to 10pm; same-day pickup is available when a slot is free, never guaranteed.",
      },
      { type: "h2", text: "FAQs" },
      { type: "h3", text: "Can I book a collection just for the maid's room without clearing the whole villa?" },
      {
        type: "p",
        text: "Yes. One maid's room — whether it holds a single bed and mattress or 10 stacked storage boxes — is a standard standalone job. Send photos from the doorway and we price only what is leaving.",
      },
      { type: "h3", text: "Do I need to dismantle the single metal bed or bunk frame before you arrive?" },
      {
        type: "p",
        text: "No. Our crew brings basic tools to unbolt standard freestanding metal or flat-pack wooden frames inside the room so they pass cleanly through narrow doorways without marking walls.",
      },
      { type: "h3", text: "Will your crew take bleach, detergent bottles and cleaning sprays from the attached bathroom?" },
      {
        type: "p",
        text: "No. Liquid cleaning chemicals, bleach, aerosol sprays, drain cleaners and leftover paint tins stay out of mixed clearance trucks. Remove those yourself before the crew arrives.",
      },
      { type: "h3", text: "What should I photograph in a cramped maid's room for an accurate quote?" },
      {
        type: "p",
        text: "Take one wide photo from the open doorway showing floor to ceiling, a second photo angled into the far corner behind the door, and note your floor number and whether the building has a service lift.",
      },
    ],
    sources: [
      { label: "Dubai Municipality: Waste Segregation Guide (December 2024)", url: "https://dmpmedia.dm.gov.ae/uploads/2024/12/Waste-Segregation-Guide.pdf" },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
