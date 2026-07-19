import { Service, WhyValue, ProcessStep, Statistic, TeamMember, Testimonial, FAQItem } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "buying",
    title: "Property Buying Assistance",
    description: "End-to-end guidance to help you find and acquire the perfect luxury or investment property seamlessly.",
    longDescription: "Our premium buyer's service is designed for selective clients seeking outstanding residential or commercial properties. We manage the entire acquisition lifecycle, from defining your requirements and sourcing off-market opportunities to negotiating the best terms and completing legal verification.",
    benefits: [
      "Access to private, off-market premier listings",
      "Rigorous physical and structural pre-purchase checks",
      "Strategic pricing analysis to ensure value",
      "Complete representation at the negotiating table"
    ],
    icon: "Home"
  },
  {
    id: "selling",
    title: "Property Selling Assistance",
    description: "Maximizing your property's value through elite corporate presentation, pricing strategies, and tailored marketing.",
    longDescription: "Selling a high-value asset demands bespoke representation. We curate outstanding presentation packages, leverage our extensive network of high-net-worth investors, and utilize targeted premium marketing channels to secure highly competitive offers quickly.",
    benefits: [
      "Professional architectural staging and media packages",
      "Direct outreach to qualified domestic and global buyers",
      "Comprehensive market analyses for competitive pricing",
      "Full-service closing and transaction management"
    ],
    icon: "TrendingUp"
  },
  {
    id: "investment",
    title: "Property Investment Consulting",
    description: "Data-backed strategic portfolio analysis to maximize yield, optimize tax implications, and secure capital growth.",
    longDescription: "Real estate investment requires deep analytical foresight. We conduct rigorous market viability research, cash flow modeling, capital growth projections, and risk analysis to structure portfolios that deliver sustainable multi-generational wealth.",
    benefits: [
      "Custom investment strategy maps aligned with your risk tolerance",
      "In-depth yields, internal rate of return (IRR), and tax evaluations",
      "Emerging micro-market identification and timing analysis",
      "Diversification planning across residential and commercial sectors"
    ],
    icon: "Briefcase"
  },
  {
    id: "valuation",
    title: "Property Valuation",
    description: "Accurate, impartial, and highly-detailed market valuation reports backed by real-time analytics and historic data.",
    longDescription: "Our professional valuation service provides precise, certified estimates of property value for individual transactions, litigation support, tax assessments, or financial reporting. We integrate historic pricing data with modern market trend indicators.",
    benefits: [
      "Comprehensive comparative market analyses (CMA)",
      "Certified valuation reports recognized by major financial institutions",
      "Advanced predictive model analysis of localized market shifts",
      "Breakdowns of land values versus structural improvements"
    ],
    icon: "SearchCode"
  },
  {
    id: "management",
    title: "Property Management",
    description: "Full-cycle management of your premium properties to safeguard asset value and guarantee trouble-free rental income.",
    longDescription: "Protect and elevate your real estate assets without the daily operational stress. Fyonder handles tenant sourcing, high-standard maintenance, rent collections, and regular architectural compliance inspections with absolute transparency.",
    benefits: [
      "Rigorous, background-checked tenant onboarding",
      "24/7 dedicated maintenance emergency support",
      "Digital owner dashboard with real-time financial reporting",
      "Regular asset inspections and preventative care schedules"
    ],
    icon: "ShieldAlert"
  },
  {
    id: "commercial",
    title: "Commercial Real Estate",
    description: "Expert consulting and deal-making for office buildings, retail storefronts, industrial zones, and corporate logistics hubs.",
    longDescription: "Commercial transactions involve complex lease terms, zoning regulations, and financial matrices. We offer expert guidance to corporations, tenants, and developers, helping align physical footprints with operational and strategic targets.",
    benefits: [
      "Comprehensive retail, industrial, and office space selection",
      "Complex lease negotiation and capitalization rate analysis",
      "Demographic analysis and traffic pattern studies",
      "Corporate relocation logistics consulting"
    ],
    icon: "Building2"
  },
  {
    id: "residential",
    title: "Residential Real Estate",
    description: "Personalized service to secure elegant luxury estates, modern penthouses, and spacious family homes of distinction.",
    longDescription: "A home is more than an asset; it's the center of your lifestyle. Our dedicated residential specialists take the time to understand your unique family routine, aesthetic tastes, and schooling or community preferences to find a home that fits flawlessly.",
    benefits: [
      "Curated matches in premier residential communities",
      "Neighborhood life-quality and local school district audits",
      "Personalized, private viewing itineraries",
      "Tailored lifestyle integration and onboarding support"
    ],
    icon: "Building"
  },
  {
    id: "rental",
    title: "Rental Consultation",
    description: "Advising corporate relocations and individual clients on securing premium rental terms in elite locations.",
    longDescription: "Navigate the competitive premium rental market with confidence. We advise on rental valuations, lease agreements, tenant rights, and corporate relocation packages to secure outstanding living spaces with highly favorable tenant-aligned lease structures.",
    benefits: [
      "Corporate executive housing curation and placement",
      "Expert review of complex lease covenants and security deposits",
      "Exclusive access to high-end managed residential properties",
      "Frictionless negotiation for early-termination or option clauses"
    ],
    icon: "KeyRound"
  },
  {
    id: "legal",
    title: "Legal Documentation Support",
    description: "Expert legal guidance, title deed verification, and structured contract drafting for absolute safety.",
    longDescription: "A secure real estate transaction relies on flawless legal construction. Our specialized legal document partners carefully verify titles, resolve encumbrances, draft purchase agreements, and ensure total compliance with local state regulations.",
    benefits: [
      "Thorough historical title search and deed verification",
      "Custom drafting of escrow agreements and disclosures",
      "Cross-border transaction and tax-residency advisory",
      "Full representation at the land registry or notary offices"
    ],
    icon: "FileCheck2"
  },
  {
    id: "mortgage",
    title: "Mortgage Assistance",
    description: "Connecting you with premium banking networks to secure competitive interest rates and flexible loan structures.",
    longDescription: "We assist in navigating the complex mortgage landscape. By analyzing your financial profile, we connect you with elite lenders to secure customized financing plans, pre-approvals, refinances, and advantageous debt parameters.",
    benefits: [
      "Direct relationships with private bank underwriting officers",
      "Comparison tables of fixed, variable, and structured loans",
      "Pre-qualification support to accelerate acquisition speed",
      "Advisory on tax-deductible interest structuring"
    ],
    icon: "CreditCard"
  }
];

export const WHY_CHOOSE_DATA: WhyValue[] = [
  {
    id: "experts",
    title: "Trusted Experts",
    description: "Our licensed advisors possess a track record of handling high-value real estate transactions with meticulous attention to detail.",
    icon: "Award"
  },
  {
    id: "transparent",
    title: "Transparent Process",
    description: "No hidden agendas or confusing terminology. We provide clear, straightforward fee layouts and comprehensive updates at every step.",
    icon: "Eye"
  },
  {
    id: "market",
    title: "Market Knowledge",
    description: "We utilize predictive analytics, historic databases, and localized trends to offer sound, forward-looking strategic advice.",
    icon: "BarChart3"
  },
  {
    id: "personalized",
    title: "Personalized Service",
    description: "We treat your objectives as our own. We craft tailored action plans that match your exact financial timeline and lifestyle needs.",
    icon: "UserCheck"
  },
  {
    id: "communication",
    title: "Fast Communication",
    description: "Real estate moves quickly. Our clients enjoy direct access to senior leadership with rapid callbacks and continuous updates.",
    icon: "MessageSquareText"
  },
  {
    id: "secure",
    title: "Secure Transactions",
    description: "We work with top-tier escrow companies and respected legal specialists to guarantee that your assets and data are fully protected.",
    icon: "ShieldCheck"
  }
];

export const PROCESS_STEPS_DATA: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Consultation",
    description: "We begin with a personalized session to analyze your portfolio, criteria, financial goals, and timelines.",
    details: "In this opening stage, we deep-dive into your objectives. Whether you are seeking a primary residence, a commercial hub, or looking to maximize rental yield, we define critical indicators, budget guardrails, and outline initial strategic models.",
    icon: "MessagesSquare"
  },
  {
    stepNumber: 2,
    title: "Property Planning",
    description: "Our advisors compile a custom property planning blueprint, locating ideal avenues and market fits.",
    details: "We synthesize current market research to present custom opportunities. Rather than generic listings, you receive private proposals, viability analyses, cash flow forecasts, and structural summaries carefully tailored to your expectations.",
    icon: "Map"
  },
  {
    stepNumber: 3,
    title: "Documentation & Guidance",
    description: "We lead the complex legal checks, title inspections, and compile all necessary transaction disclosures.",
    details: "Safety is our priority. We handle the heavy lifting: coordinate structural surveys, run deed searches, verify registry records, and prepare compliant contracts. We guide you through the local legal codes so you move forward with absolute security.",
    icon: "FileText"
  },
  {
    stepNumber: 4,
    title: "Successful Deal",
    description: "With all terms negotiated and verified, we complete the escrow transfer and deliver your finalized deed.",
    details: "The culmination of our process. We manage the final transfer of funds, secure notary verification, coordinate keys and deeds handover, and provide post-acquisition onboarding. Welcome to your next successful milestone.",
    icon: "Sparkles"
  }
];

export const STATISTICS_DATA: Statistic[] = [
  {
    id: "deals",
    value: "500+",
    numericValue: 500,
    suffix: "+",
    label: "Successful Deals",
    description: "Represented clients in high-value premium acquisitions and sales."
  },
  {
    id: "clients",
    value: "300+",
    numericValue: 300,
    suffix: "+",
    label: "Happy Clients",
    description: "Long-term relationships with individuals and corporate portfolios."
  },
  {
    id: "experience",
    value: "10+",
    numericValue: 10,
    suffix: "+",
    label: "Years Experience",
    description: "Navigating diverse cycles of the premium real estate landscape."
  },
  {
    id: "satisfaction",
    value: "98%",
    numericValue: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Our reputation is anchored in trust, discretion, and expert execution."
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "member1",
    name: "Eleanor Vance",
    position: "Managing Partner & Founder",
    bio: "With over 15 years in luxury real estate, Eleanor coordinates high-net-worth acquisitions and structures multi-sector real estate portfolios with strategic foresight.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=600&q=80",
    email: "e.vance@fyonder.com",
    phone: "+1 (555) 120-4050",
    linkedin: "https://linkedin.com/in/eleanor-vance-fyonder"
  },
  {
    id: "member2",
    name: "Marcus Sterling",
    position: "Senior Investment Advisor",
    bio: "Marcus is an analytical expert specializing in corporate asset restructuring, commercial lease strategies, and yield-focused multifamily development portfolios.",
    photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&h=600&q=80",
    email: "m.sterling@fyonder.com",
    phone: "+1 (555) 120-4060",
    linkedin: "https://linkedin.com/in/marcus-sterling-fyonder"
  },
  {
    id: "member3",
    name: "Clarissa Zhang",
    position: "Head of Legal & Documentation",
    bio: "Clarissa coordinates with escrow, regulatory registries, and financial institutions to ensure every acquisition is legally sound and fully verified.",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&h=600&q=80",
    email: "c.zhang@fyonder.com",
    phone: "+1 (555) 120-4070",
    linkedin: "https://linkedin.com/in/clarissa-zhang-fyonder"
  },
  {
    id: "member4",
    name: "David Vance, CFA",
    position: "Senior Property Valuation Specialist",
    bio: "David uses historical data models and localized predictive variables to deliver certified valuation reports with exceptional analytical precision.",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&h=600&q=80",
    email: "d.vance@fyonder.com",
    phone: "+1 (555) 120-4080",
    linkedin: "https://linkedin.com/in/david-vance-fyonder"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Arthur Pendelton",
    role: "CEO, NexaCorp Global",
    company: "NexaCorp",
    rating: 5,
    feedback: "Fyonder Properties redefined our expectations of what a commercial real estate partnership should be. Marcus secured a superb off-market headquarters location and negotiated leasing covenants that aligned perfectly with our five-year scaling timeline. Exceptional attention to detail.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "t2",
    name: "Dr. Evelyn Ross",
    role: "Private Investor",
    rating: 5,
    feedback: "As a private collector of historic properties, Eleanor's discretion and legal thoroughness were invaluable. Her team managed the complex title checks and localized heritage restrictions with absolute mastery. I will not make an acquisition without Fyonder.",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    id: "t3",
    name: "Jonathan & Sarah Wu",
    role: "Homeowners",
    rating: 5,
    feedback: "Transitioning our family estate was a highly emotional process. Fyonder treated us with profound empathy, staged our property elegantly, and secured multiple qualified cash offers within a fortnight. Their process is completely transparent and professional.",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq1",
    category: "General",
    question: "Is Fyonder Properties a listing platform like Zillow or Redfin?",
    answer: "No. Fyonder Properties is a professional corporate real estate advisory agency. We provide direct, personalized representation, high-level investment analysis, selling strategies, property valuation, legal documentation support, and property management services for private and corporate clients. We do not run public search databases."
  },
  {
    id: "faq2",
    category: "Services",
    question: "How does your 'Property Buying Assistance' help me secure off-market options?",
    answer: "We maintain direct, private channels with institutional land owners, estate liquidators, banking partners, and high-net-worth individuals. When representing you, we actively contact owners of unlisted properties matching your blueprint, ensuring you bypass bidding wars and secure private acquisitions."
  },
  {
    id: "faq3",
    category: "Consulting",
    question: "What does the free booking consultation include?",
    answer: "In your initial 45-minute consultation, a senior advisor reviews your target criteria, budget thresholds, asset requirements, and tax structures. We offer a high-level assessment of localized market viability and map out a prospective acquisition or selling plan with zero immediate obligation."
  },
  {
    id: "faq4",
    category: "Legal & Security",
    question: "How do you ensure transactions are fully secure and legally compliant?",
    answer: "Our internal Head of Legal, in tandem with certified national notary networks, handles extensive property due diligence. We conduct multi-decade title searches, structural audit verification, and construct custom escrow structures to shield client capital until every clause is fully cleared."
  },
  {
    id: "faq5",
    category: "Valuation",
    question: "How is your 'Property Valuation' different from automated estimates?",
    answer: "Automated online estimates look at generic square footage averages. Our valuation specialists perform structured comparative market analyses, analyze zoning changes, local transit plans, micro-market pricing trajectories, structural deterioration indices, and verify historical sales registers to generate a certified report."
  },
  {
    id: "faq6",
    category: "Fees",
    question: "What is your typical fee structure for consultations or listings?",
    answer: "We pride ourselves on total transparency. General consultation calls are complimentary. Listing representation, buyer mandate services, and ongoing investment advisory are priced as flat retainers or standard percentage commissions agreed upon in writing before we begin our operations."
  }
];
