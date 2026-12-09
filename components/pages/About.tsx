'use client';

import { useState } from 'react';
import { useLegacy } from '@/lib/legacy';
import { useLang, useT } from '@/lib/i18n';
import { ClosingBanner, SitePage, tint } from '@/components/site/SiteChrome';
import DotPortrait from '@/components/site/DotPortrait';

const PAL = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];

/* Experience, from the English and Italian CVs. */
const JOBS = [
 {
  "title": "Senior Product & UX/UI Designer",
  "company": "Resilienceagency.it",
  "place": {
   "en": "Rome, Italy",
   "it": "Roma, Italia"
  },
  "period": {
   "en": "May 2025 to present",
   "it": "Mag 2025 – oggi"
  },
  "bullets": {
   "en": [
    "Lead end-to-end digital product design for 30+ client websites across healthcare, hospitality, beauty, transport, and professional services, translating business requirements into UX strategy, information architecture, flows, prototypes, and high-fidelity UI through delivery.",
    "Build scalable design systems, component libraries, and design documentation across concurrent projects, improving consistency and enabling faster design and development delivery.",
    "Work directly with developers and business stakeholders to translate requirements into responsive, user-centred digital experiences, resolve implementation issues, and maintain design quality through delivery.",
    "Lead visual and brand direction across client projects, including 10 complete brand identities covering logo systems, typography, colour, and visual guidelines aligned with business positioning.",
    "Use Mixpanel analytics, session replays, and heatmaps to analyze user behavior and identify UX improvements, informing design iterations through behavioral data."
   ],
   "it": [
    "Gestisco la progettazione end-to-end di oltre 30 siti e prodotti digitali nei settori healthcare, hospitality, beauty, trasporti e servizi professionali, dalla strategia UX e Information Architecture fino a user flow, prototipi, UI e handoff verso lo sviluppo.",
    "Collaboro direttamente con sviluppatori e stakeholder per tradurre requisiti di business in esperienze digitali responsive, risolvere problemi di implementazione e mantenere la qualità del design durante lo sviluppo.",
    "Coordino la direzione visiva e di brand di diversi progetti, incluse 10 identità complete con sistemi di logo, tipografia, colore e linee guida visive."
   ]
  }
 },
 {
  "title": "Senior Product & UX/UI Designer",
  "company": "Starcks.io",
  "place": {
   "en": "Rome, Italy",
   "it": "Roma, Italia"
  },
  "period": {
   "en": "Feb 2023 to May 2025",
   "it": "Feb 2023 – Mag 2025"
  },
  "bullets": {
   "en": [
    "Owned end-to-end product design for THE GAME, a mobile-first Web3 fantasy football platform, from product concept and UX definition through launch and iteration. As the sole designer, helped scale the product to 11,000+ users, contributing to 200% month-on-month registration growth and a 500% increase in deposits after launch.",
    "Partnered with product managers and engineers across discovery, feature definition, prototyping, validation, implementation, and iteration, using design to identify product and usability issues.",
    "Led UX research and product discovery through competitive analysis, personas, journey mapping, and usability testing, translating findings into product decisions and interaction improvements.",
    "Designed and evolved a scalable design system with reusable components, patterns, and interaction standards across product and marketing experiences, improving consistency as the platform grew.",
    "Redesigned the corporate website and contributed to the evolution of the Starcks brand, aligning product, marketing, and visual communication across digital touchpoints."
   ],
   "it": [
    "Ho gestito end-to-end il product design di THE GAME, piattaforma Web3 mobile-first di fantasy football, dalla definizione del prodotto e della UX fino al lancio e alle iterazioni successive. Come unica designer, ho contribuito a portare il prodotto a oltre 11.000 utenti, con +200% di crescita mensile delle registrazioni e +500% di aumento dei depositi dopo il lancio.",
    "Ho collaborato con Product Manager e sviluppatori durante discovery, definizione delle funzionalità, prototipazione, validazione, implementazione e iterazione, utilizzando il design per identificare problemi di prodotto e usabilità.",
    "Ho condotto attività di UX research e product discovery attraverso analisi competitive, personas, journey mapping e usability testing, trasformando gli insight in decisioni di prodotto e miglioramenti delle interazioni.",
    "Ho progettato ed evoluto un Design System scalabile con componenti, pattern e standard di interazione riutilizzabili, garantendo coerenza tra prodotto e comunicazione digitale.",
    "Ho ridisegnato il sito corporate e contribuito all'evoluzione del brand Starcks, allineando prodotto, marketing e comunicazione visiva.",
    "Utilizzo analytics Mixpanel, session replay e heatmap per analizzare comportamento, engagement e interazioni degli utenti, individuando opportunità di miglioramento e orientando le iterazioni di design."
   ]
  }
 },
 {
  "title": "UI/UX & Visual Designer",
  "company": "Deriv.com",
  "place": {
   "en": "Cyberjaya, Malaysia",
   "it": "Cyberjaya, Malesia"
  },
  "period": {
   "en": "May 2019 to Oct 2021",
   "it": "Mag 2019 – Ott 2021"
  },
  "bullets": {
   "en": [
    "Designed digital product experiences for Deriv's global online trading platform, translating complex trading requirements into clear web and mobile interfaces through wireframes, interaction design, and interactive prototypes.",
    "Designed and maintained reusable UI, illustration, and icon libraries, integrating product assets into a consistent global design language and supporting scalable interface design across multiple platforms.",
    "Worked cross-functionally with engineering and marketing teams to translate requirements into consistent digital experiences, supporting design implementation and maintaining quality across product touchpoints.",
    "Coordinated four designers across graphic and motion design for 3 to 4 months, reviewing work, aligning priorities, and supporting consistent design quality and delivery."
   ],
   "it": [
    "Ho progettato esperienze digitali per la piattaforma globale di trading online di Deriv, trasformando requisiti complessi in interfacce web e mobile chiare attraverso wireframe, interaction design e prototipi interattivi.",
    "Ho progettato e mantenuto librerie riutilizzabili di UI, illustrazioni e icone, integrando gli asset in un linguaggio visivo globale e coerente tra diverse piattaforme.",
    "Ho collaborato con team di sviluppo e marketing per trasformare i requisiti in esperienze digitali coerenti, supportando l'implementazione e mantenendo la qualità del design.",
    "Ho coordinato per 3–4 mesi un team interdisciplinare di quattro designer tra graphic e motion design, revisionando il lavoro, allineando le priorità e supportando qualità e delivery."
   ]
  }
 },
 {
  "title": "UI/UX Designer",
  "company": "Safarestan & Irsa",
  "place": {
   "en": "Tehran, Iran",
   "it": "Teheran, Iran"
  },
  "period": {
   "en": "Mar 2018 to May 2019",
   "it": "Mar 2018 – Mag 2019"
  },
  "bullets": {
   "en": [
    "Led the UX redesign of web and mobile travel-booking experiences, restructuring trip-planning and flight-booking flows to make complex tasks clearer and easier to navigate across devices.",
    "Restructured information architecture and UX content across the platform, contributing to the improvement of core flight-booking keyword rankings from approximately 35th to 2nd position on Google.",
    "Worked closely with developers throughout implementation, providing design specifications and resolving UX and UI issues to maintain consistency between approved designs and the shipped product."
   ],
   "it": [
    "Ho guidato il redesign UX delle esperienze web e mobile di una piattaforma travel, ristrutturando i flussi di pianificazione e prenotazione per rendere più semplici e chiari i task complessi su diversi dispositivi.",
    "Ho ristrutturato l'Information Architecture e i contenuti UX della piattaforma, contribuendo al miglioramento delle principali keyword relative alla prenotazione voli da circa la 35ª alla 2ª posizione su Google.",
    "Ho collaborato con gli sviluppatori durante l'implementazione, fornendo specifiche di design e risolvendo problemi UX/UI per mantenere coerenza tra design approvato e prodotto finale."
   ]
  }
 },
 {
  "title": "UI/UX Designer",
  "company": "AVAYeRASA (Havosh)",
  "place": {
   "en": "Tehran, Iran",
   "it": "Teheran, Iran"
  },
  "period": {
   "en": "Jan 2017 to May 2018",
   "it": "Gen 2017 – Mag 2018"
  },
  "bullets": {
   "en": [
    "Designed responsive digital experiences end-to-end, from early UX exploration and wireframing through high-fidelity UI, prototyping, usability feedback, and iteration.",
    "Created developer-ready design documentation, specifications, and style guides, working directly with developers to translate designs into consistent, functional digital experience."
   ],
   "it": [
    "Ho progettato esperienze digitali responsive end-to-end, dall'esplorazione UX e wireframing fino a UI ad alta fedeltà, prototipazione, feedback di usabilità e iterazione.",
    "Ho creato documentazione di design, specifiche e style guide per lo sviluppo, collaborando direttamente con gli sviluppatori per trasformare i design in esperienze digitali coerenti e funzionali."
   ]
  }
 },
 {
  "title": "Graphic Designer & UX Generalist",
  "company": "EtoukSazan",
  "place": {
   "en": "Tehran, Iran",
   "it": "Teheran, Iran"
  },
  "period": {
   "en": "Apr 2016 to Jan 2017",
   "it": "Apr 2016 – Gen 2017"
  },
  "bullets": {
   "en": [
    "Designed UX/UI for L-Map, an early-stage startup product, conducting user research and developing wireframes, prototypes, and responsive interfaces from the initial concept.",
    "Worked directly with founders and stakeholders to translate early business requirements into practical product and UX decisions."
   ],
   "it": [
    "Ho progettato la UX/UI di L-Map, prodotto di una startup early-stage, conducendo user research e sviluppando wireframe, prototipi e interfacce responsive dalla fase iniziale del concept.",
    "Ho collaborato direttamente con founder e stakeholder per trasformare requisiti di business iniziali in decisioni concrete di prodotto e UX."
   ]
  }
 }
];

type Job = (typeof JOBS)[number];

function skills(a: ReturnType<typeof useLegacy>['about']) {
  return [
  { name: a.skills.research, list: a.skills.researchSkills.replace('The skills: ', ''), tools: 'Maze, Miro, Zoom, Google Sheets' },
  { name: a.skills.design, list: a.skills.designSkills.replace('The skills: ', ''), tools: 'Figma, Sketch, InVision, Illustrator, Photoshop, After Effects' },
  { name: a.skills.collab, list: a.skills.collabSkills.replace('The skills: ', ''), tools: 'Jira, Notion, Slack, Asana' },
  ].map((k) => ({ ...k, list: k.list.replace(/^(Le competenze|Competenze):\s*/i, '') }));
}

const extra = `
.ab-hero{display:grid;grid-template-columns:1.25fr 1fr;gap:56px;align-items:end}
.ab-photo{position:relative;aspect-ratio:4/5}
.ab-job{display:grid;grid-template-columns:260px minmax(0,1fr);gap:32px;padding:28px 0;border-top:1px solid rgba(255,255,255,0.1)}
.ab-job button{all:unset;cursor:pointer;color:#23e4a1;font-size:14px;font-weight:600}
.ab-how{display:flex;flex-wrap:wrap;gap:16px}
.ab-how .card{flex:1 1 340px;padding:26px;min-width:0}
.ab-how .h3{font-size:clamp(22px,2vw,26px)}
@media (max-width:1000px){.ab-hero{grid-template-columns:minmax(0,1fr)}}
@media (max-width:760px){.ab-job{grid-template-columns:minmax(0,1fr);gap:12px}}
`;

function Job({ job, open, toggle }: { job: Job; open: boolean; toggle: () => void }) {
  const lang = useLang();
  const t = useT();
  const bullets = job.bullets[lang];
  return (
    <div className="ab-job">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 14, color: '#818181' }}>{job.period[lang]}</span>
        <span style={{ fontSize: 14, color: '#818181' }}>{job.place[lang]}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p className="h3">{job.company}</p>
        <p style={{ margin: 0, fontSize: 16, color: '#34bec5' }}>{job.title}</p>
        <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(open ? bullets : bullets.slice(0, 1)).map((b) => (
            <li key={b} className="body">{b}</li>
          ))}
        </ul>
        {bullets.length > 1 && (
          <button type="button" onClick={toggle} aria-expanded={open}>
            {open ? t('Show less') : lang === 'it' ? `Mostra altri ${bullets.length - 1}` : `Show ${bullets.length - 1} more`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  const a = useLegacy().about;
  const t = useT();
  const lang = useLang();
  const SKILLS = skills(a);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SitePage active="About">
      <style dangerouslySetInnerHTML={{ __html: extra }} />

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
        <div className="ab-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <h1 className="h1 otl otl-white">
              {lang === 'it' ? 'Chi' : 'About'}
              <br />
              <span style={{ color: '#23e4a1' }}>{lang === 'it' ? 'sono' : 'me'}</span>
              <span className="sr-only">{t(': Rojin Rokhosh, product designer in Rome')}</span>
            </h1>
            <p style={{ margin: 0, fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 32, lineHeight: 1.15 }}>{a.hero.headline}</p>
            <p className="lead">
              {a.hero.body1prefix}
              <b style={{ color: '#f5f5ff' }}>{a.hero.body1bold1}</b>
              {a.hero.body1mid1}
              <b style={{ color: '#f5f5ff' }}>{a.hero.body1bold2}</b>
              {a.hero.body1mid2}
              <b style={{ color: '#f5f5ff' }}>{a.hero.body1bold3}</b>
              {a.hero.body1suffix}
            </p>
            <p className="body">{a.hero.body2}</p>
            <p className="body">{a.hero.body3}</p>
            <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
              <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 999, background: '#23e4a1', boxShadow: '0 0 0 6px rgba(35,228,161,0.15)' }} />
              {a.hero.availability}
            </p>
          </div>
          <div className="ab-photo">
            <DotPortrait photo="/images/home/portrait-cut.webp" alt={t('Rojin Rokhosh, portrait')} />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="grid4">
          {a.stats.map((s, i) => (
            <div key={s.label} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8, ...tint(PAL[i % 4]) }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1, color: PAL[i % 4] }}>{s.value}</span>
              <span style={{ fontSize: 16, lineHeight: 1.5, color: '#cdcecd' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p className="eyebrow">01 · {a.skills.tag}</p>
          <h2 className="h2">{a.skills.headline}</h2>
        </div>
        <div className="grid3">
          {SKILLS.map((s, i) => (
            <div key={s.name} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, borderTop: `4px solid ${PAL[(i + 1) % 4]}` }}>
              <p className="h3" style={{ color: PAL[(i + 1) % 4], fontSize: 'clamp(22px, 2.4vw, 28px)' }}>{s.name}</p>
              <p className="body">{s.list}</p>
              <p style={{ margin: 0, fontSize: 13, color: '#818181' }}>{t('Tools:')} {s.tools}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p className="eyebrow">02 · {a.experience.tag}</p>
          <h2 className="h2">{a.experience.headline}</h2>
        </div>
        <div>
          {JOBS.map((job, i) => (
            <Job key={job.company} job={job} open={open === i} toggle={() => setOpen(open === i ? null : i)} />
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="eyebrow">03 · {a.howIWork.headline}</p>
            <h2 className="h2">{a.howIWork.tagline}</h2>
          </div>
        </div>
        <div className="ab-how">
          {a.howIWork.cards.map((c, i) => (
            <div key={c.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14, ...tint(PAL[i % 4]) }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: PAL[i % 4] }}>{String(i + 1).padStart(2, '0')}</span>
              <p className="h3">{c.title.replace('\n', ' ')}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#cdcecd' }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, padding: 'clamp(24px, 5vw, 48px)', ...tint('#9798fe') }}>
          <p className="eyebrow" style={{ color: '#9798fe' }}>04 · {t('Off the clock')}</p>
          <h2 className="h2">{a.offTheClock.headline}</h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, maxWidth: 760, color: '#cdcecd' }}>
            {a.offTheClock.body1} {a.offTheClock.body2} {a.offTheClock.body3}
          </p>
        </div>
      </section>

      <ClosingBanner line1={t('Good ideas deserve')} line2={t('great execution.')} />
    </SitePage>
  );
}
