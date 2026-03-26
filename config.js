/**
 * Tasty Delight LLC — Site Configuration
 * Update all contact info, links, and content in this single file.
 */
const SITE_CONFIG = {

  // ─── Company Info ───────────────────────────────────────────
  company: {
    name: "Tasty Delight LLC",
    tagline: "Fueling America's Favorite Flavors",
    description:
      "We invest in and operate beloved restaurant franchises across the United States, bringing communities together one meal at a time.",
    founded: "2024",
    headquarters: "Northern Virginia, USA",
    ein: "", // optional
  },

  // ─── Contact ────────────────────────────────────────────────
  contact: {
    email: "hello@tastydelightllc.com",
    phone: "+1 (703) 555-0199",
    address: {
      street: "1234 Innovation Drive, Suite 200",
      city: "Ashburn",
      state: "VA",
      zip: "20147",
      country: "USA",
    },
    formEndpoint: "#", // replace with Formspree / Netlify Forms / etc.
  },

  // ─── Social Media ───────────────────────────────────────────
  social: {
    linkedin: "https://linkedin.com/company/tastydelightllc",
    twitter: "https://twitter.com/tastydelightllc",
    instagram: "https://instagram.com/tastydelightllc",
    facebook: "https://facebook.com/tastydelightllc",
  },

  // ─── Navigation ─────────────────────────────────────────────
  nav: [
    { label: "About", href: "#about" },
    { label: "What We Do", href: "#whatwedo" },
    { label: "Donatos", href: "#donatos" },
    { label: "Growth", href: "#growth" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ],

  // ─── Hero Section ──────────────────────────────────────────
  hero: {
    headline: "We Bring Great Food\nCloser to You",
    subheadline:
      "Tasty Delight LLC invests in and grows America's most loved restaurant brands — starting with Donatos Pizza in Northern Virginia.",
    cta: { label: "Learn More", href: "#about" },
    ctaSecondary: { label: "Get in Touch", href: "#contact" },
  },

  // ─── About Section ─────────────────────────────────────────
  about: {
    heading: "Built on a Love for Food & Community",
    paragraphs: [
      "Tasty Delight LLC is a US-based investment and operating company focused exclusively on the restaurant and food-service industry. Backed by a passionate group of American investors, we identify proven franchise concepts and bring them to underserved markets across the country.",
      "We don't just write checks — we roll up our sleeves. Our hands-on approach means we're involved in everything from site selection and build-out to hiring, training, and day-one operations.",
    ],
    stats: [
      { value: "2026", label: "First Location Opening" },
      { value: "NoVA", label: "Flagship Market" },
      { value: "50+", label: "Locations Planned by 2030" },
      { value: "100%", label: "US Investor Backed" },
    ],
  },

  // ─── What We Do ─────────────────────────────────────────────
  whatwedo: {
    heading: "What We Do",
    subtitle: "From investment thesis to grand opening — and everything after.",
    cards: [
      {
        icon: "search",
        title: "Identify",
        text: "We scout franchise brands with strong unit economics, loyal customers, and room to grow in new territories.",
      },
      {
        icon: "handshake",
        title: "Invest",
        text: "Our investor group provides the capital and strategic backing to secure multi-unit franchise agreements.",
      },
      {
        icon: "rocket",
        title: "Launch",
        text: "We handle real estate, construction, staffing, and launch marketing to open doors on time and on budget.",
      },
      {
        icon: "chart",
        title: "Scale",
        text: "With playbooks refined at each location, we accelerate expansion across regions and brands.",
      },
    ],
  },

  // ─── Donatos Spotlight ──────────────────────────────────────
  donatos: {
    heading: "Our First Chapter: Donatos Pizza",
    subtitle: "A beloved brand. A hungry market. A perfect match.",
    description:
      "Donatos has been serving its signature Edge-to-Edge\u00AE pizza since 1963. With over 170 locations and a fiercely loyal fanbase, it's the ideal launchpad for Tasty Delight's franchise portfolio. We're proud to bring Donatos to Northern Virginia in 2026 — the first of many.",
    features: [
      "Edge-to-Edge\u00AE toppings on every pizza",
      "60+ years of proven brand heritage",
      "Dine-in, carry-out & delivery",
      "Community-first approach to every location",
    ],
    cta: { label: "Visit Donatos.com", href: "https://www.donatos.com" },
  },

  // ─── Growth / Roadmap ──────────────────────────────────────
  growth: {
    heading: "The Road Ahead",
    subtitle: "Our expansion roadmap is ambitious — and achievable.",
    milestones: [
      {
        year: "2026",
        title: "Flagship Launch",
        text: "Open the first Donatos franchise in Northern Virginia. Prove the model, build the team.",
      },
      {
        year: "2027",
        title: "Regional Expansion",
        text: "Scale to 5–8 Donatos locations across the greater DC metro area.",
      },
      {
        year: "2028",
        title: "Multi-Brand Portfolio",
        text: "Add a second franchise brand to diversify revenue and reach new customer segments.",
      },
      {
        year: "2030",
        title: "National Footprint",
        text: "Operate 50+ locations across multiple states and brands. Become a top franchise operator in the US.",
      },
    ],
  },

  // ─── Team ───────────────────────────────────────────────────
  team: {
    heading: "The People Behind the Pizza",
    subtitle: "Operators, investors, and food lovers united by a shared mission.",
    members: [
      {
        name: "Coming Soon",
        role: "CEO & Co-Founder",
        bio: "Seasoned operator with 15+ years in food-service and franchising.",
        photo: "",
      },
      {
        name: "Coming Soon",
        role: "CFO & Co-Founder",
        bio: "Finance professional with deep experience in franchise growth and capital markets.",
        photo: "",
      },
      {
        name: "Coming Soon",
        role: "VP of Operations",
        bio: "Multi-unit franchise operator focused on guest experience and team development.",
        photo: "",
      },
    ],
  },

  // ─── Footer ─────────────────────────────────────────────────
  footer: {
    copyright: `\u00A9 ${new Date().getFullYear()} Tasty Delight LLC. All rights reserved.`,
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
    ],
  },
};
