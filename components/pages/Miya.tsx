'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const mode = this.state.mode || 'Light';
    const modes = ['Light', 'Dark'].map((m) => ({
      label: m,
      on: m === mode ? 'true' : 'false',
      bg: m === mode ? '#f5effb' : 'transparent',
      fg: m === mode ? '#0d1826' : '#f5effb',
      pick: () => this.setState({ mode: m })
    }));
    const pal = [
      { name: 'Petrol', hex: '#19526B', rgb: '25, 82, 107', cmyk: '77, 23, 0, 58', fg: '#f5effb', base: [25, 82, 107], dark: true },
      { name: 'Turquoise', hex: '#16BAC5', rgb: '22, 186, 197', cmyk: '89, 6, 0, 23', fg: '#0d1826', base: [22, 186, 197], dark: false },
      { name: 'Night', hex: '#0D1826', rgb: '13, 24, 38', cmyk: '66, 37, 0, 85', fg: '#f5effb', base: [13, 24, 38], dark: true },
      { name: 'Lilac White', hex: '#F5EFFB', rgb: '245, 239, 251', cmyk: '2, 5, 0, 2', fg: '#0d1826', base: [245, 239, 251], dark: false }
    ];
    const sel = this.state.sel ?? 0;
    const swatches = pal.map((p, i) => Object.assign({}, p, {
      grow: 1,
      on: i === sel ? 'true' : 'false',
      border: i === sel ? '3px solid #16bac5' : '3px solid rgba(245,239,251,0.12)',
      pick: () => this.setState({ sel: i })
    }));
    const b = pal[sel].base;
    const tints = [100, 80, 60, 40, 20, 10].map((pct) => {
      const mix = (c) => Math.round(c * pct / 100 + 255 * (1 - pct / 100));
      return { c: 'rgb(' + mix(b[0]) + ',' + mix(b[1]) + ',' + mix(b[2]) + ')', label: pct + '%', fg: pct >= 60 && pal[sel].dark ? '#ffffff' : '#0d1826' };
    });
    const pages = [
      { label: 'Home', img: '/images/miya/w-miya-home.webp', alt: 'Miya home page: hero, about, services grid, featured treatments, gallery, reviews, FAQ and contact' },
      { label: 'Services', img: '/images/miya/w-miya-services.webp', alt: 'Miya services page: eleven treatments with booking buttons' },
      { label: 'Contact', img: '/images/miya/w-miya-contact.webp', alt: 'Miya contact page: team, address, opening hours, social links and message form' }
    ];
    const wp = this.state.wp ?? 0;
    const webTabs = pages.map((pg, k) => ({
      label: pg.label,
      on: k === wp ? 'true' : 'false',
      bg: k === wp ? '#16bac5' : 'transparent',
      fg: k === wp ? '#0d1826' : '#f5effb',
      pick: () => this.setState({ wp: k })
    }));
    return {
      webTabs,
      webImg: pages[wp].img,
      webAlt: pages[wp].alt,
      webLabel: pages[wp].label,
      modes,
      proposalImg: mode === 'Light' ? '/images/miya/three.webp' : '/images/miya/three-dark.webp',
      swatches,
      tints
    };
  }
}

const css = ".sw:hover{flex-grow:2.2 !important}\nbody{margin:0;background:#0d1826}\na{color:#f5effb}a:hover{color:#16bac5}\n.zoom{transition:transform 1.2s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.025)}\n.yscroll::-webkit-scrollbar{width:6px}.yscroll::-webkit-scrollbar-thumb{background:#16bac5;border-radius:8px}\n.sw{transition:flex-grow .7s cubic-bezier(.22,1,.36,1)}\n.float{transition:transform .8s cubic-bezier(.22,1,.36,1)}\n.float:hover{transform:translateY(-10px)}\n@media (max-width:760px){\n.two{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.ytitle{font-size:56px !important}\n.swrow{flex-direction:column;height:auto !important}\n.swrow>button{min-height:120px}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function MiyaPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#0d1826", color: "#f5effb", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <header className={"wrapx"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px", gap: "24px", flexWrap: "wrap" }}>
          {" "}
          <Link href="/" style={{ textDecoration: "none", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", color: "#f5effb" }}>
            Rojin Rokhosh
          </Link>
          {" "}
          <Link href="/portfolio" style={{ textDecoration: "none", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", height: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(245,239,251,0.25)" }}>
            {" "}
            <svg aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
              <path d={"M19 12H5M11 6l-6 6 6 6"} />
            </svg>
            {" All work "}
          </Link>
          {" "}
        </header>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "48px 48px 0", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px", alignItems: "center", textAlign: "center" }}>
          {" "}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {" "}
            <span style={{ padding: "8px 14px", borderRadius: "999px", background: "#16bac5", color: "#0d1826", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
              Brand identity
            </span>
            {" "}
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(245,239,251,0.3)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Logo
            </span>
            {" "}
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(245,239,251,0.3)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Social
            </span>
            {" "}
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(245,239,251,0.3)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Web
            </span>
            {" "}
          </div>
          {" "}
          <h1 className={"ytitle"} style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "104px", lineHeight: "1", letterSpacing: "-1px", maxWidth: "1000px" }}>
            {"Beauty as "}
            <i style={{ color: "#16bac5" }}>
              harmony
            </i>
            , not as an ideal.
          </h1>
          {" "}
          <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.55", maxWidth: "620px", color: "#c9c3d6" }}>
            {"A calm identity for an aesthetic medicine clinic. One small leaf replaces the \"I\" and brings nature into the name."}
          </p>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1440px", margin: "0 auto", padding: "56px 24px 0", boxSizing: "border-box" }}>
          {" "}
          <div className={"zoom"} style={{ borderRadius: "32px", overflow: "hidden", border: "1px solid rgba(245,239,251,0.08)" }}>
            {" "}
            <img src={"/images/miya/hero.webp"} alt={"Miya Medicina Estetica logo on night blue, with three color versions"} style={{ width: "100%", display: "block" }} />
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "40px 48px 0", boxSizing: "border-box" }}>
          {" "}
          <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "20px", paddingTop: "24px", borderTop: "1px solid rgba(245,239,251,0.12)" }}>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9a93ab", textTransform: "uppercase", letterSpacing: "1px" }}>
                Client
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                Miya Medicina Estetica
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9a93ab", textTransform: "uppercase", letterSpacing: "1px" }}>
                Role
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                Brand Designer
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9a93ab", textTransform: "uppercase", letterSpacing: "1px" }}>
                Scope
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                Logo, identity, social, web
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9a93ab", textTransform: "uppercase", letterSpacing: "1px" }}>
                Year
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                [YEAR]
              </dd>
            </div>
            {" "}
          </dl>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px", alignItems: "start" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {" "}
              <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#16bac5" }}>
                01 · The name
              </p>
              {" "}
              <p style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", lineHeight: "1.15" }}>
                Myia: philosopher of Crotone, daughter of Pythagoras.
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "19px", lineHeight: "1.6", color: "#d9d3e6" }}>
              {" "}
              <p style={{ margin: "0" }}>
                The name carries wisdom, measure and the search for harmony. These ideas guide the clinic.
              </p>
              {" "}
              <p style={{ margin: "0" }}>
                Many clinics feel cold and clinical. Miya had to feel calm and airy, with the person at the center: beauty as balance between body, mind and identity.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#f5effb", color: "#0d1826", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "48px" }}>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              {" "}
              <div style={{ padding: "48px", borderRadius: "28px", background: "#ffffff", display: "flex", flexDirection: "column", gap: "20px", minHeight: "240px", justifyContent: "space-between" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#19526b", fontWeight: "600" }}>
                  Mission
                </span>
                {" "}
                <p style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontSize: "34px", lineHeight: "1.2" }}>
                  Bring science, aesthetics and wellbeing into harmony, for a natural and authentic beauty.
                </p>
                {" "}
              </div>
              {" "}
              <div style={{ padding: "48px", borderRadius: "28px", background: "#19526b", color: "#f5effb", display: "flex", flexDirection: "column", gap: "20px", minHeight: "240px", justifyContent: "space-between" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#8fe3ea", fontWeight: "600" }}>
                  Vision
                </span>
                {" "}
                <p style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontSize: "34px", lineHeight: "1.2" }}>
                  A reference for conscious aesthetic medicine, where science and beauty meet.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px", alignItems: "center" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#19526b", fontWeight: "600" }}>
                  02 · The leaf
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "80px", lineHeight: "0.95" }}>
                  {"The "}
                  <i style={{ color: "#19526b" }}>
                    I
                  </i>
                  {" becomes a leaf"}
                </h2>
                {" "}
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "#3a4658" }}>
                  {"A serif name for elegance and balance. One leaf in place of the \"I\" adds nature, purity and origin. Simple, but full of meaning."}
                </p>
                {" "}
              </div>
              {" "}
              <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden" }}>
                <img src={"/images/miya/miya-leaf-logo.webp"} alt={"The name MIYA, the leaf, and the final mark with the leaf as the letter I"} style={{ width: "100%", display: "block" }} />
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#16bac5" }}>
                03 · Three directions
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Proposals
              </h2>
              {" "}
            </div>
            {" "}
            <div role={"group"} aria-label={"Show proposals on"} style={{ display: "flex", gap: "8px" }}>
              {" "}
              {(v.modes ?? []).map((m: any, i0: number) => (
                <Fragment key={i0}>
                  {" "}
                  <button type={"button"} onClick={m.pick} aria-pressed={m.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid #f5effb", background: m.bg, color: m.fg, font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
                    {m.label}
                  </button>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", padding: "32px" }}>
            {" "}
            <img src={v.proposalImg} alt={"Three Miya logo proposals side by side"} style={{ width: "100%", display: "block" }} />
            {" "}
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#19526b", display: "flex", flexDirection: "column", gap: "8px", order: "2" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#16bac5", color: "#0d1826", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                Final logo
              </span>
              {" "}
              <b style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: "500" }}>
                The leaf
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#d9d3e6" }}>
                {"FreightBig Pro with a leaf as the \"I\". Nature, purity and the Greek origin."}
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#16202f", display: "flex", flexDirection: "column", gap: "8px", order: "1" }}>
              {" "}
              <b style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: "500" }}>
                The line
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#c9c3d6" }}>
                A thin pictogram drawn from the letters. Light, minimal, all in Inter.
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#16202f", display: "flex", flexDirection: "column", gap: "8px", order: "3" }}>
              {" "}
              <b style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: "500" }}>
                The name
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#c9c3d6" }}>
                {"Noticia Serif with a lowercase \"i\". Sober and simple."}
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#19526b", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div className={"float"} style={{ borderRadius: "24px", background: "#ffffff", padding: "48px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/miya/logo.webp"} alt={"Miya Medicina Estetica primary logo in black"} style={{ width: "100%", display: "block" }} />
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden" }}>
              <img src={"/images/miya/miya-card.webp"} alt={"Miya logo debossed on petrol blue paper"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            {" "}
          </div>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "16px 48px 0", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden" }}>
              <img src={"/images/miya/miya-picto.webp"} alt={"Logo versions on petrol, white, night and turquoise backgrounds"} style={{ width: "100%", display: "block" }} />
            </div>
            {" "}
            <p style={{ margin: "20px 0 0", fontSize: "15px", color: "#d9eef0" }}>
              Only official colors. No transparency, no shadows, always strong contrast.
            </p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#16bac5" }}>
                04 · Color
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Deep water, clear light
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#c9c3d6" }}>
              Blues for calm and trust, a soft lilac white for air. Hover a color to open it. Click it to see its tints.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px", height: "360px" }}>
            {" "}
            {(v.swatches ?? []).map((s: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} className={"sw"} onClick={s.pick} aria-pressed={s.on} style={{ flex: `${s.grow} 1 0%`, minWidth: "0", border: s.border, borderRadius: "24px", background: s.hex, color: s.fg, cursor: "pointer", textAlign: "left", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Inter, sans-serif" }}>
                  {" "}
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px" }}>
                    {s.name}
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                    {" "}
                    <b style={{ fontSize: "22px", fontWeight: "500" }}>
                      {s.hex}
                    </b>
                    {" "}
                    <span>
                      {"RGB "}{s.rgb}
                    </span>
                    {" "}
                    <span>
                      {"CMYK "}{s.cmyk}
                    </span>
                    {" "}
                  </span>
                  {" "}
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", gap: "8px", height: "64px" }}>
            {" "}
            {(v.tints ?? []).map((t: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <div style={{ flex: "1 1 0%", borderRadius: "12px", background: t.c, display: "flex", alignItems: "flex-end", padding: "8px", fontSize: "11px", color: t.fg }}>
                  {t.label}
                </div>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#f5effb", color: "#0d1826", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "48px" }}>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              {" "}
              <div style={{ borderRadius: "24px", background: "#ffffff", padding: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600", color: "#19526b" }}>
                  05 · Titles · FreightBig Pro
                </span>
                {" "}
                <img src={"/images/miya/type.webp"} alt={"FreightBig Pro specimen"} style={{ width: "100%", display: "block" }} />
                {" "}
              </div>
              {" "}
              <div style={{ borderRadius: "24px", background: "#19526b", color: "#f5effb", padding: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600", color: "#8fe3ea" }}>
                  Website · Inter
                </span>
                {" "}
                <p style={{ margin: "0", fontSize: "110px", lineHeight: "1", fontWeight: "300" }}>
                  AaBb
                </p>
                {" "}
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7" }}>
                  <span style={{ fontWeight: "300" }}>
                    Light
                  </span>
                  {" · Regular · "}
                  <span style={{ fontWeight: "500" }}>
                    Medium
                  </span>
                  {" · "}
                  <span style={{ fontWeight: "800" }}>
                    Extrabold
                  </span>
                </p>
                {" "}
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#d9eef0" }}>
                  Clear on every screen. It keeps the serif titles quiet and easy to read.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#19526b", fontWeight: "600" }}>
                  06 · Values
                </span>
                {" "}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#19526b", color: "#f5effb", fontWeight: "500" }}>
                    Harmony
                  </span>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#16bac5", color: "#0d1826", fontWeight: "500" }}>
                    Authenticity
                  </span>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#0d1826", color: "#f5effb", fontWeight: "500" }}>
                    Elegance
                  </span>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #19526b", fontWeight: "500" }}>
                    Care
                  </span>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #19526b", fontWeight: "500" }}>
                    Innovation
                  </span>
                  {" "}
                  <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #19526b", fontWeight: "500" }}>
                    Awareness
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#19526b", fontWeight: "600" }}>
                  Tone of voice
                </span>
                {" "}
                <p style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", lineHeight: "1.25" }}>
                  {"Refined. Empathic. "}
                  <i style={{ color: "#19526b" }}>
                    Calm.
                  </i>
                  {" Inspiring. Transparent. Contemporary."}
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#16bac5" }}>
                07 · Social
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Quiet on the feed
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#c9c3d6" }}>
              Bright photos, balanced layouts, one message per post. Skincare tips, treatments and routines.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "16px", alignItems: "center" }}>
            {" "}
            <img className={"float"} src={"/images/miya/miya-phone.webp"} alt={"Miya Instagram profile on a phone"} style={{ width: "100%", maxWidth: "340px", display: "block", margin: "0 auto" }} />
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <img className={"zoom"} src={"/images/miya/miya-reel-1.webp"} alt={"Reel cover with a treatment photo"} style={{ width: "100%", display: "block", borderRadius: "24px" }} />
              <img className={"zoom"} src={"/images/miya/miya-reel-2.webp"} alt={"Reel cover with a lip treatment photo"} style={{ width: "100%", display: "block", borderRadius: "24px" }} />
            </div>
            {" "}
          </div>
          {" "}
          <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff" }}>
            <img src={"/images/miya/miya-posts.webp"} alt={"Social posts: daily skincare routine, revitalize your skin, botox"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
          <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff" }}>
            <img src={"/images/miya/miya-carousel.webp"} alt={"Instagram carousels: three tips for perfect skincare"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#f5effb", color: "#0d1826", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#19526b", fontWeight: "600" }}>
                  08 · In the clinic
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                  Space and objects
                </h2>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#3a4658" }}>
                Reception, business cards, scrubs, bottle, phone case and tote bag.
              </p>
              {" "}
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "28px", overflow: "hidden", aspectRatio: "1248 / 1053" }}>
              <img src={"/images/shared/miya-reception.webp"} alt={"Clinic reception with the Miya logo on a petrol blue wall"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "616fr 259fr 341fr", gap: "16px" }}>
              <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", height: "312px" }}>
                <img src={"/images/miya/miya-cards.webp"} alt={"Business cards"} style={{ maxWidth: "90%", maxHeight: "90%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", height: "312px" }}>
                <img src={"/images/miya/miya-scrubs.webp"} alt={"Scrub cap with the Miya logo"} style={{ maxWidth: "90%", maxHeight: "90%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", height: "312px" }}>
                <img src={"/images/miya/miya-bottle.webp"} alt={"Water bottle with the Miya logo"} style={{ maxWidth: "90%", maxHeight: "90%", objectFit: "contain", display: "block" }} />
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#16bac5" }}>
                09 · Website
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Online
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#c9c3d6" }}>
              Three pages: home, services and contact, plus a mobile version. Choose a page and scroll inside the frame.
            </p>
            {" "}
          </div>
          {" "}
          <div role={"group"} aria-label={"Choose a website page"} style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {" "}
            {(v.webTabs ?? []).map((w: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} onClick={w.pick} aria-pressed={w.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid #16bac5", background: w.bg, color: w.fg, font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
                  {w.label}
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px", alignItems: "start" }}>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#16202f", border: "1px solid rgba(245,239,251,0.1)" }}>
              {" "}
              <div style={{ height: "44px", display: "flex", alignItems: "center", gap: "8px", padding: "0 18px", background: "#19526b" }}>
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#f5effb" }} />
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#16bac5" }} />
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#0d1826" }} />
                {" "}
                <span style={{ marginLeft: "16px", padding: "4px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.12)", color: "#f5effb", fontSize: "12px" }}>
                  {"Miya Medicina Estetica · "}{v.webLabel}
                </span>
                {" "}
              </div>
              {" "}
              <div className={"yscroll"} tabIndex={0} aria-label={"Miya website page, scrollable"} style={{ height: "760px", overflowY: "auto", background: "#ffffff" }}>
                <img src={v.webImg} alt={v.webAlt} style={{ width: "100%", display: "block" }} />
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
              {" "}
              <div style={{ width: "280px", height: "580px", borderRadius: "44px", background: "#0d1826", padding: "12px", boxSizing: "border-box", border: "2px solid rgba(245,239,251,0.2)", boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>
                {" "}
                <div className={"yscroll"} tabIndex={0} aria-label={"Miya mobile home page, scrollable"} style={{ width: "100%", height: "100%", borderRadius: "32px", overflowY: "auto", background: "#ffffff" }}>
                  <img src={"/images/miya/w-miya-mobile.webp"} alt={"Miya mobile home page"} style={{ width: "100%", display: "block" }} />
                </div>
                {" "}
              </div>
              {" "}
              <span style={{ fontSize: "13px", color: "#c9c3d6" }}>
                Mobile · 360 px
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/alibrandi" style={{ display: "block", textDecoration: "none", color: "#1E1510" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#C49A5C", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Alibrandi →
              </p>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </Link>
        {" "}
      </div>
      {" "}
    </>
  );
}
