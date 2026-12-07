'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, on, route, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const cur = this.state.filter || 'All';
    const all = [
      { title: 'Starcks', line: 'Turning football fandom into a digital economy.', type: 'Web App', cat: 'Product', role: 'Product & Visual Designer', img: '/images/shared/cover-starcks.webp', href: 'Starcks.dc.html', tint: '#1b1a1a' },
      { title: 'Mellow PMU', line: 'A permanent make-up brand with a Bratz attitude.', type: 'Brand identity', cat: 'Branding', role: 'Brand Designer', img: '/images/shared/cover-mellow.webp', href: 'Mellow.dc.html', tint: '#fd439f' },
      { title: 'Lumen', line: 'A logo where the m becomes a filament of light.', type: 'Logo design', cat: 'Branding', role: 'Brand Designer', img: '/images/portfolio/cover-lumen.webp', href: 'Lumen.dc.html', tint: '#1a1a1a' },
      { title: 'Miya Medicina Estetica', line: 'A calm clinic identity where a leaf becomes the I.', type: 'Brand identity', cat: 'Branding', role: 'Brand Designer', img: '/images/shared/miya-reception.webp', href: 'Miya.dc.html', tint: '#19526b' },
      { title: 'Studio Alibrandi', line: 'A dental studio since 1985, in one calm digital experience.', type: 'Website + design system', cat: 'Web', role: 'Product Designer', img: '/images/portfolio/cover-alibrandi.webp', href: 'Alibrandi.dc.html', tint: '#ffffff' },
      { title: 'Giorgelle', line: 'Six beauty stores, one confident digital identity.', type: 'E-commerce + design system', cat: 'Web', role: 'Product Designer', img: '/images/shared/cover-giorgelle.webp', href: 'Giorgelle.dc.html', tint: '#ffffff' },
      { title: 'Aura Medical Clinic', line: 'Building trust for a modern aesthetic clinic.', type: 'Brand + Web', cat: 'Branding', role: 'Product & Brand Designer', img: '/images/portfolio/cover-aura.webp', href: 'Aura.dc.html', tint: '#1b1a1a' },
      { title: 'Deriv', line: 'Rebranding a trading pioneer for a new era.', type: 'Rebrand', cat: 'Product', role: 'Product & Visual Designer', img: '/images/portfolio/cover-deriv.webp', href: 'Deriv.dc.html', tint: '#1b1a1a' },
      { title: 'Safarestan', line: 'Simplifying travel booking in a crowded market.', type: 'UX / UI', cat: 'Product', role: 'Product & Visual Designer', img: '/images/portfolio/cover-safarestan.webp', href: 'Safarestan.dc.html', tint: '#1b1a1a' },
    ].map((p, i) => Object.assign({}, p, { num: String(i + 1).padStart(2, '0'), hasImg: !!p.img, empty: !p.img }));
    const cats = ['All', 'Product', 'Branding', 'Web'];
    const filters = cats.map((c) => {
      const on = c === cur;
      return {
        label: c,
        count: c === 'All' ? all.length : all.filter((p) => p.cat === c).length,
        on: on ? 'true' : 'false',
        bg: on ? '#f5f5ff' : 'transparent',
        fg: on ? '#0d0d0d' : '#f5f5ff',
        border: on ? '#f5f5ff' : 'rgba(245,245,255,0.25)',
        pick: () => this.setState({ filter: c })
      };
    });
    const shown = cur === 'All' ? all : all.filter((p) => p.cat === cur);
    return { filters, shown };
  }
}

const css = "body{margin:0;background:#0d0d0d}\na{color:#f5f5ff}a:hover{color:#23e4a1}\n.card{text-decoration:none}\n.card .shot{transition:transform .9s cubic-bezier(.22,1,.36,1)}\n.card:hover .shot{transform:scale(1.04)}\n.card .go{transition:transform .4s ease,background .3s ease}\n.card:hover .go{transform:rotate(45deg);background:#23e4a1;color:#0d0d0d}\n@media (max-width:760px){\n.grid{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.ptitle{font-size:56px !important}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function PortfolioPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <header className={"wrapx"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px", gap: "24px", flexWrap: "wrap" }}>
          {" "}
          <Link href="/" style={{ textDecoration: "none", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", color: "#f5f5ff" }}>
            Rojin Rokhosh
          </Link>
          {" "}
          <nav aria-label={"Main"} style={{ display: "flex", gap: "28px", flexWrap: "wrap", fontSize: "14px" }}>
            {" "}
            <Link href="/about" style={{ textDecoration: "none" }}>
              About
            </Link>
            {" "}
            <Link href="/portfolio" style={{ textDecoration: "none", color: "#23e4a1" }}>
              Portfolio
            </Link>
            {" "}
            <Link href="/beyond-design" style={{ textDecoration: "none" }}>
              Beyond Design
            </Link>
            {" "}
            <a href={"#"} style={{ textDecoration: "none" }}>
              Resume
            </a>
            {" "}
            <Link href="/contact" style={{ textDecoration: "none" }}>
              Contact
            </Link>
            {" "}
          </nav>
          {" "}
        </header>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "48px 48px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <h1 className={"ptitle"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "120px", lineHeight: "0.9", letterSpacing: "-3px", textTransform: "uppercase" }}>
              Selected
              <br />
              <span style={{ color: "#23e4a1" }}>
                work
              </span>
            </h1>
            {" "}
            <p style={{ margin: "0", maxWidth: "360px", fontSize: "18px", lineHeight: "1.5", color: "#cdcecd" }}>
              The work is in here. So are the decisions behind it. Fintech, Web3, healthcare and brand.
            </p>
            {" "}
          </div>
          {" "}
          <div role={"group"} aria-label={"Filter projects"} style={{ display: "flex", gap: "10px", flexWrap: "wrap", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            {" "}
            {(v.filters ?? []).map((f: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} onClick={f.pick} aria-pressed={f.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: `1px solid ${f.border}`, background: f.bg, color: f.fg, font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
                  {f.label}{" "}
                  <span style={{ opacity: "0.6" }}>
                    {f.count}
                  </span>
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box" }}>
          {" "}
          <div className={"grid"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "56px 32px" }}>
            {" "}
            {(v.shown ?? []).map((p: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <Link className={"card"} href={route(p.href)} style={{ display: "flex", flexDirection: "column", gap: "20px", color: "#f5f5ff" }}>
                  {" "}
                  <div style={{ position: "relative", aspectRatio: "16 / 10", borderRadius: "24px", overflow: "hidden", background: p.tint }}>
                    {" "}
                    {on(p.hasImg) && (
                      <>
                      {" "}
                      <img className={"shot"} src={p.img} alt={`${p.title} project cover`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      {" "}
                      </>
                    )}
                    {" "}
                    {on(p.empty) && (
                      <>
                      {" "}
                      <div style={{ position: "absolute", inset: "16px", border: "1.5px dashed rgba(245,245,255,0.3)", borderRadius: "16px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", color: "#b3b3b3", fontSize: "14px", textAlign: "center" }}>
                        {" "}
                        <svg aria-hidden={"true"} width={"28"} height={"28"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <rect x={"3"} y={"4"} width={"18"} height={"16"} rx={"2"} />
                          <path d={"M3 16l5-5 4 4 3-3 6 6"} />
                        </svg>
                        {" "}
                        <span>
                          [COVER IMAGE: SEND MOCKUP]
                        </span>
                        {" "}
                      </div>
                      {" "}
                      </>
                    )}
                    {" "}
                    <span style={{ position: "absolute", left: "16px", top: "16px", padding: "8px 14px", borderRadius: "999px", background: "rgba(13,13,13,0.85)", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                      {p.type}
                    </span>
                    {" "}
                    <span className={"go"} style={{ position: "absolute", right: "16px", top: "16px", width: "48px", height: "48px", borderRadius: "999px", background: "rgba(13,13,13,0.85)", color: "#f5f5ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {" "}
                      <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                        <path d={"M7 17L17 7M8 7h9v9"} />
                      </svg>
                      {" "}
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                    {" "}
                    <span style={{ fontSize: "14px", color: "#818181", paddingTop: "8px" }}>
                      {p.num}
                    </span>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", flexGrow: "1", minWidth: "0" }}>
                      {" "}
                      <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "34px", lineHeight: "1.05" }}>
                        {p.title}
                      </p>
                      {" "}
                      <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.45", color: "#cdcecd" }}>
                        {p.line}
                      </p>
                      {" "}
                      <p style={{ margin: "0", fontSize: "13px", color: "#818181" }}>
                        {p.role}
                      </p>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "72px 48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", textAlign: "center" }}>
          {" "}
          <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1", textTransform: "uppercase" }}>
            Good ideas deserve
            <br />
            <span style={{ color: "#9798fe" }}>
              great execution.
            </span>
          </p>
          {" "}
          <Link href="/contact" style={{ height: "52px", padding: "0 28px", borderRadius: "999px", background: "#23e4a1", color: "#0d0d0d", fontWeight: "600", fontSize: "15px", textDecoration: "none", display: "flex", alignItems: "center" }}>
            Contact me
          </Link>
          {" "}
        </section>
        {" "}
      </div>
      {" "}
    </>
  );
}
