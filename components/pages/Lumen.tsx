'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const gx = this.state.gx ?? 70;
    const gy = this.state.gy ?? 40;
    const heroBg = 'radial-gradient(circle at ' + gx + '% ' + gy + '%, rgba(86,227,159,0.45) 0%, rgba(0,127,255,0.30) 18%, rgba(0,27,114,0) 45%), #001b72';
    const mode = this.state.mode || 'Dark';
    const modes = ['Dark', 'Light'].map((m) => ({
      label: m,
      on: m === mode ? 'true' : 'false',
      bg: m === mode ? '#f5f5ff' : 'transparent',
      fg: m === mode ? '#0d0d0d' : '#f5f5ff',
      pick: () => this.setState({ mode: m })
    }));
    const pal = [
      { name: 'Tropical Mint', hex: '#56E39F', rgb: '86, 227, 159', cmyk: '62, 0, 30, 11', fg: '#001b72', base: [86, 227, 159], dark: false },
      { name: 'Azure', hex: '#007FFF', rgb: '0, 127, 255', cmyk: '100, 50, 0, 0', fg: '#ffffff', base: [0, 127, 255], dark: true },
      { name: 'Midnight Blue', hex: '#001B72', rgb: '0, 27, 114', cmyk: '100, 76, 0, 55', fg: '#ffffff', base: [0, 27, 114], dark: true },
      { name: 'White', hex: '#FFFFFF', rgb: '255, 255, 255', cmyk: '0, 0, 0, 0', fg: '#001b72', base: [26, 26, 26], dark: false }
    ];
    const sel = this.state.sel ?? 2;
    const swatches = pal.map((p, i) => Object.assign({}, p, {
      grow: 1,
      on: i === sel ? 'true' : 'false',
      border: i === sel ? '3px solid #f5f5ff' : '3px solid #2e2e2e',
      pick: () => this.setState({ sel: i })
    }));
    const b = pal[sel].base;
    const isDark = sel === 1 || sel === 2 || sel === 3;
    const tints = [100, 80, 60, 40, 20, 10].map((pct) => {
      const mix = (c) => Math.round(c * pct / 100 + 255 * (1 - pct / 100));
      return { c: 'rgb(' + mix(b[0]) + ',' + mix(b[1]) + ',' + mix(b[2]) + ')', label: pct + '%', fg: pct >= 60 && isDark ? '#ffffff' : '#001b72' };
    });
    return {
      heroBg,
      track: (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.setState({ gx: Math.round((e.clientX - r.left) / r.width * 100), gy: Math.round((e.clientY - r.top) / r.height * 100) });
      },
      modes,
      panelBg: mode === 'Dark' ? '#ffffff' : '#ffffff',
      proposalImg: mode === 'Dark' ? '/images/lumen/three-dark.webp' : '/images/lumen/three.webp',
      swatches,
      tints
    };
  }
}

const css = ".sw:hover{flex-grow:2.2 !important}\nbody{margin:0;background:#0d0d0d}\na{color:#f5f5ff}a:hover{color:#56e39f}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.03)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.glow{transition:background .25s linear}\n@media (max-width:760px){\n.two{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.ltitle{font-size:56px !important}\n.swrow{flex-direction:column;height:auto !important}\n.swrow>button{min-height:120px}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function LumenPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <section className={"glow"} onMouseMove={v.track} style={{ position: "relative", overflow: "hidden", background: v.heroBg, color: "#ffffff" }}>
          {" "}
          <header className={"wrapx"} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <Link href="/" style={{ textDecoration: "none", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", color: "#ffffff" }}>
              Rojin Rokhosh
            </Link>
            {" "}
            <Link href="/portfolio" style={{ textDecoration: "none", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", height: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.3)" }}>
              {" "}
              <svg aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                <path d={"M19 12H5M11 6l-6 6 6 6"} />
              </svg>
              {" All work "}
            </Link>
            {" "}
          </header>
          {" "}
          <div className={"wrapx two"} style={{ position: "relative", maxWidth: "1344px", margin: "0 auto", padding: "72px 48px 112px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px", alignItems: "center" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {" "}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", background: "#56e39f", color: "#001b72", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Logo design
                </span>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.35)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Brand direction
                </span>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.35)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Consulting
                </span>
                {" "}
              </div>
              {" "}
              <h1 className={"ltitle"} style={{ margin: "0", fontFamily: "Jost, sans-serif", fontWeight: "300", fontSize: "96px", lineHeight: "1", letterSpacing: "-2px" }}>
                {"Impact through "}
                <span style={{ color: "#56e39f", fontWeight: "500" }}>
                  insight.
                </span>
              </h1>
              {" "}
              <p style={{ margin: "0", fontFamily: "Jost, sans-serif", fontSize: "22px", lineHeight: "1.45", maxWidth: "520px", color: "#d6defa" }}>
                {"A logo for a strategic consulting firm. The \"m\" became a glowing filament: the source of the light in the name."}
              </p>
              {" "}
              <p style={{ margin: "0", fontSize: "13px", color: "#9fb0e8" }}>
                Move the pointer over this area: the light follows you.
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "28px", overflow: "hidden", background: "#1a1a1a", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
              {" "}
              <img src={"/images/lumen/lumen-hero.webp"} alt={"Lumen logo with payoff Impact through insight, on a dark background"} style={{ width: "100%", display: "block" }} />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#00134f" }}>
          {" "}
          <dl className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "28px 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "20px", fontFamily: "Jost, sans-serif" }}>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9fb0e8", textTransform: "uppercase", letterSpacing: "1px" }}>
                Client
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "16px" }}>
                Lumen, strategic consulting
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9fb0e8", textTransform: "uppercase", letterSpacing: "1px" }}>
                Role
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "16px" }}>
                Brand Designer
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9fb0e8", textTransform: "uppercase", letterSpacing: "1px" }}>
                Scope
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "16px" }}>
                3 logo proposals, palette, type
              </dd>
            </div>
            {" "}
            <div>
              <dt style={{ fontSize: "12px", color: "#9fb0e8", textTransform: "uppercase", letterSpacing: "1px" }}>
                Year
              </dt>
              <dd style={{ margin: "6px 0 0", fontSize: "16px" }}>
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
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#56e39f" }}>
              01 · The brief
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontFamily: "Jost, sans-serif", fontSize: "22px", lineHeight: "1.5", color: "#e0e0e0" }}>
              {" "}
              <p style={{ margin: "0" }}>
                Lumen guides high-level professionals and institutions who move between Africa and Italy. It is not a facilitator. It is a lit bridge to new opportunities.
              </p>
              {" "}
              <p style={{ margin: "0" }}>
                The name is Latin for light. The brand needed two voices at once: the expert who knows (Sage) and the guide who cares (Caregiver).
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#ffffff", color: "#001b72", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#007fff", fontWeight: "600" }}>
                  02 · The idea
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "Jost, sans-serif", fontWeight: "400", fontSize: "80px", lineHeight: "0.95", letterSpacing: "-2px" }}>
                  {"Word + filament = "}
                  <span style={{ color: "#007fff" }}>
                    light
                  </span>
                </h2>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", maxWidth: "400px", fontFamily: "Jost, sans-serif", fontSize: "18px", lineHeight: "1.5", color: "#33407a" }}>
                {"A tungsten filament makes the light in a bulb. Here it replaces the \"m\" and connects the \"u\" to the \"e\"."}
              </p>
              {" "}
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden" }}>
              <img src={"/images/lumen/picto.webp"} alt={"From the word lumen, to a tungsten filament, to the final wordmark"} style={{ width: "100%", display: "block" }} />
            </div>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px", fontFamily: "Jost, sans-serif" }}>
              {" "}
              <div>
                <b style={{ fontSize: "18px", fontWeight: "500" }}>
                  The word
                </b>
                <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#33407a" }}>
                  Jost: geometric, modern, clear.
                </p>
              </div>
              {" "}
              <div>
                <b style={{ fontSize: "18px", fontWeight: "500" }}>
                  The filament
                </b>
                <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#33407a" }}>
                  The source of light and of connection.
                </p>
              </div>
              {" "}
              <div>
                <b style={{ fontSize: "18px", fontWeight: "500" }}>
                  The mark
                </b>
                <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#33407a" }}>
                  One fluid line, from blue to mint.
                </p>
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#56e39f" }}>
                03 · Three directions
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Jost, sans-serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95", letterSpacing: "-2px" }}>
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
                  <button type={"button"} onClick={m.pick} aria-pressed={m.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid #f5f5ff", background: m.bg, color: m.fg, font: "500 14px Jost, sans-serif", cursor: "pointer" }}>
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
          <div style={{ borderRadius: "24px", overflow: "hidden", background: v.panelBg, padding: "32px" }}>
            {" "}
            <img src={v.proposalImg} alt={"Three Lumen logo proposals side by side"} style={{ width: "100%", display: "block" }} />
            {" "}
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px", fontFamily: "Jost, sans-serif" }}>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#56e39f", color: "#001b72", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <span style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: "999px", background: "#001b72", color: "#56e39f", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                Selected by the client
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "500" }}>
                01 · The filament
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5" }}>
                {"A wave of light replaces the \"m\". Jost for the name, Alan Sans Light for the payoff."}
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#1b1a1a", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "500" }}>
                02 · The network
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#cdcecd" }}>
                A woven filament with three dots: people connected by value.
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "24px", borderRadius: "20px", background: "#1b1a1a", display: "flex", flexDirection: "column", gap: "8px" }}>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "500" }}>
                03 · The name
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#cdcecd" }}>
                Only the name, in a lighter Bauhaus. Sober and historic.
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#001b72", color: "#ffffff", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px", alignItems: "center" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#56e39f" }}>
                04 · Why it won
              </span>
              {" "}
              <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "24px", fontFamily: "Jost, sans-serif" }}>
                {" "}
                <li style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "40px", fontWeight: "300", color: "#56e39f", lineHeight: "1" }}>
                    1
                  </span>
                  <span style={{ fontSize: "20px", lineHeight: "1.45" }}>
                    <b style={{ fontWeight: "500" }}>
                      Light means knowledge.
                    </b>
                    {" The filament is the cause of the light, so the mark says insight and clarity."}
                  </span>
                </li>
                {" "}
                <li style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "40px", fontWeight: "300", color: "#56e39f", lineHeight: "1" }}>
                    2
                  </span>
                  <span style={{ fontSize: "20px", lineHeight: "1.45" }}>
                    <b style={{ fontWeight: "500" }}>
                      A filament connects.
                    </b>
                    {" It carries energy, as the firm connects people to opportunities."}
                  </span>
                </li>
                {" "}
                <li style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "40px", fontWeight: "300", color: "#56e39f", lineHeight: "1" }}>
                    3
                  </span>
                  <span style={{ fontSize: "20px", lineHeight: "1.45" }}>
                    <b style={{ fontWeight: "500" }}>
                      It stays simple.
                    </b>
                    {" The idea lives inside the name, with no extra symbol."}
                  </span>
                </li>
                {" "}
              </ol>
              {" "}
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "28px", overflow: "hidden" }}>
              <img src={"/images/lumen/lumen-card.webp"} alt={"Lumen business cards"} style={{ width: "100%", display: "block" }} />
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#56e39f" }}>
                05 · Color
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Jost, sans-serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95", letterSpacing: "-2px" }}>
                Deep blue, bright light
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontFamily: "Jost, sans-serif", fontSize: "18px", lineHeight: "1.5", color: "#cdcecd" }}>
              Dark blues for authority. Mint and azure as points of light. Hover a color to open it. Click it to see its tints.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px", height: "360px" }}>
            {" "}
            {(v.swatches ?? []).map((s: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} className={"sw"} onClick={s.pick} aria-pressed={s.on} style={{ flex: `${s.grow} 1 0%`, minWidth: "0", border: s.border, borderRadius: "24px", background: s.hex, color: s.fg, cursor: "pointer", textAlign: "left", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Jost, sans-serif" }}>
                  {" "}
                  <span style={{ fontSize: "16px", fontWeight: "500" }}>
                    {s.name}
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                    {" "}
                    <b style={{ fontSize: "24px", fontWeight: "500" }}>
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
        <section style={{ background: "#1b1a1a", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ borderRadius: "24px", background: "#ffffff", color: "#001b72", padding: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600", color: "#007fff" }}>
                06 · Name · Jost
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Jost, sans-serif", fontSize: "120px", lineHeight: "1", fontWeight: "400" }}>
                AaBb
              </p>
              {" "}
              <p style={{ margin: "0", fontFamily: "Jost, sans-serif", fontSize: "18px", lineHeight: "1.6" }}>
                ABCDEFGHIJKLMNOPQRSTUVZ
                <br />
                abcdefghilmnopqrstuvz
                <br />
                1234567890
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", background: "#001b72", color: "#ffffff", padding: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600", color: "#56e39f" }}>
                Payoff · Alan Sans Light
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "'Alan Sans', Jost, sans-serif", fontSize: "120px", lineHeight: "1", fontWeight: "300" }}>
                AaBb
              </p>
              {" "}
              <p style={{ margin: "0", fontFamily: "'Alan Sans', Jost, sans-serif", fontSize: "28px", fontWeight: "300", letterSpacing: "3px", textTransform: "uppercase" }}>
                Impact through insight
              </p>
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#56e39f" }}>
                07 · Applications
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Jost, sans-serif", fontWeight: "400", fontSize: "72px", lineHeight: "0.95", letterSpacing: "-2px" }}>
                In use
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontFamily: "Jost, sans-serif", fontSize: "18px", lineHeight: "1.5", color: "#cdcecd" }}>
              Business cards, T-shirt, tote bag and print.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#2a2a2a", aspectRatio: "616 / 551", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/lumen/lumen-tshirt-model.webp"} alt={"Model in a black Lumen T-shirt"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#2a2a2a", aspectRatio: "616 / 551", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/lumen/lumen-mug.webp"} alt={"Black Lumen mug"} style={{ width: "80%", height: "80%", objectFit: "contain", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#2a2a2a", aspectRatio: "616 / 551", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/lumen/lumen-card.webp"} alt={"Lumen business cards"} style={{ width: "80%", height: "80%", objectFit: "contain", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#2a2a2a", aspectRatio: "616 / 551", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/lumen/lumen-tshirt-tote.webp"} alt={"White T-shirt and black tote bag"} style={{ width: "80%", height: "80%", objectFit: "contain", display: "block" }} />
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/miya" style={{ display: "block", textDecoration: "none", color: "#ffffff" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#19526B", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Miya →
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
