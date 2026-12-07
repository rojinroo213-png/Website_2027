'use client';

import { useState } from 'react';
import { legacy } from '@/lib/legacy';
import { ClosingBanner, SitePage } from '@/components/site/SiteChrome';
import DotPortrait from '@/components/site/DotPortrait';

const a = legacy.about;
const PAL = ['#23e4a1', '#9798fe', '#34bec5', '#FFE585'];

const JOBS = [
  {
    title: 'Senior Product & UX/UI Designer', company: 'Resilienceagency.it', place: 'Rome, Italy', period: 'May 2025 to present',
    bullets: [
      'Lead end-to-end digital product design for 30+ client websites across healthcare, hospitality, beauty, transport, and professional services, translating business requirements into UX strategy, information architecture, user flows, wireframes, prototypes, and high-fidelity UI through developer handoff.',
      'Build scalable design systems, component libraries, and design documentation across concurrent projects, improving consistency and enabling faster design and development delivery.',
      'Work directly with developers and business stakeholders to translate requirements into responsive, user-centred digital experiences, resolve implementation issues, and maintain design quality through delivery.',
      'Lead visual and brand direction across client projects, including 10 complete brand identities covering logo systems, typography, colour, and visual guidelines aligned with business positioning.',
    ],
  },
  {
    title: 'Senior Product & UX/UI Designer', company: 'Starcks.io', place: 'Rome, Italy', period: 'Feb 2023 to May 2025',
    bullets: [
      'Owned end-to-end product design for THE GAME, a mobile-first Web3 fantasy football platform, from product concept and UX definition through launch and iteration. As the sole designer, helped scale the product to 11,000+ users, contributing to 200% month-on-month registration growth and a 500% increase in deposits after launch.',
      'Partnered closely with product managers and engineers throughout discovery, feature definition, prototyping, implementation, and iteration, using design to identify product and usability issues before release.',
      'Led UX research and product discovery through competitive analysis, user personas, journey mapping, and usability testing, translating findings into product and interaction decisions.',
      'Designed and evolved a scalable design system with reusable components, patterns, and interaction standards across product and marketing experiences, improving consistency as the platform grew.',
      'Redesigned the corporate website and contributed to the evolution of the Starcks brand, aligning product, marketing, and visual communication across digital touchpoints.',
    ],
  },
  {
    title: 'UI/UX & Visual Designer', company: 'Deriv.com', place: 'Cyberjaya, Malaysia', period: 'May 2019 to Oct 2021',
    bullets: [
      "Designed digital product experiences for Deriv's global online trading platform, translating complex trading requirements into clear web and mobile interfaces through wireframes, interaction design, and interactive prototypes.",
      'Designed and maintained reusable UI, illustration, and icon libraries, integrating product assets into a consistent global design language and supporting scalable interface design across multiple platforms.',
      'Worked cross-functionally with engineering and marketing teams to translate requirements into consistent digital experiences, supporting design implementation and maintaining quality across product touchpoints.',
      'Coordinated a cross-disciplinary team of four designers across graphic and motion design for 3 to 4 months, aligning priorities, reviewing work, and coordinating marketing design delivery.',
    ],
  },
  {
    title: 'UI/UX Designer', company: 'Safarestan & Irsa', place: 'Tehran, Iran', period: 'Mar 2018 to May 2019',
    bullets: [
      'Led the UX redesign of web and mobile travel-booking experiences, restructuring trip-planning and flight-booking flows to make complex tasks clearer and easier to navigate across devices.',
      'Restructured information architecture and UX content across the platform, contributing to the improvement of core flight-booking keyword rankings from approximately 35th to 2nd position on Google.',
      'Worked closely with developers throughout implementation, providing design specifications and resolving UX and UI issues to maintain consistency between approved designs and the shipped product.',
    ],
  },
  {
    title: 'UI/UX Designer', company: 'AVAYeRASA (Havosh)', place: 'Tehran, Iran', period: 'Jan 2017 to May 2018',
    bullets: [
      'Designed responsive digital experiences end-to-end, from early UX exploration and wireframing through high-fidelity UI, prototyping, usability feedback, and iteration.',
      'Created developer-ready design documentation, specifications, and style guides, working directly with developers to translate designs into consistent, functional digital experience.',
    ],
  },
  {
    title: 'Graphic Designer & UX Generalist', company: 'EtoukSazan', place: 'Tehran, Iran', period: 'Apr 2016 to Jan 2017',
    bullets: [
      'Designed UX/UI for L-Map, an early-stage startup product, conducting user research and developing wireframes, prototypes, and responsive interfaces from the initial concept.',
      'Worked directly with founders and stakeholders to translate early business requirements into practical product and UX decisions.',
    ],
  },
];

const SKILLS = [
  { name: a.skills.research, list: a.skills.researchSkills.replace('The skills: ', ''), tools: 'Maze, Miro, Zoom, Google Sheets' },
  { name: a.skills.design, list: a.skills.designSkills.replace('The skills: ', ''), tools: 'Figma, Sketch, InVision, Illustrator, Photoshop, After Effects' },
  { name: a.skills.collab, list: a.skills.collabSkills.replace('The skills: ', ''), tools: 'Jira, Notion, Slack, Asana' },
];

const extra = `
.ab-hero{display:grid;grid-template-columns:1.25fr 1fr;gap:56px;align-items:end}
.ab-photo{position:relative;aspect-ratio:4/5}
.ab-hint{position:absolute;left:0;bottom:-6px;display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(245,245,255,0.18);background:rgba(13,13,13,0.7);font-size:13px;color:#cdcecd;pointer-events:none}
.ab-hint::before{content:'';width:7px;height:7px;border-radius:999px;background:#9798fe}
@media (hover:none){.ab-hint{font-size:0}.ab-hint::after{content:'Touch the portrait';font-size:13px}}
.ab-job{display:grid;grid-template-columns:260px minmax(0,1fr);gap:32px;padding:28px 0;border-top:1px solid rgba(255,255,255,0.1)}
.ab-job button{all:unset;cursor:pointer;color:#23e4a1;font-size:14px;font-weight:600}
.ab-how{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.ab-how .h3{font-size:21px}
@media (max-width:1000px){.ab-hero{grid-template-columns:minmax(0,1fr)}}
@media (max-width:760px){.ab-job{grid-template-columns:minmax(0,1fr);gap:12px}}
`;

function Job({ job, open, toggle }: { job: (typeof JOBS)[number]; open: boolean; toggle: () => void }) {
  return (
    <div className="ab-job">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 14, color: '#818181' }}>{job.period}</span>
        <span style={{ fontSize: 14, color: '#818181' }}>{job.place}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p className="h3">{job.company}</p>
        <p style={{ margin: 0, fontSize: 16, color: '#34bec5' }}>{job.title}</p>
        <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(open ? job.bullets : job.bullets.slice(0, 1)).map((b) => (
            <li key={b} className="body">{b}</li>
          ))}
        </ul>
        {job.bullets.length > 1 && (
          <button type="button" onClick={toggle} aria-expanded={open}>
            {open ? 'Show less' : `Show ${job.bullets.length - 1} more`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SitePage active="About">
      <style dangerouslySetInnerHTML={{ __html: extra }} />

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>
        <div className="ab-hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <h1 className="h1 otl otl-white">
              About
              <br />
              <span style={{ color: '#23e4a1' }}>me</span>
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
            <DotPortrait photo="/images/home/portrait-cut.webp" alt="Rojin Rokhosh" />
            <span className="ab-hint" aria-hidden="true">Hover the portrait</span>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="grid4">
          {a.stats.map((s, i) => (
            <div key={s.label} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8, background: PAL[i % 4], color: '#0d0d0d', border: 0 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1 }}>{s.value}</span>
              <span style={{ fontSize: 16, lineHeight: 1.5 }}>{s.label}</span>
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
              <p className="h3" style={{ color: PAL[(i + 1) % 4] }}>{s.name}</p>
              <p className="body">{s.list}</p>
              <p style={{ margin: 0, fontSize: 13, color: '#818181' }}>Tools: {s.tools}</p>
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
            <div key={c.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16, background: i % 2 === 0 ? PAL[(i / 2) % 4] : '#1b1a1a', color: i % 2 === 0 ? '#0d0d0d' : '#f5f5ff' }}>
              <span style={{ fontSize: 14, opacity: 0.7 }}>{String(i + 1).padStart(2, '0')}</span>
              <p className="h3" style={{ whiteSpace: 'pre-line' }}>{c.title}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: i % 2 === 0 ? '#0d0d0d' : '#cdcecd' }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 96 }}>
        <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, background: '#9798fe', color: '#0d0d0d', padding: 'clamp(24px, 5vw, 48px)' }}>
          <p className="eyebrow" style={{ color: '#0d0d0d' }}>04 · Off the clock</p>
          <h2 className="h2">{a.offTheClock.headline}</h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, maxWidth: 760 }}>
            {a.offTheClock.body1} {a.offTheClock.body2} {a.offTheClock.body3}
          </p>
        </div>
      </section>

      <ClosingBanner line1="Good ideas deserve" line2="great execution." />
    </SitePage>
  );
}
