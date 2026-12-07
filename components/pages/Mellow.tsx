'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const mode = this.state.mode || 'Black';
    const modes = ['Black', 'Pink'].map((m) => ({
      label: m,
      on: m === mode ? 'true' : 'false',
      bg: m === mode ? '#1a0010' : 'transparent',
      fg: m === mode ? '#ffffff' : '#1a0010',
      pick: () => this.setState({ mode: m })
    }));
    const pal = [
      { name: 'Hot Pink', hex: '#FD439F', rgb: '253, 67, 159', cmyk: '0, 74, 37, 1', fg: '#1a0010', base: [253, 67, 159] },
      { name: 'Soft Pink', hex: '#FF81C9', rgb: '255, 129, 201', cmyk: '0, 49, 21, 0', fg: '#1a0010', base: [255, 129, 201] },
      { name: 'Berry', hex: '#911E57', rgb: '145, 30, 87', cmyk: '0, 79, 40, 43', fg: '#ffffff', base: [145, 30, 87] },
      { name: 'Black', hex: '#000000', rgb: '0, 0, 0', cmyk: '0, 0, 0, 100', fg: '#ffffff', base: [0, 0, 0] }
    ];
    const sel = this.state.sel ?? 0;
    const swatches = pal.map((p, i) => Object.assign({}, p, {
      grow: 1,
      on: i === sel ? 'true' : 'false',
      border: i === sel ? '3px solid #f5f5ff' : '3px solid transparent',
      pick: () => this.setState({ sel: i })
    }));
    const b = pal[sel].base;
    const tints = [100, 80, 60, 40, 20, 10].map((pct) => {
      const mix = (c) => Math.round(c * pct / 100 + 255 * (1 - pct / 100));
      return { c: 'rgb(' + mix(b[0]) + ',' + mix(b[1]) + ',' + mix(b[2]) + ')', label: pct + '%', fg: pct >= 60 && sel >= 2 ? '#ffffff' : '#1a0010' };
    });
    return {
      modes,
      proposalImg: mode === 'Black' ? '/images/mellow/three.webp' : '/images/mellow/three-pink.webp',
      swatches,
      tints
    };
  }
}

const css = ".sw:hover{flex-grow:2.2 !important}\nbody{margin:0;background:#0d0d0d}\na{color:#f5f5ff}a:hover{color:#ff81c9}\n.lift{transition:transform .7s cubic-bezier(.22,1,.36,1)}\n.lift:hover{transform:translateY(-10px) rotate(-1deg)}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.03)}\n.mscroll::-webkit-scrollbar{width:8px}.mscroll::-webkit-scrollbar-thumb{background:#fd439f;border-radius:8px}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n@media (max-width:760px){\n.two{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.mtitle{font-size:96px !important}\n.swrow{flex-direction:column;height:auto !important}\n.swrow>button{min-height:120px}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function MellowPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <header className={"wrapx"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px", gap: "24px", flexWrap: "wrap", background: "#fd439f", color: "#1a0010" }}>
          {" "}
          <Link href="/" style={{ textDecoration: "none", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", color: "#1a0010" }}>
            Rojin Rokhosh
          </Link>
          {" "}
          <Link href="/portfolio" style={{ textDecoration: "none", color: "#1a0010", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", height: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(26,0,16,0.35)" }}>
            {" "}
            <svg aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
              <path d={"M19 12H5M11 6l-6 6 6 6"} />
            </svg>
            {" All work "}
          </Link>
          {" "}
        </header>
        {" "}
        <section style={{ background: "#fd439f", color: "#1a0010", overflow: "hidden" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "40px 48px 0", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "28px", paddingBottom: "72px" }}>
              {" "}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", background: "#1a0010", color: "#ff81c9", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Brand identity
                </span>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(26,0,16,0.4)", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Logo
                </span>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(26,0,16,0.4)", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Social
                </span>
                {" "}
                <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(26,0,16,0.4)", fontSize: "12px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Web
                </span>
                {" "}
              </div>
              {" "}
              <h1 className={"mtitle"} style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "176px", lineHeight: "0.85", color: "#ffffff", textShadow: "6px 6px 0 #911e57" }}>
                Mellow
              </h1>
              {" "}
              <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "24px", lineHeight: "1.35", fontWeight: "500", maxWidth: "520px" }}>
                A permanent make-up brand with a Bratz attitude. The founder became the logo.
              </p>
              {" "}
              <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(26,0,16,0.3)", fontFamily: "Poppins, sans-serif" }}>
                {" "}
                <div>
                  <dt style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", opacity: "0.75" }}>
                    Client
                  </dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "15px", fontWeight: "600" }}>
                    Mellow PMU, Rome and Milan
                  </dd>
                </div>
                {" "}
                <div>
                  <dt style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", opacity: "0.75" }}>
                    Role
                  </dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "15px", fontWeight: "600" }}>
                    Brand Designer for Resilience Agency
                  </dd>
                </div>
                {" "}
                <div>
                  <dt style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", opacity: "0.75" }}>
                    Year
                  </dt>
                  <dd style={{ margin: "6px 0 0", fontSize: "15px", fontWeight: "600" }}>
                    2025
                  </dd>
                </div>
                {" "}
              </dl>
              {" "}
            </div>
            {" "}
            <div style={{ alignSelf: "end" }}>
              {" "}
              <img className={"lift"} src={"/images/mellow/mellow-hero-character.webp"} alt={"Beatrice as a Bratz character with a halo"} style={{ width: "100%", maxWidth: "470px", display: "block", marginLeft: "auto" }} />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#911e57", color: "#ffffff" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "32px 48px", boxSizing: "border-box", display: "flex", gap: "48px", flexWrap: "wrap", justifyContent: "space-between", fontFamily: "Poppins, sans-serif", fontSize: "15px" }}>
            {" "}
            <span>
              <b style={{ fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "22px" }}>
                My love
              </b>
              {" → Mellow. The name."}
            </span>
            {" "}
            <span>
              Bratz universe → the look.
            </span>
            {" "}
            <span>
              Beatrice, PMU artist → the face.
            </span>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
              01 · The brief
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e0e0e0" }}>
              {" "}
              <p style={{ margin: "0" }}>
                Most PMU brands look the same: beige, minimal, impersonal. Mellow needed the opposite.
              </p>
              {" "}
              <p style={{ margin: "0" }}>
                The brand had to be bold and pop, but still feel soft and trusted. It celebrates real women and helps them see their own beauty again.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 120px", boxSizing: "border-box" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ padding: "48px", borderRadius: "28px", background: "#1b1a1a", display: "flex", flexDirection: "column", gap: "20px", minHeight: "260px", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                Mission
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "28px", lineHeight: "1.3", fontWeight: "500" }}>
                Celebrate refined beauty. Help every woman find confidence, uniqueness and femininity through PMU.
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ padding: "48px", borderRadius: "28px", background: "#ff81c9", color: "#1a0010", display: "flex", flexDirection: "column", gap: "20px", minHeight: "260px", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Vision
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "28px", lineHeight: "1.3", fontWeight: "500" }}>
                Become the reference in PMU for a feminine, inclusive and conscious style, inspired by inner strength.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#ffffff", color: "#1a0010", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#911e57", fontWeight: "600" }}>
                  02 · Three directions
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "88px", lineHeight: "0.95", color: "#fd439f" }}>
                  Proposals
                </h2>
                {" "}
              </div>
              {" "}
              <div role={"group"} aria-label={"Show proposals in"} style={{ display: "flex", gap: "8px" }}>
                {" "}
                {(v.modes ?? []).map((m: any, i0: number) => (
                  <Fragment key={i0}>
                    {" "}
                    <button type={"button"} onClick={m.pick} aria-pressed={m.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid #1a0010", background: m.bg, color: m.fg, font: "600 14px Poppins, sans-serif", cursor: "pointer" }}>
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
            <div style={{ borderRadius: "28px", overflow: "hidden", background: "#fff4fa", padding: "40px" }}>
              {" "}
              <img src={v.proposalImg} alt={"Three logo proposals for Mellow"} style={{ width: "100%", display: "block" }} />
              {" "}
            </div>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px", fontFamily: "Poppins, sans-serif" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <b style={{ fontSize: "18px" }}>
                  01 · The artist
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4a2a3a" }}>
                  Beatrice as a Bratz character, with the name in Snap ITC.
                </span>
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <b style={{ fontSize: "18px" }}>
                  02 · The look
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4a2a3a" }}>
                  The character looks straight at the client. Softer name in Shrikhand.
                </span>
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <b style={{ fontSize: "18px" }}>
                  03 · The lips
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4a2a3a" }}>
                  Only the iconic Bratz lips, with a halo and sparkles.
                </span>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#fd439f", color: "#1a0010", padding: "120px 0", overflow: "hidden" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px", alignItems: "center" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                03 · The final mark
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "88px", lineHeight: "0.95", color: "#ffffff", textShadow: "5px 5px 0 #911e57" }}>
                Logo
              </h2>
              {" "}
              <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "19px", lineHeight: "1.55", maxWidth: "480px" }}>
                {"Three parts work as one. The character is Beatrice with a halo. The name uses the Bratz font. The payoff \"PMU\" is a handwritten script."}
              </p>
              {" "}
            </div>
            {" "}
            <div className={"lift"} style={{ background: "#ffffff", borderRadius: "32px", padding: "40px", boxShadow: "16px 16px 0 #911e57" }}>
              {" "}
              <img src={"/images/mellow/mellow-logo.webp"} alt={"Mellow logo: character with halo and Mellow wordmark"} style={{ width: "100%", display: "block" }} />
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
            <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "72px", lineHeight: "0.95", color: "#ff81c9" }}>
              Pictogram
            </h2>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#cdcecd" }}>
              Only on brand colors. No shadows, no transparency. Always high contrast.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
            {" "}
            <div style={{ borderRadius: "24px", background: "#ffffff", padding: "24px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "20px" }}>
              <div style={{ background: "#FD439F", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "233 / 160", padding: "8%" }}>
                <img src={"/images/mellow/mellow-picto-color.webp"} alt={"Color pictogram on hot pink"} style={{ maxWidth: "62%", maxHeight: "100%", display: "block" }} />
              </div>
              <div style={{ background: "#FF81C9", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "233 / 160", padding: "8%" }}>
                <img src={"/images/mellow/mellow-picto-color.webp"} alt={"Color pictogram on soft pink"} style={{ maxWidth: "62%", maxHeight: "100%", display: "block" }} />
              </div>
              <div style={{ background: "#FD439F", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "233 / 160", padding: "8%" }}>
                <img src={"/images/mellow/mellow-picto-mono.webp"} alt={"Black and white pictogram on hot pink"} style={{ maxWidth: "62%", maxHeight: "100%", display: "block" }} />
              </div>
              <div style={{ background: "#FF81C9", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "233 / 160", padding: "8%" }}>
                <img src={"/images/mellow/mellow-picto-mono.webp"} alt={"Black and white pictogram on soft pink"} style={{ maxWidth: "62%", maxHeight: "100%", display: "block" }} />
              </div>
            </div>
            <div style={{ borderRadius: "24px", background: "#ffffff", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "32px" }}>
              <img src={"/images/mellow/mellow-picto-color.webp"} alt={"Color pictogram on white"} style={{ width: "45%", display: "block" }} />
              <img src={"/images/mellow/mellow-picto-mono.webp"} alt={"Black pictogram on white"} style={{ width: "45%", display: "block" }} />
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 120px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                04 · Color
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Hot, soft, deep
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#cdcecd" }}>
              Strong pinks for energy, a deep berry for trust. Hover a color to open it. Click it to see its tints.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px", height: "380px" }}>
            {" "}
            {(v.swatches ?? []).map((s: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} className={"sw"} onClick={s.pick} aria-pressed={s.on} style={{ flex: `${s.grow} 1 0%`, minWidth: "0", border: s.border, borderRadius: "24px", background: s.hex, color: s.fg, cursor: "pointer", textAlign: "left", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "Poppins, sans-serif" }}>
                  {" "}
                  <span style={{ fontSize: "15px", fontWeight: "600" }}>
                    {s.name}
                  </span>
                  {" "}
                  <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                    {" "}
                    <b style={{ fontSize: "22px", fontWeight: "700" }}>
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
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                05 · Type
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Two voices, two worlds
              </h2>
              {" "}
            </div>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              {" "}
              <div style={{ borderRadius: "24px", background: "#ffffff", color: "#1a0010", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600", color: "#911e57" }}>
                  Logo · Bratz + Mrs Blackfort
                </span>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", alignItems: "center" }}>
                  {" "}
                  <img src={"/images/mellow/type-bratz.webp"} alt={"Bratz typeface specimen"} style={{ width: "100%", display: "block" }} />
                  {" "}
                  <img src={"/images/mellow/type-script.webp"} alt={"Mrs Blackfort script specimen"} style={{ width: "100%", display: "block" }} />
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div style={{ borderRadius: "24px", background: "#fd439f", color: "#1a0010", padding: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "600" }}>
                  Web · Shrikhand + Poppins
                </span>
                {" "}
                <p style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontSize: "96px", lineHeight: "1", color: "#ffffff" }}>
                  AaBb
                </p>
                {" "}
                <p style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontSize: "30px", lineHeight: "1.2" }}>
                  Book your appointment
                </p>
                {" "}
                <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "17px", lineHeight: "1.55" }}>
                  Poppins carries the body text. Geometric and clear, it keeps the pop headlines easy to read.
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
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "120px 48px", boxSizing: "border-box" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "48px" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                06 · Values
              </span>
              {" "}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", fontFamily: "Poppins, sans-serif" }}>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#fd439f", color: "#1a0010", fontWeight: "600" }}>
                  Empowerment
                </span>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#ff81c9", color: "#1a0010", fontWeight: "600" }}>
                  Femininity
                </span>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", background: "#911e57", color: "#ffffff", fontWeight: "600" }}>
                  Inclusivity
                </span>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #ff81c9", fontWeight: "600" }}>
                  Creativity
                </span>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #ff81c9", fontWeight: "600" }}>
                  Trust
                </span>
                {" "}
                <span style={{ padding: "12px 20px", borderRadius: "999px", border: "1.5px solid #ff81c9", fontWeight: "600" }}>
                  Consistency
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                Tone of voice
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontSize: "40px", lineHeight: "1.25" }}>
                {"Friendly. Sweet. "}
                <span style={{ color: "#fd439f" }}>
                  Bold.
                </span>
                {" Inspiring. Creative. "}
                <span style={{ color: "#ff81c9" }}>
                  Refined.
                </span>
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#ff81c9", color: "#1a0010", padding: "120px 0", overflow: "hidden" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                  07 · Social
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "88px", lineHeight: "0.95", color: "#ffffff", textShadow: "5px 5px 0 #911e57" }}>
                  On the feed
                </h2>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", maxWidth: "400px", fontFamily: "Poppins, sans-serif", fontSize: "17px", lineHeight: "1.5" }}>
                Posts, carousels and reel covers. Bright photos, one clear message, always a call to book.
              </p>
              {" "}
            </div>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "16px", alignItems: "center" }}>
              {" "}
              <img className={"lift"} src={"/images/mellow/mellow-phone.webp"} alt={"Mellow Instagram profile on a phone"} style={{ width: "100%", maxWidth: "380px", display: "block", margin: "0 auto" }} />
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <img className={"zoom"} src={"/images/mellow/mellow-reel-2.webp"} alt={"Reel cover: eyebrow microshading"} style={{ width: "100%", display: "block", borderRadius: "24px" }} />
                <img className={"zoom"} src={"/images/mellow/mellow-reel-3.webp"} alt={"Reel cover: eyebrow microshading, close-up"} style={{ width: "100%", display: "block", borderRadius: "24px" }} />
              </div>
              {" "}
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff" }}>
              <img src={"/images/mellow/mellow-posts.webp"} alt={"Five social posts: sale, eyebrows, lips, freckles, before and after"} style={{ width: "100%", display: "block" }} />
            </div>
            {" "}
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff" }}>
              <img src={"/images/mellow/mellow-carousel.webp"} alt={"Instagram carousel about autumn lip colors"} style={{ width: "100%", display: "block" }} />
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#ff81c9" }}>
                08 · In the world
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "72px", lineHeight: "0.95" }}>
                Studio and merch
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.5", color: "#cdcecd" }}>
              Sign, business cards, stickers, T-shirt, tote bag, phone case and cap.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#1b1a1a", aspectRatio: "616 / 390", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-sign.webp"} alt={"Round shop sign on the studio wall"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#1b1a1a", aspectRatio: "616 / 390", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-cards.webp"} alt={"Business cards"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", aspectRatio: "616 / 479", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-sticker.webp"} alt={"Round sticker"} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "transparent", aspectRatio: "616 / 479", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-tshirt-tote.webp"} alt={"T-shirt and tote bag"} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "transparent", aspectRatio: "616 / 479", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-cap.webp"} alt={"Pink cap"} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            </div>
            <div className={"zoom"} style={{ borderRadius: "24px", overflow: "hidden", background: "transparent", aspectRatio: "616 / 479", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={"/images/mellow/mellow-phonecase.webp"} alt={"Pink phone case"} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#fd439f", color: "#1a0010", padding: "120px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                  09 · Website
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "Shrikhand, cursive", fontWeight: "400", fontSize: "88px", lineHeight: "0.95", color: "#ffffff", textShadow: "5px 5px 0 #911e57" }}>
                  Online
                </h2>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", maxWidth: "400px", fontFamily: "Poppins, sans-serif", fontSize: "17px", lineHeight: "1.5" }}>
                One page that sells and books: services, real results, reviews and a booking form. Scroll inside the frame.
              </p>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#1a0010", boxShadow: "16px 16px 0 #911e57" }}>
              {" "}
              <div style={{ height: "44px", display: "flex", alignItems: "center", gap: "8px", padding: "0 18px", background: "#2a0a1c" }}>
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#ff81c9" }} />
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#fd439f" }} />
                {" "}
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#911e57" }} />
                {" "}
                <span style={{ marginLeft: "16px", padding: "4px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", color: "#ff81c9", fontSize: "12px" }}>
                  Mellow PMU · Home
                </span>
                {" "}
              </div>
              {" "}
              <div className={"mscroll"} tabIndex={0} aria-label={"Mellow website home page, scrollable"} style={{ height: "760px", overflowY: "auto", background: "#ffffff" }}>
                <img src={"/images/mellow/w-mellow.webp"} alt={"Mellow website home page: hero, brand story, services, gallery, reviews, contact form and footer"} style={{ width: "100%", display: "block" }} />
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/lumen" style={{ display: "block", textDecoration: "none", color: "#ffffff" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#001B72", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Lumen →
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
