'use client';

/* Text from the earlier rojinrokhosh.com (English and Italian), used by the ported sections and pages. */
import { useLang } from './i18n';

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
   "headline": "Built in studios, sharpened in real projects."
  },
  "howIWork": {
   "headline": "How I Work",
   "tagline": "No ego. No noise. Just good work.",
   "cards": [
    {
     "title": "Listen\nfirst.",
     "desc": "At Deriv, the brief was “design better onboarding.” The real problem turned out to be that new users didn't understand what the platform actually did or how to practice safely; so we designed a demo account before touching the onboarding flow."
    },
    {
     "title": "Understand.",
     "desc": "At Safarestan, users were dropping off before completing a flight search. Not a visual problem. The filter logic was returning dead-end results with no explanation; users assumed no flights existed, not that the filters were too narrow."
    },
    {
     "title": "Explore\nwidely.",
     "desc": "At Aura Medical Clinic, the first three directions I explored were all wrong; too clinical, too luxury, too generic. The fourth one worked because I stopped looking at medical references and started looking at hospitality."
    },
    {
     "title": "Design\nclearly.",
     "desc": "At Resilience Agency, I maintain component libraries across 30+ active client sites simultaneously. Clarity in the system means any screen can be built consistently without revisiting decisions."
    },
    {
     "title": "Deliver\nproperly.",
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
   "leadHi": "Ah, you're here. ",
   "leadAccent": "Good sign.",
   "body": "Whether you're building a product, refreshing a brand, improving a user flow, or starting with one messy idea, I'd love to hear about it.",
   "caption": "Tell me what you're working on. I'll bring the clarity."
  },
  "form": {
   "sectionTitle": "Start The Conversation",
   "heading1": "A few details.",
   "heading2": "No pressure.",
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
   "success": "Message sent! I'll get back to you soon."
  },
  "help": {
   "title": "What Can I Help With?",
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
   "title": "Prefer Email?",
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
   "title": "What Shapes The Work",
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
     "caption": "Building for real humans"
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
   "title": "How I Think",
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
   "title": "In Progress",
   "headline1": "No talks yet.",
   "headline2": "But that's changing.",
   "items": [
    "Writing case study breakdowns",
    "Sharing design insights",
    "Exploring deeper product thinking",
    "Preparing future talks and content"
   ]
  },
  "outside": {
   "title": "Outside The Screen",
   "body": "Some of the best ideas don't happen at the desk. They happen while running long distances, cycling through quiet routes, or simply stepping away long enough to actually think.",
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

const it = {
 "common": {
  "viewPortfolio": "Vedi Portfolio",
  "viewCaseStudy": "Vedi Case Study",
  "viewProject": "Vedi Progetto",
  "contactMe": "Contattami",
  "openWebsite": "Apri sito",
  "openPrototype": "Apri Prototipo",
  "openDesignSystem": "Apri design system"
 },
 "nav": {
  "about": "Chi sono",
  "portfolio": "Portfolio",
  "clients": "Clienti",
  "beyond": "Oltre il Design",
  "resume": "Curriculum",
  "contact": "Contattami :)"
 },
 "about": {
  "nav": {
   "skills": "Competenze",
   "experience": "Esperienza",
   "offTheClock": "Fuori orario",
   "letsConnect": "Connettiamoci"
  },
  "skillsNav": {
   "research": "Ricerca",
   "design": "Design & Prototipazione",
   "collab": "Collaborazione"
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
   "title": "CHI SONO",
   "headline": "Più di pixel, meno di noioso.",
   "body1prefix": "Senior Product Designer con ",
   "body1bold1": "oltre 8 anni di esperienza",
   "body1mid1": " nella progettazione di prodotti digitali in ",
   "body1bold2": "SaaS, fintech, Web3, healthcare e travel",
   "body1mid2": ". Copro l'intero ciclo di vita del prodotto: dalla ricerca UX e product definition all'interaction design, UI ad alta fedeltà, ",
   "body1bold3": "design system, prototipazione e handoff agli sviluppatori",
   "body1suffix": ".",
   "body2": "Come unica designer per un prodotto Web3 in fase early, ho contribuito a scalare la piattaforma a oltre 11.000 utenti, con una crescita del 200% mese su mese nelle registrazioni e un aumento del 500% nei depositi dopo il lancio.",
   "body3": "Unisco product thinking, UX, systems thinking e design visivo per trasformare requisiti complessi in esperienze digitali chiare e scalabili.",
   "availability": "Disponibile per progetti freelance e ruoli full-time selezionati."
  },
  "stats": [
   {
    "value": "8+",
    "label": "Anni di esperienza"
   },
   {
    "value": "6",
    "label": "Studi e aziende"
   },
   {
    "value": "50+",
    "label": "Progetti realizzati"
   },
   {
    "value": "4",
    "label": "Paesi in cui ho lavorato"
   }
  ],
  "skills": {
   "tag": "Competenze",
   "headline": "Gli strumenti dietro il pensiero.",
   "research": "Ricerca",
   "design": "Design & Prototipazione",
   "collab": "Collaborazione",
   "researchSkills": "Le competenze: UX Strategy, User Research, Usability Testing, Personas, Journey Mapping, Visual Storytelling",
   "designSkills": "Le competenze: Wireframing, UI Design, Prototipazione, Design System, Brand Identity, Responsive Design, Interaction Design, Motion Design",
   "collabSkills": "Le competenze: Direzione Creativa, Collaborazione Cross-funzionale, Handoff agli Sviluppatori, Comunicazione con Stakeholder, Allineamento di Team"
  },
  "experience": {
   "tag": "Esperienza",
   "headline": "Cresciuta negli studi, affinata sui progetti reali."
  },
  "howIWork": {
   "headline": "Come lavoro",
   "tagline": "Niente ego. Niente rumore. Solo buon lavoro.",
   "cards": [
    {
     "title": "Ascolto\nprima.",
     "desc": "Da Deriv, il brief era “progettare un onboarding migliore.” Il vero problema era che i nuovi utenti non capivano cosa facesse davvero la piattaforma né come esercitarsi in sicurezza; quindi abbiamo progettato un account demo prima ancora di toccare il flusso di onboarding."
    },
    {
     "title": "Capisco.",
     "desc": "Da Safarestan, gli utenti abbandonavano prima di completare la ricerca di un volo. Non era un problema visivo. La logica dei filtri restituiva risultati senza uscita e senza spiegazioni; gli utenti presumevano che non ci fossero voli, non che i filtri fossero troppo stretti."
    },
    {
     "title": "Esploro\nin ampiezza.",
     "desc": "Da Aura Medical Clinic, le prime tre direzioni esplorate erano tutte sbagliate; troppo clinica, troppo lusso, troppo generica. La quarta ha funzionato perché ho smesso di guardare i riferimenti medicali e ho iniziato a guardare l'hospitality."
    },
    {
     "title": "Progetto\ncon chiarezza.",
     "desc": "In Resilience Agency, mantengo librerie di componenti su oltre 30 siti clienti attivi contemporaneamente. La chiarezza nel sistema significa che ogni schermata può essere costruita in modo coerente senza ridiscutere le decisioni."
    },
    {
     "title": "Consegno\nbene.",
     "desc": "Da Starcks, sono rimasta coinvolta nello sviluppo in ogni sprint. Quando il file Figma ha raggiunto 350MB ho ricostruito l'intero sistema da zero; 70MB, stessa copertura, handoff più veloce."
    }
   ]
  },
  "offTheClock": {
   "tag": "FUORI ORARIO",
   "headline": "Sempre in movimento, in modo diverso.",
   "body1": "Quando non sto progettando, sono di solito a inseguire il movimento.",
   "body2": "Correndo lunghe distanze, partecipando a maratone, spingendo su percorsi ciclistici, o facendomi battere dal mio cane al parco.",
   "body3": "Queste cose mi mantengono lucida, paziente ed energica, e si rivela molto utile anche nel design."
  }
 },
 "contact": {
  "nav": {
   "start": "Iniziamo a parlare",
   "help": "Cosa posso fare",
   "email": "Preferisci l'email"
  },
  "hero": {
   "title1": "I GRANDI PROGETTI",
   "title2": "INCONTRANO IL GRANDE DESIGN.",
   "leadHi": "Ah, sei qui. ",
   "leadAccent": "Buon segno.",
   "body": "Che tu stia costruendo un prodotto, rinfrescando un brand, migliorando un flusso utente o partendo da un'idea ancora confusa, mi piacerebbe sentirne parlare.",
   "caption": "Dimmi a cosa stai lavorando. Ci penso io alla chiarezza."
  },
  "form": {
   "sectionTitle": "Inizia la conversazione",
   "heading1": "Qualche dettaglio.",
   "heading2": "Senza pressione.",
   "labels": {
    "name": "Nome *",
    "email": "Email *",
    "company": "Azienda / Brand",
    "projectType": "Tipo di Progetto",
    "budget": "Budget / Tempistiche",
    "message": "Messaggio *"
   },
   "placeholders": {
    "name": "Il tuo nome",
    "email": "tuo@email.com",
    "company": "Da dove stai costruendo?",
    "projectType": "Product design, branding, sito web, UX audit…",
    "budget": "Facoltativo, ma utile",
    "message": "Dimmi cosa stai creando, sistemando o sognando."
   },
   "submit": "Invia messaggio",
   "sending": "Invio in corso…",
   "sent": "Inviato ✓",
   "success": "Messaggio inviato! Ti risponderò a breve."
  },
  "help": {
   "title": "Come posso aiutarti?",
   "caption": "Dalla prima idea alla rifinitura finale.",
   "items": [
    "Product Design",
    "UI/UX Design",
    "Brand Identity",
    "Web Design",
    "Design System",
    "Ricerca UX",
    "Direzione Creativa",
    "Visual per Campagne",
    "Template Social Media"
   ]
  },
  "preferEmail": {
   "title": "Preferisci l'email?",
   "heading1": "Anche andare dritto al punto funziona.",
   "heading2": "Per collaborazioni, progetti freelance o opportunità di design:"
  },
  "closingBanner": {
   "headline": "Le buone idee meritano più che “semplici visual.”",
   "body": "Meritano un design che funziona."
  }
 },
 "journal": {
  "nav": {
   "shapes": "Cosa lo plasma",
   "learning": "Cosa sto imparando",
   "howIThink": "Come penso",
   "inProgress": "In corso",
   "outside": "Fuori dallo schermo",
   "letsConnect": "Connettiamoci"
  },
  "hero": {
   "title1": "Oltre",
   "title2": "il Design",
   "body1": "Il design non si ferma agli schermi.",
   "body2": "È plasmato da come pensi, osservi e ti muovi nel mondo.",
   "caption": "Più del semplice lavoro."
  },
  "shapes": {
   "title": "Cosa plasma il lavoro",
   "itemTitle": "Il design non inizia in Figma.",
   "itemBody": "Inizia con l'osservazione, le domande e la comprensione di come le persone pensano e si comportano davvero. Gli strumenti vengono dopo, molto dopo.",
   "itemFooterLead": "Rendere le cose chiare, utili e naturali, ",
   "itemFooterAccent": "anche quando non lo sono."
  },
  "learning": {
   "title": "Cosa sto imparando in questo momento",
   "items": [
    {
     "name": "Product Thinking",
     "caption": "Sistemi, non schermate"
    },
    {
     "name": "Behavioral Design",
     "caption": "Perché le persone fanno ciò che fanno"
    },
    {
     "name": "Sistemi Centrati sull'Umano",
     "caption": "Costruire per persone reali"
    },
    {
     "name": "AI nell'UX",
     "caption": "Progettare con l'intelligenza"
    },
    {
     "name": "Claude & AI Tools",
     "caption": "Il prompting come competenza di design"
    }
   ]
  },
  "howIThink": {
   "title": "Come penso",
   "caption": "Un insieme di convinzioni a cui torno, non regole, ma istinti affinati con la pratica.",
   "beliefs": [
    "Mi pongo domande prima di progettare.",
    "Semplifico prima di decorare.",
    "Testo prima di fidarmi.",
    "Progetto per la chiarezza, non per le tendenze.",
    "Mi concentro su ciò che funziona, non su ciò che sembra impressionante."
   ]
  },
  "inProgress": {
   "title": "In corso",
   "headline1": "Ancora nessun talk.",
   "headline2": "Ma sta cambiando.",
   "items": [
    "Scrivere analisi di case study",
    "Condividere intuizioni di design",
    "Esplorare un product thinking più profondo",
    "Preparare talk e contenuti futuri"
   ]
  },
  "outside": {
   "title": "Fuori dallo schermo",
   "body": "Alcune delle idee migliori non nascono alla scrivania. Nascono correndo lunghe distanze, pedalando su strade tranquille o semplicemente allontanandosi abbastanza da pensare davvero.",
   "line1": "Il movimento",
   "line2": "crea spazio.",
   "line3": "Lo spazio crea",
   "line4": "idee migliori."
  }
 },
 "aura": {
  "nav": {
   "overview": "Overview",
   "challenges": "Sfide",
   "toolkit": "Toolkit",
   "methodology": "Approccio",
   "phase1": "UX Research",
   "phase2": "Branding",
   "phase3": "Social Media",
   "phase4": "Sito Web",
   "phase5": "Dev"
  },
  "hero": {
   "title": "Aura medical clinic",
   "projectType": "Tipo di progetto",
   "tags": "UI DESIGN | BRAND IDENTITY DESIGN | GRAPHIC DESIGNER",
   "aboutTag": "Il progetto",
   "aboutBody1prefix": "Aura Medical Clinic è una ",
   "aboutBody1bold1": "clinica di medicina estetica",
   "aboutBody1mid": " nata per valorizzare la bellezza naturale e promuovere il ",
   "aboutBody1bold2": "benessere psicofisico",
   "aboutBody1suffix": " attraverso trattamenti avanzati e non invasivi. Il progetto si è concentrato sul costruire un'identità visiva e una direzione digitale che posizionino Aura come professionale e al tempo stesso accogliente, traducendo la credibilità medica in un sistema di brand che comunica calore, fiducia ed eleganza moderna. Aura è un cliente di Resilience Agency e tutto il lavoro svolto per questo progetto è stato realizzato sotto i diritti e la direzione di Resilience Agency.",
   "viewCaseStudy": "Vedi Case Study"
  },
  "phases": {
   "phase1": "UX Research",
   "phase2": "Design del Branding",
   "phase3": "Sistema Social Media",
   "phase4": "Design del Sito",
   "phase5": "Sviluppo del Sito"
  },
  "background": {
   "tag": "Background",
   "headline": "Panoramica del progetto",
   "intro": "Come Product Designer, il mio obiettivo era costruire un brand che comunicasse autorevolezza, armonia e accessibilità, bilanciando lo storytelling del brand, la fiducia degli utenti e un design orientato alla conversione in una categoria dove le prime impressioni influenzano fortemente le decisioni.",
   "contribLabel": "I miei contributi includevano:",
   "contributions": [
    {
     "title": "Brand Design, da zero",
     "body": "Ho costruito il brand completo partendo da zero: direzione del naming, sistema del logo, palette colori, abbinamento tipografico e l'intero linguaggio grafico che definisce l'identità di Aura su ogni superficie."
    },
    {
     "title": "Design del sito",
     "body": "Ho disegnato un set completo di template social media scalabili, post, story e copertine reels, estendendo il brand system ai canali di contenuto mantenendo la coerenza visiva su ogni formato."
    },
    {
     "title": "Marketing & Communication Design",
     "body": "Ho disegnato un set completo di template social media scalabili, post, story e copertine reels, estendendo il brand system ai canali di contenuto mantenendo la coerenza visiva su ogni formato."
    },
    {
     "title": "Sviluppo del sito",
     "body": "Ho portato il progetto fino al deployment live, costruendo e pubblicando il sito end-to-end con Webflow, gestendo responsività, interazioni e QA finale per consegnare una presenza digitale pronta per la produzione."
    }
   ],
   "callout": "Il design finale posiziona Aura come una clinica che offre più di trattamenti: offre un'esperienza di cura sicura, moderna e personalizzata, dal primo touchpoint del brand fino alla conferma della prenotazione."
  },
  "obstacles": {
   "tag": "Ostacoli",
   "headline": "Sfide del progetto",
   "items": [
    {
     "label": "Sfida 01",
     "title": "Costruire fiducia in un settore sensibile",
     "body": "La medicina estetica richiede una forte percezione di professionalità, sicurezza e competenza. Il brand doveva rassicurare gli utenti immediatamente, prima ancora che leggessero una parola di copy."
    },
    {
     "label": "Sfida 02",
     "title": "Evitare un'estetica clinica fredda",
     "body": "Sebbene la credibilità fosse essenziale, l'identità visiva doveva anche sentirsi accogliente, moderna e umana, trovando un equilibrio tra autorità medica e calore accessibile."
    },
    {
     "label": "Sfida 03",
     "title": "Creare distinzione in un mercato saturo",
     "body": "Molte cliniche usano codici visivi simili: palette beige, logo serif generici, branding ispirato al lusso. Aura aveva bisogno di un'identità più forte e memorabile per distinguersi."
    },
    {
     "label": "Sfida 04",
     "title": "Progettare per decisioni emotive",
     "body": "Gli utenti non confrontano solo i trattamenti, valutano anche se la clinica si sente sicura, credibile e allineata ai loro valori personali. Il design doveva rispondere a questo livello emotivo."
    }
   ]
  },
  "toolkit": {
   "tag": "Stack",
   "headline": "Toolkit",
   "research": "Ricerca",
   "design": "Design & Prototipazione",
   "collab": "Collaborazione"
  },
  "methodology": {
   "tag": "Metodologia",
   "headline1": "Il mio",
   "headline2": "Approccio",
   "body": "Ho portato Aura da zero al live, costruendo il brand, disegnando il sistema social media, progettando il sito e sviluppandolo fino al lancio. Ogni fase è stata informata da quella precedente, garantendo che il prodotto finale fosse coerente, consistente e intenzionale in ogni touchpoint.",
   "pills": [
    "Agile",
    "User-Centric",
    "Data-Driven"
   ]
  },
  "phase1Background": {
   "tag": "Background",
   "body1": "Aura è una piattaforma digitale progettata per una clinica di medicina estetica, che mira a presentare servizi, competenze e valori del brand attraverso un'esperienza online chiara e affidabile.",
   "body2": "Il progetto si è concentrato sul creare una forte identità di brand e un'interfaccia utente intuitiva che comunichi professionalità, sicurezza ed estetica moderna. Attraverso UX e design visivo, l'obiettivo era costruire fiducia, presentare chiaramente le informazioni sui trattamenti e guidare i visitatori in modo fluido verso il contatto con la clinica o la richiesta di servizi.",
   "researchGoals": {
    "title": "Obiettivi di ricerca",
    "intro": "La ricerca mirava a identificare come il sito di una clinica può:",
    "bullets": [
     "Costruire fiducia rapidamente",
     "Comunicare professionalità senza sentirsi freddi",
     "Rendere le informazioni sui trattamenti facili da capire",
     "Supportare le richieste di consulenza attraverso un user journey chiaro",
     "Riflettere un'esperienza di brand premium ma accessibile"
    ]
   }
  },
  "methodologies": {
   "tag": "Metodologie",
   "chips": [
    "Ricerca primaria",
    "Ricerca secondaria",
    "Information Architecture"
   ]
  },
  "secondaryResearch": {
   "tag": "Ricerca secondaria",
   "cards": [
    {
     "title": "Cosa so già?",
     "items": [
      "La fiducia si costruisce attraverso credibilità visiva e tono di voce caldo",
      "Le prime impressioni sui siti delle cliniche influenzano molto l'intenzione di prenotare",
      "Gli utenti hanno bisogno di informazioni sui servizi chiare e senza gergo",
      "L'esperienza mobile è critica per le cliniche estetiche",
      "La social proof (recensioni, prima/dopo) guida la conversione"
     ]
    },
    {
     "title": "Cosa non so?",
     "items": [
      "Quale tono visivo gli utenti associano a sicurezza vs. lusso",
      "Come gli utenti navigano le pagine dei trattamenti e fanno confronti",
      "Quale livello di dettaglio clinico è rassicurante vs. travolgente",
      "Come diversi gruppi demografici rispondono a palette verdi vs. neutre"
     ]
    },
    {
     "title": "Come si presenta il successo?",
     "items": [
      "Gli utenti si sentono rassicurati e sicuri nei primi secondi di permanenza sul sito",
      "Il percorso di prenotazione/richiesta è chiaro e senza attriti",
      "Il brand si sente sia professionale che umano, non freddo o generico",
      "L'identità è distintiva e coerente su tutti i touchpoint"
     ]
    }
   ]
  },
  "personas": {
   "tag": "User Personas",
   "bioLabel": "Bio",
   "goalsLabel": "Obiettivi",
   "frustrationsLabel": "Frustrazioni",
   "ageLabel": "Età:",
   "educationLabel": "Formazione:",
   "occupationLabel": "Occupazione:",
   "items": [
    {
     "heading": "Persona #1",
     "name": "Giulia Rossi",
     "age": "34",
     "education": "Laurea triennale in Marketing",
     "occupation": "Marketing Manager",
     "bio": "Giulia vive a Roma e lavora in un ambiente corporate frenetico dove l'aspetto e la sicurezza giocano un ruolo importante nelle interazioni professionali. È interessata a trattamenti estetici che la aiutino a mantenere un look fresco e naturale senza cambiamenti drastici. Tuttavia, è cauta nella scelta delle cliniche e preferisce posti che comunichino professionalità, trasparenza e competenza medica.",
     "quote": "“Voglio miglioramenti sottili che mi facciano sentire sicura, ma devo fidarmi della clinica prima ancora di pensare a prenotare.”",
     "goals": [
      "Migliorare l'aspetto in modo naturale e sottile",
      "Scegliere una clinica di cui fidarsi professionalmente",
      "Capire chiaramente i trattamenti prima di impegnarsi",
      "Prenotare una consulenza con sicurezza"
     ],
     "frustrations": [
      "Molte cliniche sembrano troppo commerciali o superficiali",
      "Le informazioni sui trattamenti sono spesso poco chiare o troppo tecniche",
      "Mancanza di prove visibili di competenza medica"
     ]
    },
    {
     "heading": "Persona #2",
     "name": "Chiara Bianchi",
     "age": "29",
     "education": "Laurea magistrale in Psicologia",
     "occupation": "Insegnante di Yoga & Wellness Coach",
     "bio": "Chiara vive a Roma e lavora nell'industria del wellness, dove valorizza equilibrio, cura di sé e autenticità. È interessata a trattamenti estetici che si allineino alla sua filosofia di benessere naturale e fiducia in sé. Invece di trasformazioni drastiche, preferisce trattamenti delicati che esaltino i suoi tratti naturali e supportino il suo senso complessivo di cura di sé.",
     "quote": "“Per me la bellezza è sentirsi equilibrate e sicure, non cambiare chi sono.”",
     "goals": [
      "Trovare una clinica allineata a una visione olistica della bellezza",
      "Sentirsi a proprio agio e supportata durante il processo decisionale",
      "Scegliere trattamenti che esaltino i tratti naturali"
     ],
     "frustrations": [
      "Molti brand di bellezza promuovono standard di bellezza irrealistici",
      "Gli ambienti clinici possono sembrare freddi o intimidatori",
      "Preferisce essere guidata piuttosto che subire pressioni di vendita"
     ]
    }
   ]
  },
  "projectGoals": {
   "tag": "Obiettivi del progetto",
   "intro": "Il progetto è stato guidato da tre livelli di obiettivi interconnessi, brand, UX e business, ognuno ha informato direttamente le decisioni di design per il sistema di identità di Aura.",
   "cards": [
    {
     "title": "Obiettivi di brand",
     "items": [
      "Costruire un'identità di clinica riconoscibile e affidabile",
      "Comunicare professionalità e innovazione",
      "Creare distinzione nel mercato della medicina estetica",
      "Esprimere cura, autenticità e affidabilità"
     ]
    },
    {
     "title": "Obiettivi UX",
     "items": [
      "Migliorare la chiarezza dell'information architecture",
      "Ridurre la frizione emotiva nel percorso di prenotazione",
      "Creare un'esperienza digitale calma e intuitiva",
      "Supportare le richieste di consulenza attraverso un design centrato sulla fiducia"
     ]
    },
    {
     "title": "Obiettivi di business",
     "items": [
      "Rafforzare credibilità e brand awareness",
      "Aumentare le richieste di consulenza qualificate",
      "Migliorare la fiducia degli utenti prima del contatto",
      "Creare una base scalabile per la crescita digitale futura"
     ]
    }
   ]
  },
  "logo": {
   "tag": "Logo Concept",
   "pictogramTitle": "Pittogramma",
   "pictogramBodyPrefix": "Il pittogramma combina un ",
   "pictogramBold1": "fiore stilizzato",
   "pictogramMid": " (che rappresenta cura, benessere e bellezza naturale) con la ",
   "pictogramBold2": "lettera A",
   "pictogramBodySuffix": " che richiama il nome del brand Aura, fusi in un marchio visivo armonioso, morbido, iconico e distintivo.",
   "geometricNote": "Curve e proporzioni basate su una logica geometrica ispirata al teorema di Pitagora, donando al logo un senso di equilibrio, struttura e raffinatezza.",
   "logotypeTitle": "Logotipo",
   "logotypeBodyPrefix": "Il logotipo è composto da ",
   "logotypeBold1": "Aura in Mrigny Bold",
   "logotypeMid": " con ",
   "logotypeBold2": "Medical Clinic",
   "logotypeBodySuffix": " come riga secondaria in uno stile più leggero. Questa gerarchia rende il logo autorevole, elegante, leggibile e contemporaneo, con una struttura tipografica raffinata.",
   "attributeTags": [
    "Autorevole",
    "Contemporaneo",
    "Elegante",
    "Leggibile"
   ]
  },
  "colorStrategy": {
   "tag": "Color Strategy",
   "colors": [
    {
     "name": "Verde Scuro Primario",
     "associations": [
      "Professionalità",
      "Fiducia",
      "Stabilità",
      "Calma",
      "Autorevolezza"
     ]
    },
    {
     "name": "Verde Salvia Secondario",
     "associations": [
      "Equilibrio",
      "Cura",
      "Eleganza naturale",
      "Accessibilità"
     ]
    },
    {
     "name": "Neutro Chiaro",
     "associations": [
      "Trasparenza",
      "Delicatezza",
      "Visual ariosi",
      "Vibe moderna"
     ]
    }
   ],
   "callout": "Insieme, la palette crea un equilibrio visivo tra affidabilità medica e serenità naturale, supportando il posizionamento di Aura come una clinica avanzata e professionale, ma mai intimidatoria."
  },
  "typography": {
   "tag": "Typography Strategy",
   "dmSerifBody": "Serif transitional ad alto contrasto per i titoli hero, gli headline di campagna, momenti editoriali e applicazioni in stile poster. Dettagli raffinati e proporzioni eleganti danno una presenza premium ed editoriale più forte.",
   "marignyBody": "Aggiunge calore e personalità su body copy, navigazione ed elementi UI. Insieme a DM Serif Display, l'abbinamento supporta il tono di voce di Aura: accessibile, empatico, moderno e autorevole."
  },
  "phase3": {
   "intro": "Con la base del brand definita, ho tradotto l'identità in un sistema scalabile di template social media, pensato per dare al team di contenuti della clinica un linguaggio visivo coerente e on-brand su ogni formato di post.",
   "marketingTag": "Strategia di marketing",
   "marketingBody": "Il sistema visivo è stato progettato per estendersi coerentemente su più touchpoint del brand, sia digitali che fisici, garantendo che Aura possa mantenere una presenza coesa e riconoscibile in ogni interazione con il suo pubblico.",
   "items": [
    "Template per i post del feed per highlight di servizi e promozioni",
    "Template per le copertine di story e reels",
    "Linee guida del brand",
    "Materiale stampato",
    "Materiali in clinica"
   ]
  },
  "phase4": {
   "intro": "Ho portato il brand nello spazio digitale progettando l'intera esperienza del sito, dall'information architecture e dalla gerarchia dei contenuti fino ai wireframe e alle schermate UI ad alta fedeltà.",
   "tokensTag": "Design Tokens & Componenti UI",
   "tokensBody": "Il sistema di token completo definito per il sito Aura, copre colore, tipografia, spacing, radius, shadow, motion e tutti i componenti UI core come implementati.",
   "dsTitle": "Aura Medical Clinic, Design System",
   "tabs": [
    "Atomi",
    "Molecole",
    "Organismi"
   ],
   "atomsLabel": "Atomi, Token di Design Fondamentali",
   "moleculesLabel": "Molecole, Primitive dei Componenti UI",
   "organismsLabel": "Organismi, Sezioni UI Assemblate",
   "atomTitles": [
    "Colore",
    "Tipografia",
    "Spacing",
    "Border Radius",
    "Elevation / Shadow",
    "Motion",
    "Iconografia"
   ],
   "moleculeTitles": [
    "Pulsanti",
    "Tag & Pill",
    "Campi Modulo"
   ],
   "organismTitles": [
    "Navigazione",
    "Card Servizi",
    "Quote Banner",
    "Numeri / Statistiche",
    "Footer"
   ]
  },
  "phase5": {
   "intro": "Ho portato il progetto fino al deployment live, costruendo e lanciando il sito con Webflow, gestendo responsività, interazioni e QA per consegnare una presenza digitale pronta per la produzione.",
   "items": [
    "Build Webflow completa dai design ad alta fedeltà, implementazione pixel-accurate di layout, tipografia e colore",
    "Breakpoint responsive configurati per mobile, tablet e desktop senza degradazione del layout",
    "Micro-interazioni e animazioni di scroll che aggiungono rifinitura senza compromettere le performance",
    "Configurazione CMS per le pagine dei servizi che permette al team del cliente di aggiungere e aggiornare i trattamenti in autonomia",
    "QA cross-browser e cross-device per verificare la coerenza prima del go-live",
    "Deployment live con connessione del dominio personalizzato, metadata SEO e fondamenti di accessibilità"
   ],
   "websiteCta": {
    "title": "Sito Aura",
    "body": "Sito responsive live che mostra l'identità di brand di Aura Medical Clinic, l'esperienza dei trattamenti e il digital user journey.",
    "button": "Apri sito"
   }
  }
 }
} as unknown as typeof en;

export const legacy = en;

/** The legacy text in the current language. */
export function useLegacy(): typeof en {
  return useLang() === 'it' ? it : en;
}
