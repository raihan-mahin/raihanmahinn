// Central content module for Mahin OS. Edit copy, projects and image URLs here.
// To add images later: put a URL (or imported asset) in any `images: []` / `thumbnail` field.

export const agencyName = "XYZ Agency";

const pureitStory = "I joined Unilever as a BizLearner and was assigned to Pureit. I started with audit work, competitor research in Bangladesh and campaign planning. Six months in, A. O. Smith acquired Pureit, and I took on a new challenge with the brand team. We had to carry the new company branding across everything from packaging and product manuals to in-store displays and online listings.\n\nThen I was handed the Sri Lanka rollout materials. People say pressure is a privilege. For me, it meant delivering materials in Sinhala and Tamil, two languages I didn’t speak. I got both versions ready for the rollout. The work taught me how much care it takes to keep a brand consistent while adapting it for another market.\n\nAlongside the transition, I worked with the sales team, helped refresh in-store materials and supported the launches of Marina, Wave and Ultima Pro. For Ultima Pro, I helped build the prelaunch materials from scratch. After the handover, I also supported A. O. Smith’s HR team with internal event planning.";
const xAgencyStory = "I handled social media queries for five clients: Upay, City Bank, IDLC, Break Station and Petal. The goal was to respond in under two minutes. I checked the details before replying, followed up when a question needed more work, and maintained a 90% on-time response rate.\n\nI also helped research recurring customer issues and used feedback from client meetings to improve our replies. That work taught me to pay attention when the same question kept coming up. Sometimes the reply was fine, but the brand’s message needed to be clearer. I also contributed ideas to a separate Banglalink tagline brief.";
const agencyStory = "We launched XYZ Agency with a focus on AI-generated reels. Our work started with Lux, Lifebuoy and Dove. Each brand has its own voice, so we shape the concept, visuals and edit around the brand behind each reel.";
const legendStory = "A highlight of my time at Legend was working with the Russian Embassy to launch and promote a special event at the school. Alongside that project, I planned and ran promotions to help more people learn about the school.\n\nI worked with the administration to give the school a consistent visual identity across everything from student ID cards and certificates to brochures, banners and event backdrops. It taught me that people get to know an institution through the things they see every day as much as through its biggest events.";

export const profile = {
  avatar: "/media/profile/mahin-profile.png",
  fullName: "Abu Raihan Mahin",
  shortName: "Raihan Mahin",
  nickname: "Mahin",
  headline: "Brand Marketing & Strategy Professional",
  subtitle: "Brand Marketing · GTM · Campaign Execution",
  // Owner-supplied wording (from his LinkedIn bio); not independently fetched.
  tagline: "Experience across 10+ brands spanning FMCG, consumer durables and fintech",
  bio: "I’ve worked on brand transitions, product launches and customer engagement, with a practical interest in designing website and app interfaces. At BizLearner, I helped carry Pureit’s brand transition across packaging, manuals and retail materials. At X Integrated Marketing Agency, I managed social media queries for five client accounts.",
  location: "Dhaka, Bangladesh",
  email: "raihanmahin.work@gmail.com",
  linkedin: "https://bd.linkedin.com/in/raihan-mahin-150b7123a",
  behance: "https://www.behance.net/raihanmahin",
};

export type Experience = {
  id: string;
  role: string;
  org: string;
  context?: string;
  period: string;
  type: string;
  bullets: string[];
  clients?: string[];
};

export const experience: Experience[] = [
  {
    id: "agency",
    role: "Co-Founder",
    org: agencyName,
    period: "Current",
    type: "Current",
    clients: ["Lux", "Lifebuoy", "Dove"],
    bullets: ["We launched XYZ Agency with a focus on AI-generated reels. Our work started with Lux, Lifebuoy and Dove. Each brand has its own voice, so we shape the concept, visuals and edit around the brand behind each reel."],
  },
  {
    id: "bizlearner",
    role: "Marketing",
    org: "BizLearner",
    context: "Supporting Unilever Pureit → A. O. Smith Pureit · Water & Air Wellness / Home Care",
    period: "Aug 2024 – Jun 2026",
    type: "Part-time",
    clients: ["Unilever", "Pureit", "A. O. Smith"],
    bullets: ["I joined Unilever as a BizLearner and was assigned to Pureit. I started with audit work, competitor research in Bangladesh and campaign planning. Six months in, A. O. Smith acquired Pureit, and I took on a new challenge with the brand team. We had to carry the new company branding across everything from packaging and product manuals to in-store displays and online listings.", "Then I was handed the Sri Lanka rollout materials. People say pressure is a privilege. For me, it meant delivering materials in Sinhala and Tamil, two languages I didn’t speak. I got both versions ready for the rollout. The work taught me how much care it takes to keep a brand consistent while adapting it for another market.", "Alongside the transition, I worked with the sales team, helped refresh in-store materials and supported the launches of Marina, Wave and Ultima Pro. For Ultima Pro, I helped build the prelaunch materials from scratch. After the handover, I also supported A. O. Smith’s HR team with internal event planning.", "The transition covered 7+ touchpoints across Bangladesh and Sri Lanka; Sri Lanka was localisation, not competitor research. Pureit kept its identity. The team developed 300+ marketing assets across the three launches.", "Collaborative campaigns and e-commerce work with brand, media and agency teams contributed to 6.5× digital sales growth."],
  },
  {
    id: "legend",
    role: "Marketing Officer",
    org: "Legend International School",
    period: "Oct – Nov 2024",
    type: "Contract",
    bullets: ["A highlight of my time at Legend was working with the Russian Embassy to launch and promote a special event at the school. Alongside that project, I planned and ran promotions to help more people learn about the school.", "I worked with the administration to give the school a consistent visual identity across everything from student ID cards and certificates to brochures, banners and event backdrops. It taught me that people get to know an institution through the things they see every day as much as through its biggest events."],
  },
  {
    id: "x-agency",
    role: "Junior Engagement Officer",
    org: "X Integrated Marketing Agency",
    period: "Oct 2023 – Oct 2024",
    type: "Part-time",
    clients: ["Upay", "City Bank", "IDLC", "Break Station", "Petal"],
    context: "On-site · under executive supervision",
    bullets: ["I handled social media queries for five clients: Upay, City Bank, IDLC, Break Station and Petal. The goal was to respond in under two minutes. I checked the details before replying, followed up when a question needed more work, and maintained a 90% on-time response rate.", "I also helped research recurring customer issues and used feedback from client meetings to improve our replies. That work taught me to pay attention when the same question kept coming up. Sometimes the reply was fine, but the brand’s message needed to be clearer. I also contributed ideas to a separate Banglalink tagline brief."],
  },
];

export type AgencyBrand = { id: string; brand: string; tagline: string; description: string; thumbnail?: string; video?: string };
export const agencyBrands: AgencyBrand[] = [
  { id: "lux", brand: "Lux", tagline: "Short-form creative", description: "AI-generated reels for Lux, shaped around the brand’s voice." },
  { id: "lifebuoy", brand: "Lifebuoy", tagline: "Short-form creative", description: "AI-generated reels for Lifebuoy, shaped around the brand’s voice." },
  { id: "dove", brand: "Dove", tagline: "Short-form creative", description: "AI-generated reels for Dove, shaped around the brand’s voice." },
];

export type Award = { id: string; rank: string; title: string; organizer: string; year: string; focus: string; detail: string; scale?: string; images: string[]; link?: string; team?: string; pendingImages?: string[]; caseBrands?: string[]; captions?: string[] };
export type AwardCaseStudy = { title: string; color: string; accent: string; description: string; metrics: { value: string; label: string }[]; highlights: { title: string; body: string }[]; skills: string[]; note?: string };

const awardCaseStudies: Record<string, AwardCaseStudy> = {
  "nexus": {
    "title": "NCC Star — Reimagining Youth Banking",
    "color": "#24499c",
    "accent": "#79ccff",
    "description": "Co-developed a digital-first youth banking strategy for NCC Bank, transforming traditional banking into an accessible and lifestyle-oriented experience for young consumers.",
    "metrics": [
      {
        "value": "73",
        "label": "Young consumers consulted"
      },
      {
        "value": "27",
        "label": "Participants tested the interface"
      },
      {
        "value": "25",
        "label": "Preferred the redesigned experience"
      }
    ],
    "highlights": [
      {
        "title": "Research & validation",
        "body": "Conducted surveys, focus groups and direct conversations with 73 young people. Of 27 participants who tested the proposed interface, 25 preferred it."
      },
      {
        "title": "Product experience",
        "body": "Designed simplified transactions, digital onboarding, student financing, tuition payments, split payments, savings and personalized rewards."
      },
      {
        "title": "Go-to-market",
        "body": "Developed campus activations, lifestyle partnerships and a phased customer acquisition and retention strategy."
      }
    ],
    "skills": [
      "Consumer Research",
      "Product Strategy",
      "UX Strategy",
      "Go-to-Market Strategy"
    ]
  },
  "hult": {
    "title": "CupKhai — Sustainable Edible Packaging",
    "color": "#176c54",
    "accent": "#8af0bf",
    "description": "As part of Team Marketman, co-developed a sustainable business model for affordable edible beverage packaging, combining environmental responsibility with commercial feasibility.",
    "metrics": [
      {
        "value": "11 / 12",
        "label": "Tea stall owners expressed interest"
      },
      {
        "value": "42–45%",
        "label": "Projected gross margin"
      },
      {
        "value": "5 years",
        "label": "Business expansion roadmap"
      }
    ],
    "highlights": [
      {
        "title": "Market validation",
        "body": "Conducted primary research with potential consumers and business owners to assess demand for affordable edible beverage packaging."
      },
      {
        "title": "Product & operations",
        "body": "Developed product variations, pricing, manufacturing feasibility and supply chain considerations."
      },
      {
        "title": "Commercial strategy",
        "body": "Created a B2B acquisition strategy for cafés, universities and corporate events, modelled projected margins and planned five-year expansion."
      }
    ],
    "skills": [
      "Business Modelling",
      "Financial Planning",
      "Sustainable Innovation",
      "B2B Strategy"
    ]
  },
  "bizmetrics": {
    "title": "JUST MEN — Building a Male Grooming Ecosystem",
    "color": "#174b73",
    "accent": "#65e1dc",
    "description": "Co-developed a technology-enabled male grooming brand under Naturon by identifying unmet consumer needs and translating them into product innovation, personalized digital experiences and an integrated marketing strategy.",
    "metrics": [
      {
        "value": "67",
        "label": "Men consulted"
      },
      {
        "value": "81%",
        "label": "Preferred convenient solutions"
      },
      {
        "value": "2",
        "label": "Core product concepts"
      }
    ],
    "highlights": [
      {
        "title": "Consumer insight",
        "body": "Research identified a need for simple, effective grooming and instant refreshment outside the home."
      },
      {
        "title": "Product innovation",
        "body": "Proposed an all-in-one face wash and portable waterless face spray, with refill options, packaging and pricing strategy."
      },
      {
        "title": "Digital experience",
        "body": "Developed an AI-powered skin analysis and personalized progress-tracking concept to encourage consistent routines."
      },
      {
        "title": "Integrated launch",
        "body": "Designed consumer touchpoints across campuses, gyms, offices, salons and transit locations, alongside retail distribution and retention plans."
      },
      {
        "title": "Commercial feasibility",
        "body": "Modelled financial feasibility and a phased roadmap for long-term category expansion."
      }
    ],
    "skills": [
      "FMCG Innovation",
      "Brand Development",
      "AI Integration",
      "Consumer Psychology",
      "Integrated Marketing"
    ]
  },
  "admaker": {
    "title": "EBL Skybanking — Money That Moves With You",
    "color": "#184b9f",
    "accent": "#87caff",
    "description": "Co-developed a consumer-centric digital banking transformation strategy for EBL Skybanking, repositioning banking from a necessity-driven service into an everyday financial companion.",
    "metrics": [
      {
        "value": "64",
        "label": "Research participants"
      },
      {
        "value": "5",
        "label": "Product innovation pillars"
      },
      {
        "value": "৳18 Cr",
        "label": "Proposed campaign budget"
      },
      {
        "value": "300k",
        "label": "Projected acquired users"
      }
    ],
    "highlights": [
      {
        "title": "Behavioral barriers",
        "body": "Consulted 52 app users and 12 potential customers to understand mobile banking adoption and everyday payment habits."
      },
      {
        "title": "Product experience",
        "body": "Proposed AI-assisted financial management, NFC payments, group savings, accessibility features and simplified account services."
      },
      {
        "title": "360-degree communication",
        "body": "Developed a communication strategy across digital, outdoor, campus and in-app channels."
      },
      {
        "title": "Growth roadmap",
        "body": "Designed a two-year acquisition and retention strategy with a modelled target of 300,000 acquired users."
      }
    ],
    "skills": [
      "Digital Transformation",
      "Customer Experience",
      "Integrated Communication",
      "Marketing Analytics"
    ]
  },
  "marxcellence": {
    "title": "Dhaka Bank Spark — Follow Your Spark",
    "color": "#6939a4",
    "accent": "#e2b1ff",
    "description": "Co-developed a youth-focused brand repositioning and customer journey strategy for Dhaka Bank’s Spark prepaid card, addressing awareness barriers, complicated onboarding and low habitual usage.",
    "metrics": [
      {
        "value": "61",
        "label": "Young consumers consulted"
      },
      {
        "value": "83%",
        "label": "Unaware of Spark in survey"
      },
      {
        "value": "3 min",
        "label": "Proposed application time"
      },
      {
        "value": "৳25 lakh",
        "label": "Proposed campaign budget"
      }
    ],
    "highlights": [
      {
        "title": "Repositioning",
        "body": "Developed a distinct youth-oriented brand identity and benefit-led communication."
      },
      {
        "title": "Conversion journey",
        "body": "Proposed a simplified three-document, three-minute application journey, personalized notifications and referral incentives."
      },
      {
        "title": "Campus and digital growth",
        "body": "Designed campus ambassadors, institutional partnerships and a four-month digital campaign."
      },
      {
        "title": "Semifinal — Vatika Naturals",
        "body": "Developed a behavior-change strategy for Vatika’s 20-minute hair-oiling proposition, addressing skepticism through education, product trials, sampling and retail communication."
      }
    ],
    "skills": [
      "Brand Repositioning",
      "Behavioral Marketing",
      "Customer Journey",
      "FMCG Strategy",
      "Digital Marketing"
    ]
  },
  "innovade": {
    "title": "Novoair — From Domestic Strength to Regional Impact",
    "color": "#265b74",
    "accent": "#9be5ff",
    "description": "Co-developed an international market expansion strategy for Novoair, evaluating regional opportunities and balancing market potential, operational feasibility, financial performance and business risk.",
    "metrics": [
      {
        "value": "$86.8M",
        "label": "Projected revenue"
      },
      {
        "value": "$9.5M",
        "label": "Projected EBIT"
      },
      {
        "value": "~11%",
        "label": "Projected operating margin"
      }
    ],
    "highlights": [
      {
        "title": "Market selection",
        "body": "Evaluated Malaysia, Thailand and Sri Lanka using PESTEL, CAGE and OLI frameworks, analyzing tourism, employment, education and medical travel segments."
      },
      {
        "title": "Market entry",
        "body": "Proposed direct expansion into Kuala Lumpur alongside a strategic airline alliance for Bangkok."
      },
      {
        "title": "Financial feasibility",
        "body": "Modelled financial projections, risk mitigation and a three-year expansion roadmap."
      }
    ],
    "skills": [
      "International Business",
      "Market Entry Strategy",
      "Financial Modelling",
      "Risk Analysis"
    ],
    "note": "Based on the verified semifinal submission; the team-authored final was not available for review."
  },
  "brandaid": {
    "title": "ZenFresh — Turning Freshness into a Daily Reset",
    "color": "#8b4a18",
    "accent": "#ffdb91",
    "description": "Co-developed a consumer-driven FMCG growth strategy for ZenFresh toothpaste, repositioning functional freshness into an emotional daily ritual associated with confidence, readiness and new beginnings.",
    "metrics": [
      {
        "value": "58",
        "label": "Research participants"
      },
      {
        "value": "৳2.54 Cr",
        "label": "Proposed marketing investment"
      },
      {
        "value": "5.34x",
        "label": "Projected ROMI"
      }
    ],
    "highlights": [
      {
        "title": "Consumer insight & positioning",
        "body": "Identified gaps in differentiation, consumer recall and retail availability. Proposed the positioning: Others sell freshness. We own a fresh start."
      },
      {
        "title": "SKU strategy",
        "body": "Designed SKU expansion, affordable sachets and portable packaging."
      },
      {
        "title": "Trade strategy",
        "body": "Developed general trade, modern trade and e-commerce distribution, retailer incentives and in-store visibility."
      },
      {
        "title": "Experiential marketing",
        "body": "Proposed mirror placements, campus activations, pop culture partnerships and habit-building initiatives backed by commercial projections."
      }
    ],
    "skills": [
      "FMCG Brand Strategy",
      "Trade Marketing",
      "SKU Planning",
      "Distribution Strategy",
      "Experiential Marketing"
    ]
  }
};

export const awards: Award[] = [
  { id: "bizmetrics", rank: "Champion", title: "BizMetrics 2026", organizer: "Beyond The Metrics / Islamic University of Technology", year: "2026", focus: "GTM for a new product concept", detail: "Could a baby lotion moisturise skin and help protect against mosquitoes? That was the idea we pitched in Round 2, with a DEET-free formula. In the finale, we presented a full plan for bringing a new product concept to market. The competition taught me to ask what makes a product worth choosing, then build a launch plan around that answer.", team: "Arctic Wolves", link: "https://www.linkedin.com/feed/update/urn:li:activity:7421168154850144257/", pendingImages: ["/media/awards/bizmetrics-2026-champion-group-stage.jpg"], images: ["/media/awards/bizmetrics-2026-champion-group-stage.jpg"] },
  { id: "nexus", caseBrands: ["Polar", "NCC Bank"], rank: "Champion", title: "Nexus 2025", organizer: "KUET Business Club", year: "2025", focus: "Strategic cases — Polar & NCC Bank", detail: "We took on briefs for Polar and NCC Bank across three rounds. In the finale, we pitched NCC Star, a digital banking offer designed to make account opening and everyday payments easier for students.", team: "Arctic Wolves", link: "https://www.linkedin.com/feed/update/urn:li:activity:7405617576900325377/", pendingImages: ["/media/awards/nexus-2025-champion-group-stage.jpg"], images: ["/media/awards/nexus-2025-champion-group-stage.jpg"] },
  { id: "hult", rank: "Champion", title: "Hult Prize at NSU 2026", organizer: "NSU YEF", year: "2026", focus: "SDG-aligned concept & full GTM", detail: "We pitched an edible, biodegradable cup as an alternative to single-use cups. As part of Team Marketman, I helped work through what it would take to produce, price and bring the idea to market.", team: "Marketman", pendingImages: ["/media/awards/hult-prize-nsu-2026-champion-group-stage.jpg"], images: ["/media/awards/hult-prize-nsu-2026-champion-group-stage.jpg"] },
  { id: "admaker", caseBrands: ["Maya", "EBL"], rank: "1st Runner-Up", title: "Admaker Bangladesh 2026", organizer: "NSU YES!", year: "2026", focus: "Marketing strategy & OVC — Maya + EBL", detail: "Three rounds took us from trust in Islamic banking to hesitation around facial oils. For Maya, we built the idea around a simpler skincare routine. In the finale, we turned a familiar problem, splitting the bill, into a comedy series and event concept for EBL Sky Banking.", scale: "1000+ teams", team: "Arc Crew", link: "https://www.linkedin.com/feed/update/urn:li:activity:7492578751315116032/", pendingImages: ["/media/awards/admaker-2026-runner-up-solo-award.jpg", "/media/awards/admaker-2026-runner-up-group-stage.jpg"], images: ["/media/awards/admaker-2026-runner-up-solo-award.jpg", "/media/awards/admaker-2026-runner-up-group-stage.jpg"] },
  { id: "marxcellence", caseBrands: ["Vatika", "Dhaka Bank"], rank: "1st Runner-Up", title: "Marxcellence 2026", organizer: "NSU MIBC", year: "2026", focus: "Brand strategy & OVC — Vatika + Dhaka Bank", detail: "We developed brand strategies and online video commercials for Vatika and Dhaka Bank. The work pushed us to turn each strategy into a story that could hold up on screen.", team: "Arc Crew", pendingImages: ["/media/awards/marxcellence-2026-runner-up-solo-stage.jpg", "/media/awards/marxcellence-2026-runner-up-seated-trophy.jpg", "/media/awards/marxcellence-2026-runner-up-group-candid.jpg"], images: ["/media/awards/marxcellence-2026-runner-up-solo-stage.jpg", "/media/awards/marxcellence-2026-runner-up-seated-trophy.jpg", "/media/awards/marxcellence-2026-runner-up-group-candid.jpg"], link: "https://www.linkedin.com/posts/raihanmahin_first-runner-up-marxcellence-two-competitions-activity-7496950896132521984-LnjI" },
  { id: "innovade", caseBrands: ["NOVOAIR", "Yamaha"], rank: "1st Runner-Up", title: "Innovade 2026", organizer: "NSU MIBC", year: "2026", focus: "Airline expansion proposal & Yamaha supply-chain brief", detail: "The semifinal asked how NOVOAIR could enter two new markets. We proposed direct expansion into Malaysia and a partner airline for Thailand. The finale shifted to Yamaha Motor and a different question. How do you keep a global supply chain moving when major shipping routes are disrupted?", team: "Arctic Wolves", pendingImages: ["/media/awards/innovade-2026-runner-up-group.jpg"], images: ["/media/awards/innovade-2026-runner-up-group.jpg"] },
  { id: "brandaid", caseBrands: ["Monno Ceramics", "ZenFresh"], rank: "2nd Runner-Up", title: "BrandAid 2026", organizer: "EWU Business Club", year: "2026", focus: "Repositioning — Monno Ceramics & ZenFresh", detail: "We tackled repositioning briefs for Monno Ceramics and ZenFresh. For the ZenFresh finale, we looked at how younger shoppers choose toothpaste and proposed a plan that connected better shelf visibility with digital and outdoor promotion.", team: "Marketman", pendingImages: ["/media/awards/brandaid-2026-2nd-runner-up-group.jpg"], images: ["/media/awards/brandaid-2026-2nd-runner-up-group.jpg"] },
  { id: "otw", rank: "Finalist", title: "Over the Wall 2025", organizer: "Marico", year: "2025", focus: "Product concept & GTM", detail: "Our team reached the top six in a field of roughly 1,850 teams. We presented a new product concept and a plan for bringing it to market.", scale: "1,850+ teams", team: "Marketman", link: "https://www.linkedin.com/feed/update/urn:li:activity:7287835152670461953/", pendingImages: ["/media/awards/marico-season3-team-presentation.jpg", "/media/awards/marico-season3-final-stage.jpg", "/media/awards/marico-season3-finalists-group.jpg", "/media/awards/marico-season3-marketman-banner.jpg", "/media/awards/marico-season4-season3-finalist-reunion.jpg", "/media/awards/marico-season4-season3-finalist-portrait.jpg"], images: ["/media/awards/marico-season3-team-presentation.jpg", "/media/awards/marico-season3-final-stage.jpg", "/media/awards/marico-season3-finalists-group.jpg", "/media/awards/marico-season3-marketman-banner.jpg", "/media/awards/marico-season4-season3-finalist-reunion.jpg", "/media/awards/marico-season4-season3-finalist-portrait.jpg"], captions: ["Team Marketman presenting its product concept and go-to-market strategy at the Season 3 final.", "Team Marketman on the Season 3 final stage with its presentation visible.", "Season 3 finalists gathered on the Marico Over the Wall stage.", "Team Marketman’s banner at Over the Wall Season 3.", "Season 3 finalists reunited at a Season 4 event beside a display recognizing their Season 3 result.", "Raihan at the Season 4 event beside the Season 3 finalist recognition display; not a Season 4 finalist result."] },
];

export type PureitCase = { id: string; title: string; kind: string; challenge: string; contribution: string; outcome: string; images: string[] };
export const pureitCases: PureitCase[] = [
  { id: "pureit-transition", title: "Pureit Brand Transition", kind: "Brand transition", challenge: "Carrying A. O. Smith’s company branding across Pureit materials while keeping Pureit’s identity.", contribution: pureitStory, outcome: "Brand transition rolled out across 7+ touchpoints (team effort).", images: [] },
];

const BH = profile.behance;
export type CampaignVideo = { title: string; src: string; poster: string; width: number; height: number };
export type CampaignBrand = { brand: string; videos: CampaignVideo[]; stills?: { title: string; src: string; width: number; height: number }[] };
const xyz = (name: string) => `/media/xyz-agency/${name}`;
const reel = (title: string, base: string, height = 1920): CampaignVideo => ({ title, src: xyz(`${base}.mp4`), poster: xyz(`${base}.jpg`), width: 1080, height });
const decemberReel = (title: string, base: string): CampaignVideo => ({ title, src: xyz(`${base}.mp4`), poster: xyz(`${base}.jpg`), width: 720, height: 1280 });
/** XYZ Agency campaign work by brand (owner-supplied files; separate from Music reels). */
export const agencyCampaigns: CampaignBrand[] = [
  { brand: "Lux", videos: [reel("AirDrop", "lux-airdrop"), reel("Airport", "lux-airport"), reel("Truck", "lux-truck"), reel("Crazy", "lux-crazy", 1918)], stills: [{ title: "Puja Special Giveaway", src: xyz("lux-puja-giveaway.jpg"), width: 2048, height: 2048 }, { title: "Skin Care Reminder", src: xyz("Final%20v1.jpg"), width: 4675, height: 5842 }] },
  { brand: "Lifebuoy", videos: [decemberReel("D3 Stump", "lifebuoy-d3-stump-v7"), decemberReel("D3 Trophy", "lifebuoy-d3-trophy-blue-outro"), reel("Puja", "lifebuoy-puja")], stills: [{ title: "Victory Day", src: xyz("lifebuoy-victory-day.webp"), width: 2048, height: 2048 }] },
  { brand: "Dove", videos: [decemberReel("Christmas Creative", "dove-christmas-final"), decemberReel("Captcha Reel", "dove-captcha-v11"), decemberReel("Giveaway Comment Guide", "dove-comment-guide-v16"), decemberReel("Giveaway", "dove-giveaway-4")], stills: [{ title: "Victory Day", src: xyz("dove-victory-day.webp"), width: 1638, height: 2048 }] },
];

export type BehanceWork = { id: string; title: string; type: string; caption: string; url: string; verified: boolean; thumbnail?: string; /** 808px cover of the same Behance artwork (Behance CDN size 808), stored locally. */ full?: string };
export const behanceWorks: BehanceWork[] = [
  { id: "skin", title: "Confidence Breakthrough · Skincare Campaign", caption: "A skincare campaign around confidence.", type: "Campaign", url: "https://www.behance.net/gallery/242883541/Skin-Care-Branding-Confidence-Breakthrough-Campaign", verified: true, thumbnail: "/media/behance/242883541.jpg", full: "/media/behance/hd/242883541.jpg" },
  { id: "berger", title: "Berger Sealer · Billboard", caption: "Outdoor campaign creative for Berger Sealer.", type: "Billboard", url: "https://www.behance.net/gallery/239452045/Billboard-Design-Berger-Sealer-Campaign", verified: true, thumbnail: "/media/behance/239452045.png", full: "/media/behance/hd/239452045.png" },
  { id: "pureit-cat", title: "Pureit · Product Catalogue", caption: "A print catalogue for browsing the Pureit range.", type: "Print", url: "https://www.behance.net/gallery/234564039/Product-Catalogue-Pureit", verified: true, thumbnail: "/media/behance/234564039.jpg", full: "/media/behance/hd/234564039.jpg" },
  { id: "pureit-man", title: "Pureit · Product Manual", caption: "A manual layout for finding product instructions.", type: "Print", url: "https://www.behance.net/gallery/234562973/Product-Manual-Design-Brand-Pureit", verified: true, thumbnail: "/media/behance/234562973.jpg", full: "/media/behance/hd/234562973.jpg" },
  { id: "billboard", title: "Outdoor Advertising · Billboard Design", caption: "Billboard design with information that is clear at a glance.", type: "Billboard", url: "https://www.behance.net/gallery/234553883/Eye-Catching-Billboard-Design-Outdoor-Advertising", verified: true, thumbnail: "/media/behance/234553883.png", full: "/media/behance/hd/234553883.png" },
  { id: "bankcard", title: "Bank Card Branding · Fintech Campaign", caption: "Card branding and a companion online video commercial.", type: "Campaign", url: "https://www.behance.net/gallery/234546863/Bank-Card-Branding-OVC-Creative-Fintech-Campaign", verified: true, thumbnail: "/media/behance/234546863.png", full: "/media/behance/hd/234546863.png" },
  { id: "parachute", title: "Parachute Just for Baby · Packaging", caption: "Packaging design for the Parachute Just for Baby range.", type: "Packaging", url: "https://www.behance.net/gallery/215718967/Parachute-Just-for-Baby-Baby-Care-Brand-Packaging", verified: true, thumbnail: "/media/behance/215718967.png", full: "/media/behance/hd/215718967.png" },
  { id: "letterhead", title: "Letterhead Design", caption: "Letterhead design for branded correspondence.", type: "Stationery", url: "https://www.behance.net/gallery/210532369/Letterhead-Design-Pad", verified: true, thumbnail: "/media/behance/210532369.jpg", full: "/media/behance/hd/210532369.jpg" },
  { id: "promo-video", title: "Brand Promotion · Video", caption: "A promotional video for brand communication.", type: "Video", url: "https://www.behance.net/gallery/186704511/Brand-Promotion-Video", verified: true, thumbnail: "/media/behance/186704511.png", full: "/media/behance/hd/186704511.png" },
  { id: "promo-social", title: "Brand Promotion · Social Post", caption: "Promotion-led creative for social media.", type: "Social", url: "https://www.behance.net/gallery/186372427/Brand-Promotion-Social-Media-Post", verified: true, thumbnail: "/media/behance/186372427.jpg", full: "/media/behance/hd/186372427.jpg" },
  { id: "social", title: "Social Media Post", caption: "A standalone social media design.", type: "Social", url: "https://www.behance.net/gallery/183253499/Social-Media-Post", verified: true, thumbnail: "/media/behance/183253499.jpeg", full: "/media/behance/hd/183253499.jpeg" },
  { id: "social-brand", title: "Brand Identity · Social Post", caption: "A visual identity adapted for social media.", type: "Social", url: "https://www.behance.net/gallery/183014205/Social-Media-Post-Branding", verified: true, thumbnail: "/media/behance/183014205.jpg", full: "/media/behance/hd/183014205.jpg" },
  { id: "oggy", title: "Oggy · Vector Illustration", caption: "A vector illustration built around Oggy’s expressive silhouette.", type: "Illustration", url: "https://www.behance.net/gallery/181839773/Cartoon-Character-Oggy-Vector-Art", verified: true },
  { id: "hattori", title: "Ninja Hattori · Vector Illustration", caption: "A vector illustration focusing on Ninja Hattori’s pose and recognisable details.", type: "Illustration", url: "https://www.behance.net/gallery/181917209/Cartoon-Art-Ninja-Hattori-Vector-Art", verified: true },
  { id: "brochure", title: "Square Tri-Fold Brochure", caption: "A tri-fold brochure that presents information panel by panel.", type: "Print", url: "https://www.behance.net/gallery/181822017/Square-Tri-Fold-Threefold-brochure", verified: true },
];

export const leadership = [
  { id: "mth", role: "Founder & Admin", org: "Music That Heals", period: "2020 – Present", detail: "I founded Music That Heals, a music community that also organizes live events." },
  { id: "yes", role: "General Member", org: "NSU Young Entrepreneurs Society", period: "2022 – 2023", detail: "Supported recruitment brand guidelines and Admaker at NSU Young Entrepreneurs Society." },
  { id: "drmc", role: "Volunteer", org: "DRMC Science Club", period: "2019 – 2020", detail: "Volunteered at the science festival and gaming segment with ~1,000 participants." },
];

export const education = [
  { id: "nsu", degree: "BBA, Marketing (final year)", school: "North South University", period: "2022 – Expected Dec 2026" },
  { id: "drmc", degree: "HSC, Science", school: "Dhaka Residential Model College (DRMC)", period: "2018 – 2020" },
];

export const skills = {
  Strategy: ["Brand strategy", "Go-to-market planning", "Consumer insights", "Market research", "Competitor benchmarking"],
  Execution: ["Product launch support", "Campaign execution", "Retail materials", "Localisation", "Project & vendor coordination"],
  "Client work": ["Customer engagement", "Agency client servicing", "Stakeholder collaboration", "Customer feedback research"],
  "Creative tools": ["Marketing asset design", "Photoshop", "Illustrator", "Canva", "Figma", "Presentation tools", "Website & app interface design"],
};

// Detailed metrics (300+ assets, 6.5x, 7+ touchpoints, 3 launches) live in experience, case studies and the resume.
export const podiums = awards.filter((a) => a.rank !== "Finalist").length;
export const championships = awards.filter((a) => a.rank === "Champion").length;
/** Compact home achievements; recruiter metrics are separate. */
export const highlights = [
  { value: "10+", label: "brands worked with", note: "Owner-supplied summary" },
  { value: String(podiums), label: "national competition podiums", note: "3 champions · 3 first runners-up · 1 second runner-up" },
];
export const recruiter = {
  subtitle: "Brand Marketing & Strategy Professional",
  summary: "Very few people get a front-row seat to a brand acquisition. I had one. I joined Unilever as a BizLearner, assigned to Pureit, and six months in, A. O. Smith acquired the brand.\n\nI helped carry Pureit through the transition while supporting three product launches. For Ultima Pro, I helped build the launch campaign materials from scratch.\n\nBefore Pureit, I managed customer engagement for five clients at X Integrated Marketing Agency. Today, I co-run an independent agency. Across those roles, I’ve worked with 10+ brands while pursuing my Marketing degree at NSU.",
  roles: ["Brand Marketing", "Sales & E-commerce", "Campaign Strategy", "Agency Client Servicing"],
  stats: [{ value: "10+", label: "Brands" }, { value: "7", label: "National Competition Podiums" }, { value: "3", label: "Markets", note: "Bangladesh · India · Sri Lanka" }, { value: "2+ years", label: "Marketing experience" }],
  highlights: ["Supported Pureit’s transition across 7+ touchpoints and three product launches.", "Managed five client accounts at X Integrated Marketing Agency, with a 90% on-time response rate.", "Earned seven national competition podiums."],
};
export const musicPlaylist = {
  title: "YouTube Music Playlist",
  embedUrl: "https://www.youtube.com/embed/hRxyvtvxC9c?list=PLMz3Ghq38K5gnDSoKaOMzWZthOOl0M1Db&index=4&playsinline=1&rel=0",
  url: "https://music.youtube.com/playlist?list=PLMz3Ghq38K5gnDSoKaOMzWZthOOl0M1Db",
};
export type MotivationReel = {
  url: string;
  /** Add only an original file provided for reuse or a verified stable public download. */
  source?: string;
  /** Set only after verifying native playback and permission to reuse the source. */
  sourceVerified?: boolean;
  poster?: string;
};
export const motivationReels: MotivationReel[] = [
  "https://www.instagram.com/reel/DeMQdiPDrIT/",
  "https://www.instagram.com/reel/DfjHOPGuXIo/",
  "https://www.instagram.com/reel/DfJMntJKKb5/",
  "https://www.instagram.com/reel/DfUDCG9Nc5a/",
].map(url => ({ url }));

/** Kept for detailed views (e.g. resume); not shown on the homepage. */
export const stats = [
  { value: "300+", label: "Marketing assets" },
  { value: "3", label: "Launch projects" },
  { value: "7+", label: "Brand touchpoints" },
  { value: "6.5x", label: "Digital sales (team)" },
];

export type ProjectCategory = "★ Flagship" | "Brand Strategy & Transition" | "X Integrated Marketing Agency" | "XYZ Agency" | "Legend International School" | "Campaigns & Creative" | "Community & Leadership" | "Awards & Achievements";
export const projectCategories: ProjectCategory[] = ["★ Flagship", "Brand Strategy & Transition", "X Integrated Marketing Agency", "XYZ Agency", "Legend International School", "Campaigns & Creative", "Community & Leadership"];

export type Project = {
  id: string; title: string; subtitle: string; role?: string;
  challenge?: string; contribution?: string; outcome?: string; summary?: string; caseStudy?: AwardCaseStudy;
  images: string[]; /** Creative artwork: shown uncropped; `artworkFallback` is the known-good smaller file. */ artwork?: boolean; campaigns?: CampaignBrand[]; artworkFallback?: string | undefined; captions?: string[]; metrics?: { value: string; label: string }[]; link?: string; linkLabel?: string; badge?: string;
  /** "Case brands" = competition case subjects (not clients); "Clients"/"Brands" = professional work. */
  brandRow?: { label: string; names: string[] };
  /** Work thumbnail gradient; original images stay in `images`. */
  gradient?: { from: string; to: string; tag: string; star?: boolean };
};

/** Behance works kept on Behance/Files but not shown anywhere in Photos. */
export const photosHiddenWorks = ["oggy", "hattori"];
const behanceProjects = behanceWorks.filter((w) => !photosHiddenWorks.includes(w.id)).map<Project>((w) => ({
  id: `bh-${w.id}`, title: w.title, subtitle: `${w.type} · Behance`, summary: w.caption, images: w.full ? [w.full] : w.thumbnail ? [w.thumbnail] : [], artwork: true, artworkFallback: w.thumbnail, link: w.url,
}));

export const projects: Project[] = [
  ...behanceProjects,
  { id: "surf-excel-victory-day", title: "Surf Excel · Victory Day", subtitle: "Campaign Creative · December 2026", summary: "A Victory Day creative for Surf Excel.", images: [xyz("surf-excel-victory-day.webp")], artwork: true },
  { id: "pureit-transition", title: "Pureit Brand Transition", subtitle: "Marketing BizLearner · Aug 2024–Jun 2026", role: "Part-time Marketing · supporting Pureit", summary: pureitStory, metrics: [{ value: "7+", label: "Touchpoints covered in the transition" }, { value: "2", label: "Markets · Bangladesh and Sri Lanka" }, { value: "3", label: "Product launches supported" }, { value: "300+", label: "Marketing assets developed by the team across three launches" }], images: ["/media/behance/234564039.jpg"], gradient: { from: "#e2483d", to: "#4a1036", tag: "#BrandTransition", star: true }, brandRow: { label: "Pureit transition · through BizLearner", names: ["Unilever", "Pureit", "A. O. Smith"] } },
  ...awards.map<Project>((a) => ({
    id: `award-${a.id}`, title: `${a.title} — ${a.rank}`, subtitle: `${a.organizer} · ${a.year}`, ...(a.team ? { role: `Team ${a.team}` } : {}),
    summary: a.detail, caseStudy: awardCaseStudies[a.id], images: a.images, captions: a.captions ?? a.images.map((_, i) => `${a.title} · ${a.rank}${a.team ? ` · Team ${a.team}` : ""} · Photo ${i + 1}`), badge: a.rank,
    ...(a.caseBrands ? { brandRow: { label: "Case subjects (competition, not clients)", names: a.caseBrands } } : {}),
    ...(a.link ? { link: a.link, linkLabel: "Read the LinkedIn post" } : {}),
  })),
  { id: "agency", title: agencyName, subtitle: "Co-Founder", role: "Co-Founder", summary: agencyStory, images: [], gradient: { from: "#ff6b00", to: "#4a1200", tag: "#IndependentAgency" }, campaigns: agencyCampaigns, brandRow: { label: "Current brands", names: agencyBrands.map((b) => b.brand) } },
  ...agencyBrands.map<Project>((b) => ({ id: `agency-${b.id}`, title: b.brand, subtitle: b.tagline, role: "Co-Founder", summary: b.description, images: b.thumbnail ? [b.thumbnail] : [] })),
  { id: "x-agency", title: "X Integrated Marketing Agency", subtitle: "Junior Engagement Officer · Oct 2023–Oct 2024", role: "Junior Engagement Officer", metrics: [{ value: "Under 2 minutes", label: "Response target" }, { value: "90%", label: "On-time response rate" }, { value: "5", label: "Client accounts" }], summary: xAgencyStory, images: [], gradient: { from: "#2478e8", to: "#11264d", tag: "#ClientServicing" }, brandRow: { label: "Client accounts", names: ["Upay", "City Bank", "IDLC", "Break Station", "Petal"] } },
  { id: "legend", title: "Legend International School", subtitle: "Marketing Officer · Oct–Nov 2024 · Contract", role: "Marketing Officer (contract)", summary: legendStory, images: [], gradient: { from: "#c9a227", to: "#1b1b1b", tag: "#SchoolMarketing" } },
  { id: "yes", title: "NSU Young Entrepreneurs Society", subtitle: "General Member · 2022 – 2023", role: "General Member", summary: "Supported recruitment brand guidelines and Admaker at NSU Young Entrepreneurs Society.", images: [], gradient: { from: "#00c7be", to: "#063b3a", tag: "#Leadership" } },
];

export type PhotoAlbum = { id: string; title: string; ids: string[] };
export type PhotoRoot = { id: ProjectCategory; ids?: string[]; albums?: PhotoAlbum[]; cover?: string; coverStyle?: "flagship" | "transition"; gradient?: Gradient };
export type Gradient = { from: string; to: string; tag: string; star?: boolean };
/** Single source of truth for the Photos hierarchy (desktop + phone). */
export const photoRoots: PhotoRoot[] = [
  { id: "★ Flagship", ids: ["pureit-transition", "x-agency"], gradient: { from: "#e2483d", to: "#4a1036", tag: "#Flagship", star: true } },
  { id: "Brand Strategy & Transition", ids: ["pureit-transition"], gradient: { from: "#ff2d55", to: "#1b0b3a", tag: "#BrandTransition" } },
  { id: "X Integrated Marketing Agency", ids: ["x-agency"], gradient: { from: "#2478e8", to: "#11264d", tag: "#ClientServicing" } },
  { id: "XYZ Agency", ids: ["agency"], gradient: { from: "#ff6b00", to: "#4a1200", tag: "#IndependentAgency" } },
  { id: "Legend International School", ids: ["legend"], gradient: { from: "#c9a227", to: "#1b1b1b", tag: "#SchoolMarketing" } },
  { id: "Campaigns & Creative", gradient: { from: "#00a651", to: "#05351c", tag: "#Campaigns" }, albums: [
    { id: "campaigns", title: "Curated", ids: ["surf-excel-victory-day", "bh-skin", "bh-bankcard", "bh-promo-video", "bh-promo-social", "bh-social", "bh-social-brand"] },
    { id: "berger", title: "Outdoor", ids: ["bh-berger", "bh-billboard"] },
    { id: "pureit", title: "Pureit", ids: ["bh-pureit-cat", "bh-pureit-man"] },
    { id: "packaging", title: "Packaging", ids: ["bh-parachute"] },
    { id: "print", title: "Print Materials", ids: ["bh-letterhead", "bh-brochure"] },
  ] },
  { id: "Community & Leadership", ids: ["yes"], gradient: { from: "#00c7be", to: "#063b3a", tag: "#Leadership" } },
  { id: "Awards & Achievements", ids: awards.map(a => `award-${a.id}`) },
];
/** Old OS links continue to resolve without mixing achievements into work. */
export function resolvePhotoCategory(value: string): ProjectCategory {
  const aliases: Record<string, ProjectCategory> = { Featured: "★ Flagship", "Product Launches": "Brand Strategy & Transition", "Pureit & GTM": "Brand Strategy & Transition", "Brand Design": "Campaigns & Creative", Competitions: "Awards & Achievements", "Independent Agency": "XYZ Agency", "Co-Founder · Independent Agency": "XYZ Agency", "Brands": "XYZ Agency", "More Work": "X Integrated Marketing Agency", "Client Engagement": "X Integrated Marketing Agency", "Agency & Client Work": "X Integrated Marketing Agency" };
  return aliases[value] ?? projectCategories.find(c => c === value) ?? (value === "Awards & Achievements" ? value : "★ Flagship");
}
export const workRoots = photoRoots.filter(r => r.id !== "Awards & Achievements");
export const workProjects = projects.filter(p => !p.id.startsWith("award-"));
export const projectById = (id: string) => projects.find((p) => p.id === id);
export const albumItems = (ids: string[]) => ids.map(projectById).filter((p): p is Project => !!p);
export const rootIds = (r: PhotoRoot) => r.ids ?? (r.albums ?? []).flatMap((a) => a.ids);
export function findAlbum(id: string): { root: ProjectCategory; album: PhotoAlbum } | undefined {
  if (id === "other") id = "print";
  if (id === "agency") return { root: "X Integrated Marketing Agency", album: { id, title: "X Integrated Marketing Agency", ids: ["x-agency"] } };
  return photoRoots.flatMap((root) => (root.albums ?? []).map((album) => ({ root: root.id, album }))).find((entry) => entry.album.id === id);
}
/** First real image in an album (used as its cover). */
export const albumCover = (ids: string[]) => albumItems(ids).flatMap((p) => p.images)[0];

export type Note = { id: string; title: string; date: string; body: string };
export const notes: Note[] = [
  { id: "about", title: "Hi, I'm Mahin 👋", date: "Nov 2026", body: `# Hi, I'm Mahin 👋
${profile.headline} · ${profile.location}

Very few people get a front-row seat to a brand acquisition. I had one. I joined Unilever as a BizLearner, assigned to Pureit, and six months in, A. O. Smith acquired the brand.

I didn’t speak Sinhala or Tamil. Then I was asked to prepare Pureit’s rollout materials in both. I got both versions ready for Sri Lanka.

I helped carry Pureit through the transition and supported three product launches. For Ultima Pro, I helped build the launch materials from scratch.

Before Pureit, I managed customer engagement for five clients at X Integrated Marketing Agency. Today, I co-run an independent agency. In total, I’ve worked with 10+ brands while studying Marketing at NSU.

## At a glance
- 10+ brands worked with across FMCG, consumer durables and fintech
- Three markets: Bangladesh, India and Sri Lanka
- Seven national podiums and Marico top six

## Contact
Want to talk about a role, a project or something you saw here? Reach me by email or on LinkedIn.

- [Email](mailto:${profile.email})
- [Behance](${profile.behance})
- [LinkedIn](${profile.linkedin})
- [Open Photos](app:photos)` },
  { id: "now", title: "Currently: Co-Founder at XYZ Agency", date: "Nov 2026", body: `# Co-Founder — ${agencyName}
${agencyStory}` },
  { id: "pureit", title: "Pureit Brand Transition", date: "Jun 2026", body: `# Pureit (via BizLearner) · Aug 2024 – Jun 2026
${pureitStory}` },
  { id: "skills", title: "Core Skills", date: "Nov 2026", body: `# Skills\n${Object.entries(skills).map(([k, v]) => `## ${k}\n${v.map((s) => `- ${s}`).join("\n")}`).join("\n\n")}` },
  { id: "awards", title: "Competitions & awards", date: "2026", body: `# 7 podiums + 1 Marico finalist\n${awards.map((a) => `- ${a.rank} — ${a.title} (${a.organizer}): ${a.focus}${a.scale ? `, ${a.scale}` : ""}`).join("\n")}` },
  { id: "community", title: "Community & leadership", date: "2026", body: `# Leadership\n${leadership.map((l) => `- ${l.role}, ${l.org} (${l.period}) — ${l.detail}`).join("\n")}` },
  { id: "insights", title: "Marketing Insights: Airtel → Cirkle", date: "2026", body: `# Marketing Insights\nMy LinkedIn take on the Airtel → Cirkle rebrand and what it means for long-term brand identity. Personal commentary, not a campaign I worked on.\n\n- [My LinkedIn profile](${profile.linkedin})` },
  { id: "education", title: "Education", date: "2026", body: `# Education\n${education.map((e) => `- ${e.degree} — ${e.school}, ${e.period}`).join("\n")}` },
  { id: "experience", title: "Where I’ve Worked", date: "2026", body: `# Experience\n${experience.map((e) => `## ${e.role} — ${e.org}\n${e.period} · ${e.type}\n${e.bullets.map((b) => `- ${b}`).join("\n")}`).join("\n\n")}` },
  { id: "launches", title: "Pureit Product Launches", date: "Jun 2026", body: "# Pureit Product Launches\nMarina, Wave and Ultima Pro: 300+ marketing assets developed by the team across the three launches. For Ultima Pro, I helped build the prelaunch materials from scratch." },
  { id: "x-accounts", title: "X Integrated Marketing Agency Accounts", date: "Oct 2024", body: `# X Integrated Marketing Agency Accounts\n${experience.find(e => e.id === "x-agency")?.bullets.join("\n\n")}` },
  { id: "website", title: "About This Site", date: "Nov 2026", body: "# About This Site\nPhotos holds my work and competition stories. Notes shares career context and personal commentary. Files brings projects and the résumé together. Mahin OS is inspired by desktop and phone interfaces and is not affiliated with Apple." },
];

export const qa = [
  { q: "What do you do?", a: `I'm a brand marketing & strategy professional. ${profile.bio}` },
  { q: "What are you working on now?", a: agencyStory },
  { q: "Tell me about Pureit", a: experience.find(e => e.id === "bizlearner")?.bullets.join(" ") ?? "" },
  { q: "X Integrated Marketing Agency work?", a: (experience.find(e => e.id === "x-agency")?.bullets.join(" ") ?? "") + " I also did a short marketing contract at Legend International School." },
  { q: "Competition wins?", a: "Seven podiums: champion at BizMetrics 2026, Nexus 2025 and Hult Prize at NSU 2026; 1st runner-up at Admaker Bangladesh, Marxcellence and Innovade 2026; 2nd runner-up at BrandAid 2026. I was also a finalist at Marico's Over the Wall 2025." },
  { q: "Your skills?", a: "GTM and launches, strategy, research, competitor benchmarking, consumer insights, campaign execution, agency client servicing, asset design (Photoshop, Illustrator, Canva, Figma) and stakeholder management." },
  { q: "Education?", a: "Final-year BBA in Marketing at North South University, expected December 2026. HSC Science from DRMC." },
  { q: "How can I reach you?", a: `Want to talk about a role, a project or something you saw here? Reach me by email or on LinkedIn. Email: ${profile.email}. LinkedIn: ${profile.linkedin}` },
];

/** Single-case collections that open their story directly instead of a redundant one-item grid. */
export const directCollectionProject: Partial<Record<ProjectCategory, string>> = {
  "XYZ Agency": "agency",
  "Brand Strategy & Transition": "pureit-transition",
  "X Integrated Marketing Agency": "x-agency",
  "Legend International School": "legend",
  "Community & Leadership": "yes",
};

/** Messages copy is independent of the approved long-form profile/Notes bios. */
export const messageThreads = [
  { id: "personal", name: profile.shortName, preview: "A quick introduction and the best way to reach me.", pinned: true, initials: "RM", welcome: ["Hi, I’m Raihan 👋", "I work in brand marketing and strategy. Ask me about my work, or get in touch."], prompts: ["Quick intro", "What are you working on now?", "View résumé", "Get in touch"] },
  { id: "recruiters", name: "Recruiters & Hiring", preview: "My experience, the roles I’m a fit for, and my résumé.", pinned: true, initials: "RH", welcome: ["Hi! Thanks for stopping by 👋", "If you’re hiring for brand marketing or campaign strategy, here’s a quick way to get to know my work."], prompts: ["Quick intro", "What did you do at Pureit?", "View résumé", "Get in touch"] },
  { id: "pureit", name: "Pureit Brand Transition", preview: "What I worked on as Pureit moved from Unilever to A. O. Smith.", pinned: false, initials: "P", welcome: ["What changes when a brand gets a new owner?", "As a BizLearner, I helped roll out Pureit’s new company branding after A. O. Smith acquired it from Unilever."], prompts: ["What did you do at Pureit?", "Which launches?", "What did you do in Sri Lanka?"] },
  { id: "xyz", name: agencyName, preview: "A look at the reels we’re creating for Lux and Lifebuoy.", pinned: false, initials: "XYZ", welcome: ["I co-run XYZ Agency. We’re creating AI-generated reels shaped around each brand’s voice."], prompts: ["What are you creating?", "Show Lux reels", "Show Lifebuoy reels"] },
  { id: "x-integrated", name: "X Integrated Marketing Agency", preview: "What I learned handling customer queries across five client accounts.", pinned: false, initials: "X", welcome: ["At X Integrated, I handled customer queries across five client accounts. It taught me to listen closely and check the details before replying."], prompts: ["Which client accounts?", "How did you handle queries?", "What did you learn?"] },
  { id: "competitions", name: "Case Competitions", preview: "The briefs we tackled and the ideas we pitched.", pinned: false, initials: "CC", welcome: ["My teams earned seven national podiums, plus a Marico finalist finish. We tackled brand challenges and pitched our ideas to the judges."], prompts: ["Competition wins?", "What did you pitch at Admaker?", "Tell me about Marico", "Explore competition stories"] },
] as const;
export const messageCopy = {
  intro: "I’m a Brand Marketing & Strategy Professional based in Dhaka. I’ve worked across brand transitions, product launches and customer engagement. Today, I co-run XYZ Agency.",
  pureit: "Pureit had a new owner, and customers needed to see the same branding wherever they found it. I helped roll out the change across 7+ touchpoints in Bangladesh and Sri Lanka, from packaging to online listings.",
  launches: "Ultima Pro started with a blank page. I helped build its prelaunch materials from scratch and also supported the Marina and Wave launches. Our team created 300+ assets across the three launches.",
  sriLanka: "I had to prepare rollout materials in Sinhala and Tamil, two languages I didn’t speak. I got both versions ready for Sri Lanka.",
  xQueries: "A quick reply is only useful if it’s right. I checked the details and followed up when needed. Our target was under two minutes, and I maintained a 90% on-time response rate.",
  xLearning: "The same customer questions kept coming up. I used those patterns and feedback from client meetings to improve our replies and spot where the brand’s message needed to be clearer.",
  xyz: "I co-run XYZ Agency, where we create AI-generated reels for Lux, Lifebuoy and Dove. We shape the concept, visuals and edit around each brand’s voice.",
  admaker: "Splitting the bill gave us the idea for our EBL Sky Banking finale pitch: a Split & Collect comedy series and an event balloon activation. With Arc Crew, I finished first runner-up at Admaker Bangladesh 2026.",
  marico: "With Team Marketman, I reached the top six out of roughly 1,850 teams at Marico’s Over the Wall 2025. We pitched a new product concept and a plan for bringing it to market.",
};
