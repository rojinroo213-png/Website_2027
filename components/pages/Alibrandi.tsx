'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const slides = [{"label": "Cover", "src": "/images/alibrandi/a01.webp"}, {"label": "Overview", "src": "/images/alibrandi/a02.webp"}, {"label": "Color story", "src": "/images/alibrandi/a03.webp"}, {"label": "Semantic tokens", "src": "/images/alibrandi/a04.webp"}, {"label": "Typography", "src": "/images/alibrandi/a05.webp"}, {"label": "Type scale", "src": "/images/alibrandi/a06.webp"}, {"label": "Spacing + radius", "src": "/images/alibrandi/a07.webp"}, {"label": "Grid", "src": "/images/alibrandi/a08.webp"}, {"label": "Buttons", "src": "/images/alibrandi/a09.webp"}, {"label": "Inputs + forms", "src": "/images/alibrandi/a10.webp"}, {"label": "Cards + patterns", "src": "/images/alibrandi/a11.webp"}];
    const n = slides.length;
    const i = this.state.i ?? 0;
    const go = (k) => this.setState({ i: (k + n) % n });
    return {
      current: slides[i],
      counter: (i + 1) + ' / ' + n,
      prev: () => go(i - 1),
      next: () => go(i + 1),
      tabs: slides.map((s, k) => ({
        label: s.label,
        on: k === i ? 'true' : 'false',
        bg: k === i ? '#C49A5C' : 'transparent',
        fg: k === i ? '#1E1510' : '#f5f5ff',
        border: k === i ? '#C49A5C' : 'rgba(255,255,255,0.25)',
        pick: () => go(k)
      }))
    };
  }
}

const css = "body{margin:0;background:#1E1510}\na{color:#f5f5ff}a:hover{color:#C49A5C}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#C49A5C;border-radius:8px}\n@media (max-width:760px){\n.two{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function AlibrandiPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#1E1510", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <header className={"wrapx"} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 48px", gap: "24px", flexWrap: "wrap" }}>
          {" "}
          <Link href="/" style={{ textDecoration: "none", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", color: "#f5f5ff" }}>
            Rojin Rokhosh
          </Link>
          {" "}
          <Link href="/portfolio" style={{ textDecoration: "none", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", height: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)" }}>
            {" "}
            <svg aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
              <path d={"M19 12H5M11 6l-6 6 6 6"} />
            </svg>
            {" All work "}
          </Link>
          {" "}
        </header>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "48px 48px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Website
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Design system
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Dev handoff
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Healthcare
            </span>
          </div>
          {" "}
          <h1 className={"ptitle"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "150px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            Alibrandi
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              A dental studio since 1985, in one calm digital experience.
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Client
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  Studio Alibrandi, Rome
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Role
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  Product Designer
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Year
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  [YEAR]
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 24px 96px", boxSizing: "border-box" }}>
          {" "}
          <div className={"zoom"} style={{ borderRadius: "32px", overflow: "hidden", background: "#ffffff" }}>
            <img src={"/images/alibrandi/alibrandi-hero.webp"} alt={"Studio Alibrandi website pages: home, treatments, implants, paediatric care"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#C49A5C" }}>
              01 · Overview
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                Studio Alibrandi covers the full range of dental care: hygiene, orthodontics, oral surgery and aesthetic dentistry, across ten specialities.
              </p>
              <p style={{ margin: "0" }}>
                The site gives four decades of in-person trust an interface that feels as calm as the clinic. One treatment template serves ten pages. The booking action is never more than one scroll away. The visual language is warm, not clinical.
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#C49A5C", lineHeight: "1" }}>
                01
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Ten treatments, one template
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                One detail template had to carry every treatment, from Estetica Dentale to Urgenze, without feeling generic.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#C49A5C", lineHeight: "1" }}>
                02
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Reassurance over sterility
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Dental sites are often cold and clinical. This system had to feel warm and trustworthy.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#C49A5C", lineHeight: "1" }}>
                03
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                One clear action
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {"On every page, \"Prenota una visita\" had to stay the obvious next step."}
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#F7F3EC", color: "#1E1510", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "48px", alignItems: "start" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700", color: "#8a6a3a" }}>
                02 · Final design
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "64px", lineHeight: "0.95", textTransform: "uppercase" }}>
                The home page
              </h2>
              {" "}
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55" }}>
                Scroll inside the frame to see the full page. Each numbered section is documented for the developers.
              </p>
              {" "}
              <ol style={{ margin: "0", padding: "0", listStyle: "none", color: "#1E1510" }}>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    01
                  </span>
                  <span>
                    Header: fixed, 100 px, nav + Prenota CTA
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    02
                  </span>
                  <span>
                    Hero + 3 stat tiles: 41+ years, 10k+ smiles, 4.9 rating
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    03
                  </span>
                  <span>
                    Studio intro
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    04
                  </span>
                  <span>
                    Estetica banner: full bleed, dark overlay + CTA
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    05
                  </span>
                  <span>
                    Treatments grid: icon tile, title, copy
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    06
                  </span>
                  <span>
                    Why choose us: 5 step cards
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    07
                  </span>
                  <span>
                    Technology banner
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    08
                  </span>
                  <span>
                    Team CTA: photo, copy, button
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    09
                  </span>
                  <span>
                    Reviews: 5-star carousel
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#C49A5C", fontWeight: "600", minWidth: "24px" }}>
                    10
                  </span>
                  <span>
                    CTA banner + 4-column footer
                  </span>
                </li>
              </ol>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", boxShadow: "0 30px 80px rgba(0,0,0,0.18)", border: "1px solid rgba(0,0,0,0.08)" }}>
              {" "}
              <div style={{ height: "40px", display: "flex", alignItems: "center", gap: "8px", padding: "0 16px", background: "#1E1510" }}>
                {" "}
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "#C49A5C" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "rgba(255,255,255,0.4)" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "rgba(255,255,255,0.2)" }} />
                {" "}
              </div>
              {" "}
              <div className={"scrollbox"} tabIndex={0} aria-label={"Final home page design, scrollable"} style={{ height: "760px", overflowY: "auto" }}>
                <img src={"/images/alibrandi/a12.webp"} alt={"Full annotated home page design of Studio Alibrandi"} style={{ width: "100%", display: "block" }} />
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "96px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "32px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#C49A5C" }}>
                03 · Color
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "64px", lineHeight: "0.95", textTransform: "uppercase" }}>
                Palette
              </h2>
              {" "}
            </div>
            {" "}
            <p style={{ margin: "0", maxWidth: "420px", fontSize: "17px", lineHeight: "1.5", color: "#cdcecd" }}>
              Each primitive maps to a semantic token, with its real use and its contrast checked.
            </p>
            {" "}
          </div>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px" }}>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#1E1510", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Brown
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #1E1510
                </b>
                <span>
                  RGB 30, 21, 16
                </span>
                <span style={{ opacity: "0.85" }}>
                  Footer, CTA overlay
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#C49A5C", color: "#1E1510", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Gold
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #C49A5C
                </b>
                <span>
                  RGB 196, 154, 92
                </span>
                <span style={{ opacity: "0.85" }}>
                  Primary buttons, icons
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#0F1A2D", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Navy
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #0F1A2D
                </b>
                <span>
                  RGB 15, 26, 45
                </span>
                <span style={{ opacity: "0.85" }}>
                  Headings, body text
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#878C96", color: "#0F1A2D", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Muted gray
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #878C96
                </b>
                <span>
                  RGB 135, 140, 150
                </span>
                <span style={{ opacity: "0.85" }}>
                  {"Accent word, \"Dal 1985\""}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#FFFFFF", color: "#0F1A2D", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                White
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #FFFFFF
                </b>
                <span>
                  RGB 255, 255, 255
                </span>
                <span style={{ opacity: "0.85" }}>
                  Surfaces
                </span>
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div style={{ borderRadius: "24px", background: "#ffffff", color: "#1E1510", padding: "36px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "700" }}>
                04 · Poppins
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Poppins, sans-serif", fontSize: "120px", lineHeight: "1" }}>
                Aa
              </p>
              {" "}
              <span style={{ fontSize: "15px" }}>
                Display / headings · 76 / 48 / 24 px
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", background: "#C49A5C", color: "#1E1510", padding: "36px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "700" }}>
                Rethink Sans
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "'Rethink Sans', sans-serif", fontSize: "120px", lineHeight: "1" }}>
                Aa
              </p>
              {" "}
              <span style={{ fontSize: "15px" }}>
                Body / labels / captions · 17 / 15 / 14 / 12 px
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "16px 0 0", fontSize: "15px", color: "#cdcecd" }}>
            Poppins for display and headings. Rethink Sans for body, labels and captions.
          </p>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#C49A5C" }}>
            05 · Spacing, radius, grid
          </span>
          {" "}
          <div style={{ display: "flex", gap: "18px", alignItems: "flex-end", flexWrap: "wrap", padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                8
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                12
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                16
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                20
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                24
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                32
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                40
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                64
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "100px", height: "100px", borderRadius: "6px", background: "#C49A5C" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                100
              </span>
            </div>
          </div>
          {" "}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #C49A5C", borderRadius: "10px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-sm, 10px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Nav dropdown
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #C49A5C", borderRadius: "16px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-md, 16px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Icon tiles
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #C49A5C", borderRadius: "24px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-lg, 24px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Service cards
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #C49A5C", borderRadius: "40px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-xl, 40px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                CTA banner, footer
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #C49A5C", borderRadius: "999px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-full, 999px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Pills, buttons
              </span>
            </div>
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", fontSize: "15px" }}>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#C49A5C" }}>
                Desktop 1440
              </b>
              <br />
              12 columns · 64 margin · 24 gutter
            </div>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#C49A5C" }}>
                Tablet 834
              </b>
              <br />
              8 columns · 40 margin · 20 gutter
            </div>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#C49A5C" }}>
                Mobile 390
              </b>
              <br />
              4 columns · 16 margin · 16 gutter
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#F7F3EC", color: "#1E1510", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {" "}
                <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>
                  06 · Audit
                </span>
                {" "}
                <h2 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "64px", lineHeight: "0.95", textTransform: "uppercase" }}>
                  Found and fixed
                </h2>
                {" "}
              </div>
              {" "}
              <p style={{ margin: "0", maxWidth: "420px", fontSize: "17px", lineHeight: "1.5" }}>
                The handoff did not only document the site. It found the gaps and closed them.
              </p>
              {" "}
            </div>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#F7F3EC", color: "#1E1510", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#1E1510", color: "#C49A5C", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Invisible footer labels
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Footer nav and contact headings were #1E1510 on #1E1510: contrast 1.00:1. Flagged and fixed with a new token.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#F7F3EC", color: "#1E1510", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#1E1510", color: "#C49A5C", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Font drift
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  The footer logo used Montserrat, outside the system. Normalized to Poppins and Rethink Sans.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#F7F3EC", color: "#1E1510", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#1E1510", color: "#C49A5C", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Missing feedback
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Added error (#B3261E, 6.54:1) and success (#2F7D53, 5.02:1) tokens for the contact form.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#F7F3EC", color: "#1E1510", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#1E1510", color: "#C49A5C", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Missing states
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Proposed focus and disabled states for buttons, and a checked state for the privacy checkbox.
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "96px 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#C49A5C" }}>
                07 · Handoff deck
              </span>
              {" "}
              <h2 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "64px", lineHeight: "0.95", textTransform: "uppercase" }}>
                Every slide
              </h2>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {" "}
              <button type={"button"} onClick={v.prev} aria-label={"Previous slide"} style={{ width: "48px", height: "48px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "#f5f5ff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <path d={"M15 18l-6-6 6-6"} />
                </svg>
              </button>
              {" "}
              <span style={{ fontSize: "14px", minWidth: "64px", textAlign: "center" }}>
                {v.counter}
              </span>
              {" "}
              <button type={"button"} onClick={v.next} aria-label={"Next slide"} style={{ width: "48px", height: "48px", borderRadius: "999px", border: "none", background: "#C49A5C", color: "#1E1510", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <path d={"M9 18l6-6-6-6"} />
                </svg>
              </button>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {" "}
            {(v.tabs ?? []).map((t: any, i0: number) => (
              <Fragment key={i0}>
                {" "}
                <button type={"button"} onClick={t.pick} aria-pressed={t.on} style={{ height: "40px", padding: "0 16px", borderRadius: "999px", border: `1px solid ${t.border}`, background: t.bg, color: t.fg, font: "500 13px Inter, sans-serif", cursor: "pointer" }}>
                  {t.label}
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <div className={"scrollbox"} style={{ borderRadius: "24px", overflow: "hidden", overflowY: "auto", maxHeight: "820px", background: "#ffffff", border: "1px solid rgba(255,255,255,0.1)" }}>
            {" "}
            <img src={v.current.src} alt={`${v.current.label} slide`} style={{ width: "100%", display: "block" }} />
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/giorgelle" style={{ display: "block", textDecoration: "none", color: "#ffffff" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#E8293A", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Giorgelle →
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
