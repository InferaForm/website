import {
  Droplets,
  Home,
  Thermometer,
  Hammer,
  Waves,
  Smile,
  Crosshair,
  FlaskConical,
  Target,
  LayoutTemplate,
  Gauge,
  Zap,
  Search,
  Wrench,
  Rocket,
  TrendingUp,
  ShowerHead,
  Trees,
  type LucideIcon,
} from "lucide-react"

// The live site redirects the bare domain to www, so www is the canonical origin
export const SITE_URL = "https://www.inferaform.com"
export const CLIENT_LOGIN_URL = "https://pronto.inferaform.com/login"
// Pronto texts a live demo to the visitor's phone. Returns 200 { ok } or 4xx/503 { error }.
export const PRONTO_DEMO_URL = "https://pronto.inferaform.com/api/demo"
// Same calendar link as BOOKING_URL in prospects.ts. Client components must import it from here:
// importing prospects.ts in a client component ships all of prospects.json (every /for/ slug) to the browser.
export const PUBLIC_BOOKING_URL = "https://calendar.app.google/3nUST4xsqchDzfdUA"
// The "text me a demo" form. Off until US carriers approve our texting number (toll-free verification / 10DLC)
// and a real US handset has received the demo text. While off, #demo shows a "book a call" card instead.
export const DEMO_TEXT_LIVE = false
// Shown under calls to action while texting is not approved for anyone.
export const PRELAUNCH_NOTE = "Now booking pilots starting January 2027. Texting switches on only after US carriers approve your business and we test it on your line."

export type Industry = {
  slug: string
  name: string
  icon: LucideIcon
  tagline: string
  headline: string
  intro: string
  pain: string
  approach: string
  offers: string[]
  channels: { name: string; why: string }[]
  faq: { q: string; a: string }[]
  adExample: AdExample
}

export type AdExample = {
  business: string
  before: { text: string; image: string; cta: string }
  after: { text: string; headline: string; overlay: string; cta: string }
}

export const industries: Industry[] = [
  {
    slug: "water-treatment",
    name: "Water treatment",
    icon: Droplets,
    tagline: "Free water test offers that fill your calendar",
    headline: "More in-home water tests for water treatment dealers",
    intro:
      "Most homeowners don't know they have a water problem until someone shows them. We run ads that get them curious, then book the in-home test before they cool off.",
    pain: "Homeowners don't know they have a water problem until someone shows them, and most dealers rely on referrals or shared leads.",
    approach: "Free water test offers on Meta, plus Google ads for hard water, well water and softener searches.",
    offers: [
      "Free in-home water test",
      "Hard water check with a same-week appointment",
      "Well water analysis for rural homeowners",
      "Seasonal softener tune-up for existing customers",
    ],
    channels: [
      { name: "Meta ads", why: "Reaches homeowners in your area before they start searching, with simple water test offers." },
      { name: "Google Search", why: "Catches people already searching for water softeners, filtration or well water treatment." },
      { name: "AI follow-up", why: "Asks whether they're on city water or a well and books the test while they're still interested." },
    ],
    adExample: {
      business: "Clear Water Co.",
      before: { text: "Quality water treatment solutions since 1998. Call us today for all your water needs!", image: "Photo of a water softener", cta: "Learn more" },
      after: { text: "White spots on your dishes? Your water might be the problem. We'll test it for free, in your home, this week.", headline: "Free in-home water test", overlay: "Hard water? Find out in 15 minutes.", cta: "Book free test" },
    },
    faq: [
      { q: "Can you work with dealers of a specific brand?", a: "Yes. If you're an independent dealer for a brand like Kinetico, RainSoft, EcoWater or Hague and you control your own local marketing, we can work with you." },
      { q: "Can you target well water homes?", a: "Yes. We'd target rural areas and use well water messaging and keywords to reach the homeowners most likely to need treatment." },
    ],
  },
  {
    slug: "roofing",
    name: "Roofing",
    icon: Home,
    tagline: "Be the first roofer to call after the storm",
    headline: "More roof inspections booked, especially after storms",
    intro:
      "Roofing demand spikes after bad weather, and the company that responds first usually wins the inspection. We make sure that's you.",
    pain: "Demand spikes after storms, and the fastest company to respond wins the inspection.",
    approach: "Storm-triggered campaigns, free inspection offers and instant follow-up so you're first to call.",
    offers: [
      "Free roof inspection with photos",
      "Storm damage check and insurance claim help",
      "Same-week replacement estimate",
      "Financing options for full replacements",
    ],
    channels: [
      { name: "Google Search & LSA", why: "Captures urgent searches like roof leak repair or storm damage roofer." },
      { name: "Meta ads", why: "Reaches homeowners in hail and wind-affected zip codes right after a storm." },
      { name: "AI follow-up", why: "Texts back right away and rings you to connect, so you book the inspection before competitors do." },
    ],
    adExample: {
      business: "Summit Roofing",
      before: { text: "Trusted local roofer. Residential and commercial. Licensed and insured. Call now!", image: "Photo of a roof", cta: "Learn more" },
      after: { text: "Last week's hail hit your neighborhood. Most roof damage isn't visible from the ground. We'll check yours for free and send you the photos.", headline: "Free storm damage inspection", overlay: "Hail damage hides. We'll find it.", cta: "Book inspection" },
    },
    faq: [
      { q: "Can you launch campaigns right after a storm?", a: "Yes. We'd prepare storm campaigns in advance so they can go live in affected areas within hours." },
      { q: "Do you handle residential or commercial roofing?", a: "Our focus is residential, where ads and fast follow-up make the biggest difference. We can discuss commercial on a call." },
    ],
  },
  {
    slug: "hvac",
    name: "HVAC",
    icon: Thermometer,
    tagline: "Emergency calls and system replacements",
    headline: "More HVAC service calls and system replacements",
    intro:
      "Emergency repair clicks are expensive, and replacement jobs take longer to close. We split the two so each gets the right campaign and follow-up.",
    pain: "Emergency calls are expensive on Google, and replacement jobs take longer to close.",
    approach: "Local Services Ads for emergencies and Meta campaigns for system replacement and financing offers.",
    offers: [
      "Same-day AC or furnace repair",
      "Free replacement estimate with financing",
      "Seasonal tune-up for new customers",
      "Maintenance plan sign-ups",
    ],
    channels: [
      { name: "Local Services Ads", why: "Puts you at the top of Google for emergency searches, and you pay per lead instead of per click." },
      { name: "Meta ads", why: "Promotes replacement and financing offers to homeowners with older systems." },
      { name: "AI follow-up", why: "Answers after-hours leads instantly and books them into your dispatch schedule." },
    ],
    adExample: {
      business: "Comfort Air",
      before: { text: "Heating and cooling services. Fast and reliable. Call for a quote!", image: "Photo of an AC unit", cta: "Learn more" },
      after: { text: "Is your AC more than 12 years old? A new high-efficiency system can cut your energy bill, with monthly payments that fit your budget.", headline: "Free replacement estimate", overlay: "Old AC? Get a free estimate today.", cta: "Get estimate" },
    },
    faq: [
      { q: "Can you help us get more replacement jobs, not just repairs?", a: "Yes. We'd run separate campaigns for replacements with financing offers and follow up over several weeks, since these decisions take longer." },
      { q: "What about after-hours leads?", a: "The AI follow-up answers 24/7 and can book or escalate emergencies to your on-call tech." },
    ],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    icon: ShowerHead,
    tagline: "Answer the burst pipe before the next plumber does",
    headline: "More plumbing service calls and water heater jobs",
    intro:
      "Someone with water on the floor calls the first plumber who picks up. We get you to the top of the search, and text back every missed call and form right away, day or night.",
    pain: "Emergency calls go to whoever answers first, and after-hours leads go to voicemail while the customer keeps dialing.",
    approach: "Local Services Ads and Google Search for urgent jobs, Meta ads for water heaters and repiping, and instant follow-up on every lead.",
    offers: [
      "Same-day drain or leak repair",
      "Free water heater replacement estimate",
      "Camera inspection for slow or backed-up drains",
      "Whole-home plumbing check for older houses",
    ],
    channels: [
      { name: "Local Services Ads", why: "Puts you at the top of Google for searches like emergency plumber near me, and you pay per lead instead of per click." },
      { name: "Google Search", why: "Catches planned jobs like water heater replacement, repiping and sewer line repair." },
      { name: "AI follow-up", why: "Texts back every missed call and form right away, asks what's wrong and books the visit or alerts your on-call plumber." },
    ],
    adExample: {
      business: "FlowRight Plumbing",
      before: { text: "Full-service plumbing. Residential and commercial. Licensed and insured. Call today!", image: "Photo of a plumbing van", cta: "Learn more" },
      after: { text: "Running out of hot water halfway through a shower? Most tank heaters last 8 to 12 years. We'll check yours and give you a replacement price the same day.", headline: "Free water heater estimate", overlay: "Cold showers? It might be time.", cta: "Get estimate" },
    },
    faq: [
      { q: "Can you separate emergency calls from bigger jobs?", a: "Yes. We'd run emergency campaigns and planned-job campaigns like water heaters and repiping separately, with their own budgets, so one doesn't eat the other." },
      { q: "What happens when a lead comes in at 2am?", a: "They get a text back right away. The AI asks what's happening and either books the first slot in the morning or alerts your on-call plumber if it's an emergency." },
      { q: "Do you work with plumbers who also do drain or sewer work?", a: "Yes. Drain cleaning, sewer line and camera inspection campaigns are a good fit, since people search for them by name." },
    ],
  },
  {
    slug: "remodeling",
    name: "Remodeling",
    icon: Hammer,
    tagline: "Fewer tire-kickers, more real projects",
    headline: "Qualified kitchen and bathroom remodel leads",
    intro:
      "Remodeling projects are high value, but many leads aren't ready or don't have the budget. We filter them before they reach your calendar.",
    pain: "High-value projects with long decision cycles and lots of tire-kickers.",
    approach: "Before-and-after creative, budget pre-qualification in the form, and nurture sequences until they're ready.",
    offers: [
      "Free design consultation",
      "Kitchen or bath remodel estimate",
      "Financing for larger projects",
      "Limited-time design package for booked projects",
    ],
    channels: [
      { name: "Meta ads", why: "Before-and-after photos and video perform well for remodeling and reach people planning a project." },
      { name: "Google Search", why: "Captures high-intent searches like kitchen remodel near me." },
      { name: "AI follow-up", why: "Asks about budget and timeline, then nurtures leads who aren't ready yet." },
    ],
    adExample: {
      business: "Craft Home Remodeling",
      before: { text: "Kitchens, bathrooms, basements and more. Quality craftsmanship. Contact us!", image: "Photo of a kitchen", cta: "Learn more" },
      after: { text: "We turned this dated 1990s kitchen into the room the whole family uses. See how, and get a free design consultation for yours.", headline: "Free design consultation", overlay: "From dated to dream kitchen in 6 weeks.", cta: "Book consultation" },
    },
    faq: [
      { q: "How do you filter out low-budget leads?", a: "The form and AI follow-up ask about project scope, budget range and timeline, so you only meet people who are a fit." },
      { q: "Can you use photos of our past projects?", a: "Yes, and we'd recommend it. Real photos of your own work build more trust than stock images." },
    ],
  },
  {
    slug: "basement-waterproofing",
    name: "Basement waterproofing",
    icon: Waves,
    tagline: "Win the job when the water comes in",
    headline: "More basement waterproofing and foundation inspections",
    intro:
      "Customers usually search in a panic after a leak, then compare three quotes. We get you there first and build trust before the estimate.",
    pain: "Customers search in a panic after a leak, then compare three quotes.",
    approach: "Search ads for urgent problems, plus educational video that builds trust before the estimate.",
    offers: [
      "Free basement inspection",
      "Wet basement assessment within 48 hours",
      "Foundation crack evaluation",
      "Financing for larger repairs",
    ],
    channels: [
      { name: "Google Search & LSA", why: "Captures urgent searches like wet basement repair or foundation crack." },
      { name: "Meta ads", why: "Short educational videos build trust with homeowners before they need you." },
      { name: "AI follow-up", why: "Responds instantly when someone has water in their basement and books the inspection." },
    ],
    adExample: {
      business: "DryBase Solutions",
      before: { text: "Basement waterproofing experts. Free estimates. Call us today!", image: "Photo of a basement", cta: "Learn more" },
      after: { text: "A damp smell or a white chalky line on your basement wall is an early warning sign. Get a free inspection before it becomes a flood.", headline: "Free basement inspection", overlay: "That musty smell is a warning sign.", cta: "Book inspection" },
    },
    faq: [
      { q: "Do you target specific seasons?", a: "Yes. We'd increase budget during rainy seasons and snowmelt, when demand peaks." },
      { q: "Can you also promote foundation repair?", a: "Yes. We'd run separate campaigns for waterproofing and foundation repair, since people search for them differently." },
    ],
  },
  {
    slug: "med-spas",
    name: "Med spas",
    icon: Smile,
    tagline: "More consultations, fewer no-shows",
    headline: "More booked consultations for med spas",
    intro:
      "There's plenty of interest in aesthetic treatments, but many bookings never show up. We pair compliant ads with instant booking and reminders.",
    pain: "Lots of interest in treatments, but many bookings never show up.",
    approach: "Offer-led Meta campaigns within ad policy, instant booking by text and reminders that cut no-shows.",
    offers: [
      "New client consultation",
      "Introductory treatment offer",
      "Membership or package sign-ups",
      "Seasonal promotions for existing clients",
    ],
    channels: [
      { name: "Meta & Instagram ads", why: "Visual, offer-led creative that follows Meta's rules for health and beauty ads." },
      { name: "Google Search", why: "Captures searches for specific treatments in your area." },
      { name: "AI follow-up", why: "Books consultations by text and sends reminders that reduce no-shows." },
    ],
    adExample: {
      business: "Glow Aesthetics",
      before: { text: "Botox, fillers, facials and more. Book your appointment today!", image: "Photo of the spa", cta: "Book now" },
      after: { text: "New here? Meet with one of our nurse injectors for a free consultation and a treatment plan made for you. No pressure.", headline: "Free consultation for new clients", overlay: "Your first visit starts with a free consult.", cta: "Book consult" },
    },
    faq: [
      { q: "Can you run ads that follow Meta's health policies?", a: "Yes. We'd write creative and landing pages that follow Meta's rules on health claims and before-and-after imagery." },
      { q: "Do you work with medical practices too?", a: "We focus on med spas and aesthetic clinics. We can discuss other practices on a call." },
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    icon: Trees,
    tagline: "Book the spring rush before it starts",
    headline: "More landscape design projects and maintenance contracts",
    intro:
      "Landscaping demand comes in seasonal waves, and homeowners ask three companies for a quote. We fill your schedule ahead of the season and answer every enquiry first.",
    pain: "Demand comes in a rush every spring, quotes go out slowly, and a lot of enquiries are for jobs too small to be worth the drive.",
    approach: "Before-and-after creative on Meta for design projects, Google Search for maintenance and lawn care, and follow-up that asks about scope and budget first.",
    offers: [
      "Free landscape design consultation",
      "Spring clean-up booked before the season starts",
      "Weekly or bi-weekly maintenance plans",
      "Patio, hardscape and outdoor lighting estimates",
    ],
    channels: [
      { name: "Meta ads", why: "Before-and-after photos of your own yards reach homeowners in the neighborhoods you want to work in." },
      { name: "Google Search", why: "Captures searches like landscaper near me, lawn care service and patio installation." },
      { name: "AI follow-up", why: "Asks about yard size, project type and budget, then books the site visit so you only drive out for real jobs." },
    ],
    adExample: {
      business: "Greenline Landscapes",
      before: { text: "Professional landscaping and lawn care. Quality work at fair prices. Call for a free quote!", image: "Photo of a lawn mower", cta: "Learn more" },
      after: { text: "We turned this bare backyard into a patio the whole family uses all summer. Spring spots are filling up. Book a free design visit for yours.", headline: "Free backyard design visit", overlay: "From bare yard to backyard in 3 weeks.", cta: "Book visit" },
    },
    faq: [
      { q: "Can you help us sell maintenance contracts, not just one-off jobs?", a: "Yes. We'd run a separate campaign for recurring maintenance and have the follow-up offer a plan to everyone who books a one-off job." },
      { q: "How do you filter out jobs that are too small?", a: "The form and AI follow-up ask about yard size, project type and budget up front, so small jobs can be priced or declined before anyone drives out." },
      { q: "What do we do in the off-season?", a: "We'd lower the budget and switch to booking spring work early, plus snow removal or holiday lighting if you offer them." },
    ],
  },
]

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug)

export const adImprovements = [
  {
    icon: Crosshair,
    title: "A sharper offer",
    before: "“Quality service, call today”",
    after: "A specific, low-risk offer like a free in-home water test or a same-week roof inspection.",
  },
  {
    icon: FlaskConical,
    title: "Creative that's always tested",
    before: "One ad running for months until it stops working",
    after: "New hooks, images and videos every month. Winners get more budget, losers get switched off.",
  },
  {
    icon: Target,
    title: "Tighter targeting",
    before: "Broad keywords and wasted spend on people who'll never buy",
    after: "Service-area targeting, negative keywords and audiences built from your real customers.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing pages built to convert",
    before: "Sending paid clicks to your homepage",
    after: "One page per offer, fast on mobile, with reviews, a short form and click-to-call.",
  },
  {
    icon: Gauge,
    title: "Tracking that counts jobs",
    before: "Reports full of clicks and impressions",
    after: "Conversion tracking tied to calls, forms and booked appointments, so Google and Meta optimize for real customers.",
  },
  {
    icon: Zap,
    title: "Follow-up right away",
    before: "Leads wait hours for a callback",
    after: "Every lead gets a text right away and you get a call to connect, with reminders until they book.",
  },
]

export const processSteps = [
  { icon: Search, when: "Day 1", title: "Free audit", desc: "We review your current ads, website and follow-up, and show you where leads are slipping through." },
  { icon: Wrench, when: "Week 1", title: "Build", desc: "Tracking, landing page, first round of ad creative and your follow-up automation, all set up and tested." },
  { icon: Rocket, when: "Week 2", title: "Launch", desc: "Campaigns go live on Google and Meta. Every lead gets an instant reply and lands in your pipeline." },
  { icon: TrendingUp, when: "Ongoing", title: "Optimize", desc: "Weekly report on leads, cost per lead and booked appointments. New creative every month." },
]

// Real client quotes only. The testimonials section stays hidden while this is empty.
export const testimonials: { quote: string; name: string; business: string; location: string }[] = []
