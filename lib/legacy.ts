'use client';

/* Text from the earlier rojinrokhosh.com (English and Italian), used by the ported sections and pages. */
import { getItLegacy, useLang } from './i18n';

const en = {
 "common": {
  "viewPortfolio": "View Portfolio",
  "viewCaseStudy": "View Case Study",
  "viewProject": "View Project",
  "contactMe": "Contact Me",
  "openWebsite": "Open website",
  "openPrototype": "Open Prototype",
  "openDesignSystem": "Open design system"
 },
 "nav": {
  "about": "About",
  "portfolio": "Portfolio",
  "clients": "Clients",
  "beyond": "Beyond Design",
  "resume": "Resume",
  "contact": "Contact me :)"
 },
 "about": {
  "nav": {
   "skills": "Skills",
   "experience": "Experience",
   "offTheClock": "Off the clock",
   "letsConnect": "Let's connect"
  },
  "skillsNav": {
   "research": "Research",
   "design": "Design & Prototyping",
   "collab": "Collaboration"
  },
  "expNav": {
   "resilience": "Resilience",
   "starcks": "Starcks",
   "deriv": "Deriv",
   "safarestan": "Safarestan",
   "avayerasa": "AVAYeRASA",
   "etouksazan": "EtoukSazan"
  },
  "hero": {
   "title": "ABOUT",
   "headline": "More than pixels, less than boring.",
   "body1prefix": "Senior Product Designer with ",
   "body1bold1": "8+ years of experience",
   "body1mid1": " designing digital products across ",
   "body1bold2": "SaaS, fintech, Web3, healthcare, and travel",
   "body1mid2": ". I work across the full product lifecycle, from UX research and product definition to interaction design, high-fidelity UI, ",
   "body1bold3": "design systems, prototyping, and developer handoff",
   "body1suffix": ".",
   "body2": "As the sole designer for an early-stage Web3 product, I helped scale the platform to 11,000+ users, contributing to 200% month-on-month registration growth and a 500% increase in deposits after launch.",
   "body3": "I combine product thinking, UX, systems thinking, and strong visual design to turn complex requirements into clear, scalable digital experiences.",
   "availability": "Available for freelance projects and select full-time roles."
  },
  "stats": [
   {
    "value": "8+",
    "label": "Years of experience"
   },
   {
    "value": "6",
    "label": "Studios & companies"
   },
   {
    "value": "50+",
    "label": "Projects delivered"
   },
   {
    "value": "4",
    "label": "Countries worked in"
   }
  ],
  "skills": {
   "tag": "Skills",
   "headline": "The tools behind the thinking.",
   "research": "Research",
   "design": "Design & Prototyping",
   "collab": "Collaboration",
   "researchSkills": "The skills: UX Strategy, User Research, Usability Testing, Personas, Journey Mapping, Visual Storytelling",
   "designSkills": "The skills: Wireframing, UI Design, Prototyping, Design Systems, Brand Identity, Responsive Design, Interaction Design, Motion Design",
   "collabSkills": "The skills: Creative Direction, Cross-functional Collaboration, Developer Handoff, Stakeholder Communication, Team Alignment"
  },
  "experience": {
   "tag": "Experience",
   "headline": "Built in studios, sharpened on client work."
  },
  "howIWork": {
   "headline": "How I work",
   "tagline": "I work without ego and without noise, and I judge the work by what it does.",
   "cards": [
    {
     "title": "I listen before I propose",
     "desc": "At Deriv, the brief was “design better onboarding.” The actual problem turned out to be that new users didn't understand what the platform actually did or how to practice safely; so we designed a demo account before touching the onboarding flow."
    },
    {
     "title": "I look for the cause, not the symptom",
     "desc": "At Safarestan, users were dropping off before completing a flight search. Not a visual problem. The filter logic was returning dead-end results with no explanation; users assumed no flights existed, not that the filters were too narrow."
    },
    {
     "title": "I explore more than one direction",
     "desc": "At Aura Medical Clinic, the first three directions I explored were all wrong; too clinical, too luxury, too generic. The fourth one worked because I stopped looking at medical references and started looking at hospitality."
    },
    {
     "title": "I design so others can build",
     "desc": "At Resilience Agency, I maintain component libraries across 30+ active client sites simultaneously. Clarity in the system means any screen can be built consistently without revisiting decisions."
    },
    {
     "title": "I stay until it ships",
     "desc": "At Starcks, I stayed involved through development on every sprint. When the Figma file hit 350MB I rebuilt the entire system from scratch; 70MB, same coverage, faster handoff."
    }
   ]
  },
  "offTheClock": {
   "tag": "OFF THE CLOCK",
   "headline": "Still moving, just differently.",
   "body1": "When I'm not designing, I'm usually chasing movement.",
   "body2": "Running long miles, showing up for marathons, pushing through cycling routes, or getting outplayed by my dog in the park.",
   "body3": "These things keep me sharp, patient, and energized, which turns out to be pretty useful in design too."
  }
 },
 "contact": {
  "nav": {
   "start": "Start a chat",
   "help": "What I can do",
   "email": "Prefer email"
  },
  "hero": {
   "title1": "GREAT PROJECTS",
   "title2": "MEET GREAT DESIGN.",
   "leadHi": "You found the contact page, ",
   "leadAccent": "which is a good start.",
   "body": "Whether you're building a product, refreshing a brand, improving a user flow, or starting with one messy idea, I'd love to hear about it.",
   "caption": "Tell me what you're working on. I'll bring the clarity."
  },
  "form": {
   "sectionTitle": "Start The Conversation",
   "heading1": "A few details are enough",
   "heading2": "to start the conversation.",
   "labels": {
    "name": "Name *",
    "email": "Email *",
    "company": "Company / Brand",
    "projectType": "Project Type",
    "budget": "Budget / Timeline",
    "message": "Message *"
   },
   "placeholders": {
    "name": "Your name",
    "email": "your@email.com",
    "company": "Where are you building from?",
    "projectType": "Product design, branding, website, UX audit…",
    "budget": "Optional, but helpful",
    "message": "Tell me what you're making, fixing, or dreaming up."
   },
   "submit": "Send Message",
   "sending": "Sending…",
   "sent": "Sent ✓",
   "success": "Your message is on its way. I will reply soon."
  },
  "help": {
   "title": "What can I help with?",
   "caption": "From first idea to final polish.",
   "items": [
    "Product Design",
    "UI/UX Design",
    "Brand Identity",
    "Web Design",
    "Design Systems",
    "UX Research",
    "Creative Direction",
    "Campaign Visuals",
    "Social media template"
   ]
  },
  "preferEmail": {
   "title": "Would you rather write an email?",
   "heading1": "Straight to the point works too.",
   "heading2": "For collaborations, freelance projects, or design opportunities:"
  },
  "closingBanner": {
   "headline": "Good ideas deserve more than “nice visuals.”",
   "body": "They deserve design that works."
  }
 },
 "journal": {
  "nav": {
   "shapes": "What shapes",
   "learning": "What I'm learning",
   "howIThink": "How I think",
   "inProgress": "In progress",
   "outside": "Outside the screen",
   "letsConnect": "Let's connect"
  },
  "hero": {
   "title1": "Beyond",
   "title2": "Design",
   "body1": "Design doesn't stop at screens.",
   "body2": "It's shaped by how you think, observe, and move through the world.",
   "caption": "More than just the work."
  },
  "shapes": {
   "title": "What shapes the work",
   "itemTitle": "Design doesn't begin in Figma.",
   "itemBody": "It starts with observation, questions, and understanding how people actually think and behave. The tools come later, way later.",
   "itemFooterLead": "Make things feel clear, useful, and natural, ",
   "itemFooterAccent": "even when they're not."
  },
  "learning": {
   "title": "What I'm learning right now",
   "items": [
    {
     "name": "Product Thinking",
     "caption": "Systems, not screens"
    },
    {
     "name": "Behavioral Design",
     "caption": "Why people do what they do"
    },
    {
     "name": "Human-Centered Systems",
     "caption": "Building for the people who use it"
    },
    {
     "name": "AI in UX",
     "caption": "Designing with intelligence"
    },
    {
     "name": "Claude & AI Tools",
     "caption": "Prompting as a design skill"
    }
   ]
  },
  "howIThink": {
   "title": "How I think",
   "caption": "A set of beliefs I return to, not rules, but instincts sharpened through practice.",
   "beliefs": [
    "I question before I design.",
    "I simplify before I decorate.",
    "I test before I trust.",
    "I design for clarity, not trends.",
    "I focus on what works, not what looks impressive."
   ]
  },
  "inProgress": {
   "title": "In progress",
   "headline1": "No talks yet,",
   "headline2": "but that is about to change.",
   "items": [
    "Writing case study breakdowns",
    "Sharing design insights",
    "Exploring deeper product thinking",
    "Preparing future talks and content"
   ]
  },
  "outside": {
   "title": "Outside the screen",
   "body": "Some of the best ideas don't happen at the desk. They happen while running long distances, cycling through empty country roads, or simply stepping away long enough to actually think.",
   "line1": "Movement",
   "line2": "creates space.",
   "line3": "Space creates",
   "line4": "better ideas."
  }
 },
 "aura": {
  "nav": {
   "overview": "Overview",
   "challenges": "Challenges",
   "toolkit": "Toolkit",
   "methodology": "Approach",
   "phase1": "UX Research",
   "phase2": "Branding",
   "phase3": "Social Media",
   "phase4": "Website",
   "phase5": "Dev"
  },
  "hero": {
   "title": "Aura medical clinic",
   "projectType": "Project type",
   "tags": "UI DESIGN | BRAND IDENTITY DESIGN | GRAPHIC DESIGNER",
   "aboutTag": "About the project",
   "aboutBody1prefix": "Aura Medical Clinic is an ",
   "aboutBody1bold1": "aesthetic medicine clinic",
   "aboutBody1mid": " created to enhance natural beauty and promote ",
   "aboutBody1bold2": "psychophysical well-being",
   "aboutBody1suffix": " through advanced, non-invasive treatments. The project focused on building a visual identity and digital direction that positions Aura as both professional and approachable, translating medical credibility into a brand system that communicates warmth, trust, and modern elegance. Aura is a client of Resilience Agency, and all work completed for this project was carried out under the rights and direction of Resilience Agency.",
   "viewCaseStudy": "View Case Study"
  },
  "phases": {
   "phase1": "UX Research",
   "phase2": "Branding Designs",
   "phase3": "Social Media System",
   "phase4": "Website Design",
   "phase5": "Website Development"
  },
  "background": {
   "tag": "Background",
   "headline": "Project overview",
   "intro": "As the Product Designer, my goal was to build a brand that communicates authority, harmony, and accessibility, balancing brand storytelling, user trust, and conversion-oriented design in a category where first impressions strongly influence decision-making.",
   "contribLabel": "My contributions included:",
   "contributions": [
    {
     "title": "Brand Design, From Scratch",
     "body": "Built the complete brand from zero: naming direction, logo system, color palette, typography pairing, and the full graphic language that defines Aura's identity across every surface."
    },
    {
     "title": "Website Design",
     "body": "Designed a full set of scalable social media templates, posts, stories, and reels covers, extending the brand system into content channels while keeping visual consistency across every format."
    },
    {
     "title": "Marketing & Communication Design",
     "body": "Designed a full set of scalable social media templates, posts, stories, and reels covers, extending the brand system into content channels while keeping visual consistency across every format."
    },
    {
     "title": "Website Development",
     "body": "Took the project through to live deployment, building and publishing the website end-to-end using Webflow, handling responsiveness, interactions, and final QA to deliver a production-ready digital presence."
    }
   ],
   "callout": "The final design positions Aura as a clinic that offers more than treatments: it offers a safe, modern, and personalised care experience, from the first brand touchpoint to the booking confirmation."
  },
  "obstacles": {
   "tag": "Obstacles",
   "headline": "Project Challenges",
   "items": [
    {
     "label": "Challenge 01",
     "title": "Building trust in a sensitive industry",
     "body": "Aesthetic medicine requires a strong perception of professionalism, safety, and expertise. The brand had to reassure users immediately, before they even read a word of copy."
    },
    {
     "label": "Challenge 02",
     "title": "Avoiding cold clinical aesthetics",
     "body": "While credibility was essential, the visual identity also had to feel welcoming, modern, and human, striking a balance between medical authority and approachable warmth."
    },
    {
     "label": "Challenge 03",
     "title": "Creating distinction in a saturated market",
     "body": "Many clinics use similar visual codes: beige palettes, generic serif logos, luxury-inspired branding. Aura needed a stronger and more memorable identity to stand apart."
    },
    {
     "label": "Challenge 04",
     "title": "Designing for emotional decision-making",
     "body": "Users are not only comparing treatments, they are also evaluating whether the clinic feels safe, credible, and aligned with their personal values. The design had to address this emotional layer."
    }
   ]
  },
  "toolkit": {
   "tag": "Stack",
   "headline": "Toolkit",
   "research": "Research",
   "design": "Design & Prototyping",
   "collab": "Collaboration"
  },
  "methodology": {
   "tag": "Methodology",
   "headline1": "My",
   "headline2": "Approach",
   "body": "I took Aura from zero to live, building the brand, designing the social media system, designing the website, and developing it through to launch. Each phase was informed by the one before it, ensuring the final product was coherent, consistent, and purposeful at every touchpoint.",
   "pills": [
    "Agile",
    "User-Centric",
    "Data-Driven"
   ]
  },
  "phase1Background": {
   "tag": "Background",
   "body1": "Aura is a digital platform designed for an aesthetic and medical beauty clinic, aiming to present services, expertise, and brand values through a clear and trustworthy online experience.",
   "body2": "The project focused on creating a strong brand identity and an intuitive user interface that communicates professionalism, safety, and modern aesthetics. Through UX and visual design, the goal was to build user trust, clearly present treatment information, and guide visitors smoothly toward contacting the clinic or requesting services.",
   "researchGoals": {
    "title": "Research Goals",
    "intro": "The research aimed to identify how a clinic website can:",
    "bullets": [
     "Build trust quickly",
     "Communicate professionalism without feeling cold",
     "Make treatment information easy to understand",
     "Support consultation inquiries through a clear user journey",
     "Reflect a premium but accessible brand experience"
    ]
   }
  },
  "methodologies": {
   "tag": "Methodologies",
   "chips": [
    "Primary research",
    "Secondary Research",
    "Information Architecture"
   ]
  },
  "secondaryResearch": {
   "tag": "Secondary Research",
   "cards": [
    {
     "title": "What do I already know?",
     "items": [
      "Trust is built through visual credibility and warm tone of voice",
      "First impressions on clinic sites heavily influence booking intent",
      "Users need clear, jargon-free service information",
      "Mobile experience is critical for aesthetic clinics",
      "Social proof (reviews, before/after) drives conversion"
     ]
    },
    {
     "title": "What do I not know?",
     "items": [
      "Which visual tone users associate with safety vs. luxury",
      "How users navigate treatment pages and make comparisons",
      "What level of clinical detail is reassuring vs. overwhelming",
      "How different demographic groups respond to green vs. neutral palettes"
     ]
    },
    {
     "title": "What does success look like?",
     "items": [
      "Users feel reassured and confident within seconds of landing on the site",
      "The booking/inquiry journey is clear and frictionless",
      "Brand feels both professional and human, not cold or generic",
      "Identity is distinctive and consistent across all touchpoints"
     ]
    }
   ]
  },
  "personas": {
   "tag": "User Personas",
   "bioLabel": "Bio",
   "goalsLabel": "Goals",
   "frustrationsLabel": "Frustrations",
   "ageLabel": "Age:",
   "educationLabel": "Education:",
   "occupationLabel": "Occupation:",
   "items": [
    {
     "heading": "Persona #1",
     "name": "Giulia Rossi",
     "age": "34",
     "education": "Bachelor's Degree in Marketing",
     "occupation": "Marketing Manager",
     "bio": "Giulia lives in Rome and works in a fast-paced corporate environment where appearance and confidence play an important role in professional interactions. She is interested in aesthetic treatments that help her maintain a fresh and natural look without drastic changes. However, she is cautious when choosing clinics and prefers places that communicate professionalism, transparency, and medical expertise.",
     "quote": "“I want subtle improvements that make me feel confident, but I need to trust the clinic before I even think about booking.”",
     "goals": [
      "Improve appearance in a natural, subtle way",
      "Choose a clinic she can trust professionally",
      "Clearly understand treatments before committing",
      "Book a consultation with confidence"
     ],
     "frustrations": [
      "Many clinics look overly commercial or superficial",
      "Treatment information is often unclear or too technical",
      "Lack of visible proof of medical expertise"
     ]
    },
    {
     "heading": "Persona #2",
     "name": "Chiara Bianchi",
     "age": "29",
     "education": "Master's Degree in Psychology",
     "occupation": "Yoga Instructor & Wellness Coach",
     "bio": "Chiara lives in Roma and works in the wellness industry, where she values balance, self-care, and authenticity. She is interested in aesthetic treatments that align with her philosophy of natural well-being and self-confidence. Instead of dramatic transformations, she prefers gentle treatments that enhance her natural features and support her overall sense of self-care.",
     "quote": "“Beauty for me is about feeling balanced and confident, not changing who I am.”",
     "goals": [
      "Find a clinic aligned with a holistic view of beauty",
      "Feel comfortable and supported during the decision process",
      "Choose treatments that enhance natural features"
     ],
     "frustrations": [
      "Many beauty brands promote unrealistic beauty standards",
      "Clinical environments can feel cold or intimidating",
      "She prefers guidance rather than sales pressure"
     ]
    }
   ]
  },
  "projectGoals": {
   "tag": "Project Goals",
   "intro": "The project was guided by three interconnected goal layers, brand, UX, and business, each directly informing design decisions for the Aura identity system.",
   "cards": [
    {
     "title": "Brand Goals",
     "items": [
      "Build a recognisable and trustworthy clinic identity",
      "Communicate professionalism and innovation",
      "Create distinction in the aesthetic medicine market",
      "Express care, authenticity, and reliability"
     ]
    },
    {
     "title": "UX Goals",
     "items": [
      "Improve clarity of information architecture",
      "Reduce emotional friction in the booking journey",
      "Create a calm and intuitive digital experience",
      "Support consultation inquiries through trust-centred design"
     ]
    },
    {
     "title": "Business Goals",
     "items": [
      "Strengthen brand credibility and awareness",
      "Increase qualified consultation inquiries",
      "Improve user confidence before contact",
      "Create a scalable foundation for future digital growth"
     ]
    }
   ]
  },
  "logo": {
   "tag": "Logo Concept",
   "pictogramTitle": "Pictogram",
   "pictogramBodyPrefix": "The pictogram combines a ",
   "pictogramBold1": "stylised flower",
   "pictogramMid": " (representing care, well-being, and natural beauty) with the ",
   "pictogramBold2": "letter A",
   "pictogramBodySuffix": " referencing the brand name Aura, merged into a harmonious visual mark that feels soft, iconic, and distinctive.",
   "geometricNote": "Curves and proportions based on geometric logic inspired by the Pythagorean theorem, giving the logo a sense of balance, structure, and refinement.",
   "logotypeTitle": "Logotype",
   "logotypeBodyPrefix": "The logotype consists of ",
   "logotypeBold1": "Aura in Mrigny Bold",
   "logotypeMid": " with ",
   "logotypeBold2": "Medical Clinic",
   "logotypeBodySuffix": " as a secondary line in a lighter style. This hierarchy makes the logo feel authoritative, elegant, readable, and contemporary, with a refined typographic structure.",
   "attributeTags": [
    "Authoritative",
    "Contemporary",
    "Elegant",
    "Readable"
   ]
  },
  "colorStrategy": {
   "tag": "Color Strategy",
   "colors": [
    {
     "name": "Primary Dark Green",
     "associations": [
      "Professionalism",
      "Trust",
      "Stability",
      "Calm",
      "Authority"
     ]
    },
    {
     "name": "Secondary Sage Green",
     "associations": [
      "Balance",
      "Care",
      "Natural elegance",
      "Accessibility"
     ]
    },
    {
     "name": "Light Neutral",
     "associations": [
      "Transparency",
      "Gentleness",
      "Spacious visuals",
      "Modern vibe"
     ]
    }
   ],
   "callout": "Together, the palette creates a visual balance between medical reliability and natural serenity, supporting Aura's positioning as a clinic that is advanced and professional, but never intimidating."
  },
  "typography": {
   "tag": "Typography Strategy",
   "dmSerifBody": "High-contrast transitional serif for hero titles, campaign headlines, editorial moments, and poster-style applications. Refined details and elegant proportions give a stronger premium and editorial presence.",
   "marignyBody": "Adds warmth and personality across body copy, navigation, and UI elements. Together with DM Serif Display, the pairing supports Aura's tone of voice: accessible, empathetic, modern, and authoritative."
  },
  "phase3": {
   "intro": "With the brand foundation in place, I translated the identity into a scalable social media template system, designed to give the clinic's content team a consistent, on-brand visual language across every post format.",
   "marketingTag": "Marketing Strategy",
   "marketingBody": "The visual system was designed to extend consistently across multiple brand touchpoints, both digital and physical, ensuring Aura can maintain a cohesive and recognizable presence in every interaction with its audience.",
   "items": [
    "Feed post templates for service highlights, promotions",
    "Stories and reels cover templates",
    "Brand guidelines",
    "Printed collateral",
    "In-clinic materials"
   ]
  },
  "phase4": {
   "intro": "I took the brand into the digital space by designing the full website experience, from information architecture and content hierarchy through to wireframes and high-fidelity UI screens.",
   "tokensTag": "Design Tokens & UI Components",
   "tokensBody": "The complete token system defined for the Aura website, covering color, typography, spacing, radius, shadow, motion, and all core UI components as implemented.",
   "dsTitle": "Aura Medical Clinic, Design System",
   "tabs": [
    "Atoms",
    "Molecules",
    "Organisms"
   ],
   "atomsLabel": "Atoms, Foundational Design Tokens",
   "moleculesLabel": "Molecules, UI Component Primitives",
   "organismsLabel": "Organisms, Assembled UI Sections",
   "atomTitles": [
    "Colour",
    "Typography",
    "Spacing",
    "Border Radius",
    "Elevation / Shadow",
    "Motion",
    "Iconography"
   ],
   "moleculeTitles": [
    "Buttons",
    "Tags & Pills",
    "Form Inputs"
   ],
   "organismTitles": [
    "Navigation",
    "Service Cards",
    "Quote Banner",
    "Numbers / Stats",
    "Footer"
   ]
  },
  "phase5": {
   "intro": "I took the project all the way to live deployment, building and launching the website using Webflow, handling responsiveness, interactions, and QA to deliver a production-ready digital presence.",
   "items": [
    "Full Webflow build from the high-fidelity designs, pixel-accurate implementation of layout, type, and color",
    "Responsive breakpoints configured for mobile, tablet, and desktop with no layout degradation",
    "Micro-interactions and scroll animations adding polish without compromising performance",
    "CMS setup for service pages enabling the client team to add and update treatments independently",
    "Cross-browser and cross-device QA to verify consistency before go-live",
    "Live deployment with custom domain connection, SEO metadata, and accessibility fundamentals"
   ],
   "websiteCta": {
    "title": "Aura website",
    "body": "Live responsive website showcasing Aura Medical Clinic's brand identity, treatment experience, and digital user journey.",
    "button": "Open website"
   }
  }
 }
} as const;



export type LegacyText = typeof en;
export const legacy = en;

/** The legacy text in the current language. */
export function useLegacy(): typeof en {
  const it = useLang() === 'it' ? (getItLegacy() as LegacyText | undefined) : undefined;
  return it ?? en;
}
