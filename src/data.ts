import { Project, Service, FAQItem, AdminSettings } from "./types";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "casablanca-dental-clinic",
    title: "Casablanca Dental Clinic",
    client: "Casablanca Dental care",
    category: "Medical & Health",
    description: "A premium, calming digital platform designed to maximize trust and streamline patient onboarding with a smart local scheduling flow.",
    coverImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    overview: "Casablanca Dental Clinic is an elite dental healthcare clinic providing state-of-the-art restorative, therapeutic, and aesthetic oral healthcare services. They required a website that immediately lowered dental anxiety and established premium credibility for their leading specialists.",
    challenge: "The previous website was clunky, difficult to navigate, and had a complex booking process. High-value cosmetic clients were bouncing, and the receptionist spent too much time manually gathering pre-screening patient data during scheduling calls.",
    solution: "We designed and developed a high-contrast, welcoming, lightning-fast digital dental portal. We integrated a beautiful, step-by-step patient intake scheduler that dynamically suggests time slots, provides a comforting visual tour of the clinic, and clarifies dental pricing up front.",
    features: [
      "Custom Multi-step Pre-screening Intake Logic",
      "Interactive 3D Clinic virtual photographic walkthrough integration",
      "Dynamic provider profile pages with specialized services tabs",
      "Fully responsive, touch-friendly schedule selector",
      "100% compliant security architecture and secure SSL forms"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "Local Intakes Engine"],
    results: "92% increase in online appointment bookings, a 35% reduction in receptionist intake call times, and a 48% decrease in bounce rate within 30 days of launch.",
    url: "https://casablancadental.ex",
    featured: true
  },
  {
    id: "atlas-construction",
    title: "Atlas Construction",
    client: "Atlas Infrastructure Group",
    category: "Industrial & Properties",
    description: "An immersive, structural-grid portfolio website that translates multi-million dollar engineering achievements into visual trust generators.",
    coverImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    overview: "Atlas Construction handles complex commercial developments, luxury housing, and civic infrastructure projects. They needed an elite portfolio website that successfully reflected their scale and structural precision to winning corporate contracts.",
    challenge: "Atlas Construction was struggling to secure commercial bids because their website was slow, looked outdated, and presented their incredible infrastructure portfolios as plain, low-resolution static image links. It did not speak 'precision engineering'.",
    solution: "We constructed an architecture inspired by technical design blueprints—utilizing high-contrast geometric structural borders, a beautiful monospaced metadata system, and supercharged galleries that lazy-load massive 4K project photos instantaneously.",
    features: [
      "Technical-grid visual portfolio gallery with interactive filter engine",
      "Immersive 'In-Progress' vs 'Completed' interactive project slider",
      "Interactive regional map showcasing active project coordinates",
      "Rigorous speed performance optimizations achieving perfect 100/100 Core Web Vitals score",
      "Structured estimation request builder designed for corporate bids"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Geo-coordinates Mock", "Technical CSS Grid"],
    results: "Secured 3 high-value enterprise commercial construction bids directly attributed to the professional presentation of the new portfolio, with a 210% increase in photo load speed.",
    url: "https://atlasinfrastructure.ex",
    featured: true
  },
  {
    id: "elite-law-firm",
    title: "Elite Law Firm",
    client: "Elite Attorneys Partners",
    category: "Corporate & Law",
    description: "An understated, high-end editorial website that establishes ultimate professional authority and enables confidential digital client consultations.",
    coverImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
    overview: "Elite Law Firm represents high-net-worth commercial clients and corporate interests. Their website needed to display absolute prestige, strict confidentiality, and bulletproof legal knowledge.",
    challenge: "Corporate legal clients are risk-averse and value discretion above all. Elite Law's previous visual interface was cluttered with stock photos of handshakes, generic scales of justice, and flashy clickbait consultation buttons, which cheapened their brand authority.",
    solution: "We engineered a clean, minimal design combining custom serif and sans-serif typography, generous white space, and detailed 'Defense and Outcome Reports' tabs. The consultation flow was structured to feel like a high-end private client portal.",
    features: [
      "Editorially designed case study and judgment showcase template",
      "High-contrast secure contact system for encrypted business inquiries",
      "Detailed biography and practice-area filters for rapid partner alignment",
      "Optimized document library for corporate resource downloads",
      "Highly readable content layouts for long-form advisory papers"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1453721832597-899411124ede?auto=format&fit=crop&w=800&q=80"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Advisory Typography System", "Confidentiality Guards"],
    results: "A 180% surge in qualified corporate defense inquiries within 60 days, and zero friction in client engagement on mobile devices.",
    url: "https://elitelawfirm.ex",
    featured: true
  },
  {
    id: "prime-realty",
    title: "Prime Realty",
    client: "Prime Luxury Real Estate",
    category: "Real Estate & Housing",
    description: "A fast, hyper-filtered immersive property display designed specifically to capture high-value luxury estate inquiries.",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    overview: "Prime Realty brokers rare modernist estates and high-value architectural homes. They required a website that felt less like a listing index and more like an digital art exhibition of modern architecture.",
    challenge: "Standard real estate platforms are crowded and slow. High-net-worth property seekers were frustrated by delays in filtering homes and the low-resolution, compressed galleries that failed to communicate property luxury.",
    solution: "We designed a full-bleed luxury interface featuring dark contrast themes, responsive real-time layout filters, 4K picture galleries that slide smoothly, and a direct 'Book Private Showing' scheduling module.",
    features: [
      "Supercharged instantaneous front-end property filter system",
      "Visual grid showcasing property parameters (sq ft, year, location, architect)",
      "High-resolution sliding cinematic lightboxes and touch gallery zoom",
      "Direct VIP WhatsApp and calendar coordination integration",
      "Interactive architect profiles linked with available estates list"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Filter State Engine", "High-Definition Lightboxes"],
    results: "Average on-site duration tripled (from 1.5 min to 5.2 min), leading to a 74% increase in VIP property presentation bookings and local market brand dominance.",
    url: "https://primerealtyluxury.ex",
    featured: false
  }
];

export const SERVICES: Service[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Professional, tailored websites designed from scratch to turn casual visitors into loyal high-value clients.",
    fullDetails: "Our company website design builds digital authority for modern corporations, builders, and service firms. Every layout is structured specifically around your unique conversion goals—featuring ultra-fast load speed, seamless storytelling, and robust security certificates.",
    features: [
      "Custom visual layouts that tell your unique brand story",
      "Conversion rate optimization (CRO) structured headers and CTAs",
      "Supercharged speed optimizations (90+ score on Google Lighthouse)",
      "Highly responsive on-site search or interactive forms",
      "Integrated analytics and target campaign tracking"
    ],
    icon: "Briefcase"
  },
  {
    id: "medical-websites",
    title: "Medical Websites",
    description: "Modern, secure and caring websites tailored specifically for dental, health, and medical practices.",
    fullDetails: "Patient acquisition relies on trust and accessibility. We construct clean, welcoming, and high-security medical websites that lower treatment anxiety, highlight specialist credentials, and integrate compliant appointment scheduling flows with zero friction.",
    features: [
      "Calming, compassionate visual design and color styling",
      "Smart pre-screening patient intake and scheduling workflows",
      "Structured specialist biography pages and treatment menus",
      "Bulletproof compliance guidelines and data security layout",
      "Accessible typography and screen-reader optimizations"
    ],
    icon: "Heart"
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Laser-focused, high-converting lead generation pages built for professional marketing campaigns.",
    fullDetails: "Paid advertising without optimized landing pages is wasted budget. We engineer high-intensity landing pages that command attention, clarify the value proposition within 2 seconds, and systematically guide users into filling forms or contacting your sales team.",
    features: [
      "Extreme-speed lightweight bundle code for instant clicks redirection",
      "Compelling typographic layout emphasizing key value indicators",
      "Dynamic social proof displays and client review widgets",
      "Frictionless forms with instant, real-time validation feedback",
      "Structured interactive widgets to explain complex offers simply"
    ],
    icon: "Layers"
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    description: "Transform your outdated website into a fast, beautiful, and modernized digital client magnet.",
    fullDetails: "An outdated website actively signals out of touch services. We rebuild, optimize, and supercharge your current website structure—retaining valuable organic Google search rankings while introducing a premium visual identity that reflects exact prestige.",
    features: [
      "Comprehensive aesthetic updates matching current elite tech aesthetics",
      "Migration to modern React/Tailwind codebase ensuring long-term shelf-life",
      "Search Engine Optimization (SEO) preservation and redirect mapping",
      "Modern animations and hover states that feel smooth and high-end",
      "Elimination of slow old-tech plugins and heavy template code"
    ],
    icon: "Sparkles"
  },
  {
    id: "custom-web-solutions",
    title: "Custom Web Solutions",
    description: "Tailor-made web solutions designed exactly around complex specialized project workflows.",
    fullDetails: "When template CMS software falls short, we build custom solutions from scratch. We translate your specific workflow challenges—such as private portal pages, complex calculator widgets, or multi-faceted property engines—into reliable, responsive, and delightful digital systems.",
    features: [
      "Custom React-based architecture designed for unlimited scalability",
      "Highly optimized local storage and custom state management configurations",
      "Secure user management templates and multi-step custom input tables",
      "Fully documented, tidy, modular database readiness configurations",
      "Unique business dashboards matching precisely defined enterprise parameters"
    ],
    icon: "Cpu"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does a web design project take?",
    answer: "A standard highly customized website typically takes 3 to 5 weeks from initial strategy research to deployment. Landing pages are often delivered in 1 to 2 weeks. We set clear milestones and provide weekly visual updates to ensure complete alignment throughout the process."
  },
  {
    question: "Do you provide web domain hosting and maintenance services?",
    answer: "Yes, we handle the entire launch and setup process. We configure high-speed, secure, and modern cloud deployment on premier servers (like Cloud Run or Vercel). Additionally, we provide comprehensive monthly support plans to keep your design, copy, and performance optimized."
  },
  {
    question: "Is the website fully mobile responsive and optimized for speed?",
    answer: "Absolutely. Mobile traffic accounts for more than half of all internet visits. Every pixel of our platform is architected mobile-first, rendering perfectly on a 4-inch phone as well as on a 32-inch desktop display. We test every build rigourously to achieve near-perfect (95+) on Google Core Web Vitals speed tests."
  },
  {
    question: "Can I request revisions during the design phase?",
    answer: "Yes, your voice guides the craft. Our process includes dedicated strategy research and high-fidelity prototype reviews where you are encouraged to give feedback. We allow up to three intensive rounds of structured adjustments before production begins to ensure the final layout is a source of absolute pride."
  },
  {
    question: "Do you redesign existing, slow websites or build from scratch?",
    answer: "We do both. If your current website has established domain authority in Google SEO search results, we structure a seamless transition plan, preserving your valuable rankings while entirely recrafting the user interface, improving visual brand credibility, and dramatically boosting speed."
  }
];

export const DEFAULT_SETTINGS: AdminSettings = {
  whatsappNumber: "+15550199583",
  emailAddress: "hello@nexorastudio.com",
  facebookUrl: "https://facebook.com/nexorastudio",
  twitterUrl: "https://twitter.com/nexorastudio",
  instagramUrl: "https://instagram.com/nexorastudio",
  linkedinUrl: "https://linkedin.com/company/nexorastudio"
};

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep research into your business model, target audience, and customer conversion paths. We establish specific measurable goals so the website delivers actual return on investment.",
    icon: "Target"
  },
  {
    number: "02",
    title: "Strategy",
    description: "Structuring the wireframes, content outlines, and navigation flow. We outline exactly how the user flows from the initial greeting down to filling out intake sheets or calling your sales line.",
    icon: "Map"
  },
  {
    number: "03",
    title: "Design",
    description: "Crafting a bespoke modern interface. We select custom display typography, design clean geometric grids, and customize a pristine palette to establish modern brand security.",
    icon: "Palette"
  },
  {
    number: "04",
    title: "Development",
    description: "Translating static visual layouts into clean, production-ready React and Tailwind code. We implement state-of-the-art layout logic, interactive states, and pixel-perfect touch dynamics.",
    icon: "Code"
  },
  {
    number: "05",
    title: "Launch",
    description: "Configuring lightning-fast global servers, indexing for Google search rankings (SEO setup), verifying forms, and training your team on how to manage the dashboard.",
    icon: "Rocket"
  }
];
