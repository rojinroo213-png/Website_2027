'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const slides = [{"label": "Cover", "src": "/images/giorgelle/g01.webp"}, {"label": "Overview", "src": "/images/giorgelle/g02.webp"}, {"label": "Color story", "src": "/images/giorgelle/g03.webp"}, {"label": "Semantic tokens", "src": "/images/giorgelle/g04.webp"}, {"label": "Typography", "src": "/images/giorgelle/g05.webp"}, {"label": "Type scale", "src": "/images/giorgelle/g06.webp"}, {"label": "Spacing + radius", "src": "/images/giorgelle/g07.webp"}, {"label": "Grid", "src": "/images/giorgelle/g08.webp"}, {"label": "Buttons", "src": "/images/giorgelle/g09.webp"}, {"label": "Inputs + forms", "src": "/images/giorgelle/g10.webp"}, {"label": "Cards + patterns", "src": "/images/giorgelle/g11.webp"}];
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
        bg: k === i ? '#E8293A' : 'transparent',
        fg: k === i ? '#ffffff' : '#f5f5ff',
        border: k === i ? '#E8293A' : 'rgba(255,255,255,0.25)',
        pick: () => go(k)
      }))
    };
  }
}

const css = "body{margin:0;background:#18181B}\na{color:#f5f5ff}a:hover{color:#E8293A}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#E8293A;border-radius:8px}\n@media (max-width:760px){\n.two{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function GiorgellePage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#18181B", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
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
              E-commerce
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Design system
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Dev handoff
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Beauty retail
            </span>
          </div>
          {" "}
          <h1 className={"ptitle"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "136px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            Giorgelle
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              Six beauty stores, one confident digital identity.
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Client
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  Giorgelle, Castelli Romani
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
            <img src={"/images/giorgelle/giorgelle-hero.webp"} alt={"Giorgelle website pages: home, store page, category, Fidelity Card"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#E8293A" }}>
              01 · Overview
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                {"Giorgelle sells make-up, skincare, perfumery and haircare from houses like Diego Dalla Palma, Kiko Milano, Collistar, MAC and L'Erbolario, across six stores in the Castelli Romani."}
              </p>
              <p style={{ margin: "0" }}>
                The site gives the business one front door: a multi-brand catalogue, a store network that reads as a feature and not a footer link, and a loyalty programme that connects the two.
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#E8293A", lineHeight: "1" }}>
                01
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Multi-brand without noise
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Dozens of third-party logos had to sit in a catalogue that still feels like Giorgelle.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#E8293A", lineHeight: "1" }}>
                02
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Retail, not just e-commerce
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Six addresses and six sets of hours had to feel as considered as the catalogue.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#E8293A", lineHeight: "1" }}>
                03
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Warmth at scale
              </b>
              {" "}
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Beauty retail runs on personal advice. The system had to stay warm as the catalogue grows.
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#FFF4F5", color: "#18181B", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx two"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "48px", alignItems: "start" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700", color: "#E8293A" }}>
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
              <ol style={{ margin: "0", padding: "0", listStyle: "none", color: "#18181B" }}>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    01
                  </span>
                  <span>
                    Navbar: fixed, 100 px, 64 px padding
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    02
                  </span>
                  <span>
                    Hero banner: carousel, 40 px radius
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    03
                  </span>
                  <span>
                    USP tiles x 4: stores, free make-up advice, originals, Fidelity Card
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    04
                  </span>
                  <span>
                    Promo banners x 2: dark + yellow CTA cards
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    05
                  </span>
                  <span>
                    Best sellers grid: product cards with badges
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    06
                  </span>
                  <span>
                    Categories grid
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    07
                  </span>
                  <span>
                    Fidelity CTA: split layout
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    08
                  </span>
                  <span>
                    Newsletter: dark section, email input
                  </span>
                </li>
                <li style={{ display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(0,0,0,0.1)", fontSize: "15px", lineHeight: "1.45" }}>
                  <span style={{ color: "#E8293A", fontWeight: "600", minWidth: "24px" }}>
                    09
                  </span>
                  <span>
                    Footer: black, 4 columns
                  </span>
                </li>
              </ol>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff", boxShadow: "0 30px 80px rgba(0,0,0,0.18)", border: "1px solid rgba(0,0,0,0.08)" }}>
              {" "}
              <div style={{ height: "40px", display: "flex", alignItems: "center", gap: "8px", padding: "0 16px", background: "#18181B" }}>
                {" "}
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "#E8293A" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "rgba(255,255,255,0.4)" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "rgba(255,255,255,0.2)" }} />
                {" "}
              </div>
              {" "}
              <div className={"scrollbox"} tabIndex={0} aria-label={"Final home page design, scrollable"} style={{ height: "760px", overflowY: "auto" }}>
                <img src={"/images/giorgelle/g12.webp"} alt={"Full annotated home page design of Giorgelle"} style={{ width: "100%", display: "block" }} />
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#E8293A" }}>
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
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#18181B", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Black
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #18181B
                </b>
                <span>
                  RGB 24, 24, 27
                </span>
                <span style={{ opacity: "0.85" }}>
                  Text, headings, prices
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#E8293A", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Red
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #E8293A
                </b>
                <span>
                  RGB 232, 41, 58
                </span>
                <span style={{ opacity: "0.85" }}>
                  Add to cart, badges, savings
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#E8DDF5", color: "#18181B", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Lila
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #E8DDF5
                </b>
                <span>
                  RGB 232, 221, 245
                </span>
                <span style={{ opacity: "0.85" }}>
                  USP tiles, soft surfaces
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#FFB900", color: "#18181B", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Orange
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "20px" }}>
                  #FFB900
                </b>
                <span>
                  RGB 255, 185, 0
                </span>
                <span style={{ opacity: "0.85" }}>
                  Promo cards
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "300px", borderRadius: "24px", background: "#FFFFFF", color: "#18181B", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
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
            <div style={{ borderRadius: "24px", background: "#ffffff", color: "#18181B", padding: "36px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "700" }}>
                04 · Bowlby One
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "'Bowlby One', sans-serif", fontSize: "120px", lineHeight: "1" }}>
                Aa
              </p>
              {" "}
              <span style={{ fontSize: "15px" }}>
                Promo banners only · size varies
              </span>
              {" "}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", background: "#E8293A", color: "#ffffff", padding: "36px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", fontWeight: "700" }}>
                Inter
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Inter, sans-serif", fontSize: "120px", lineHeight: "1" }}>
                Aa
              </p>
              {" "}
              <span style={{ fontSize: "15px" }}>
                Prices, buttons, labels, body · 30 / 24 / 16 / 14 / 12 px
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "16px 0 0", fontSize: "15px", color: "#cdcecd" }}>
            Inter carries the whole product UI. Bowlby One stays inside promo banner artwork only.
          </p>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#E8293A" }}>
            05 · Spacing, radius, grid
          </span>
          {" "}
          <div style={{ display: "flex", gap: "18px", alignItems: "flex-end", flexWrap: "wrap", padding: "28px", borderRadius: "24px", background: "rgba(255,255,255,0.05)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                8
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                12
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                16
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                20
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                24
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                32
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                40
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                56
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "6px", background: "#E8293A" }} />
              <span style={{ fontSize: "12px", color: "#b3b3b3" }}>
                64
              </span>
            </div>
          </div>
          {" "}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #E8293A", borderRadius: "8px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-sm, 8px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Badges, chips
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #E8293A", borderRadius: "16px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-lg, 16px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                CTA, size pills, tabs
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #E8293A", borderRadius: "20px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-md, 20px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Product card images
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #E8293A", borderRadius: "40px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-md, 40px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Shop card, banners
              </span>
            </div>
            <div style={{ flex: "1 1 160px", padding: "18px", borderRadius: "18px", background: "rgba(255,255,255,0.05)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ width: "64px", height: "64px", border: "2px solid #E8293A", borderRadius: "999px" }} />
              <b style={{ fontSize: "14px" }}>
                radius-full, 999px
              </b>
              <span style={{ fontSize: "13px", color: "#b3b3b3" }}>
                Pills, dots, icon buttons
              </span>
            </div>
          </div>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", fontSize: "15px" }}>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#E8293A" }}>
                Desktop 1440
              </b>
              <br />
              12 columns · 64 margin · 24 gutter
            </div>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#E8293A" }}>
                Tablet 834
              </b>
              <br />
              8 columns · 40 margin · 20 gutter
            </div>
            {" "}
            <div style={{ padding: "20px", borderRadius: "18px", border: "1px solid rgba(255,255,255,0.12)" }}>
              <b style={{ color: "#E8293A" }}>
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
        <section style={{ background: "#FFF4F5", color: "#18181B", padding: "96px 0" }}>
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
              <div style={{ padding: "24px", borderRadius: "20px", background: "#FFF4F5", color: "#18181B", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#18181B", color: "#E8293A", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Font drift
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Bowlby One appeared in live UI text. Normalized to Inter for all real interface text.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#FFF4F5", color: "#18181B", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#18181B", color: "#E8293A", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Missing feedback
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Added error (#B3261E, 6.54:1) and success (#2F7D53, 5.02:1) tokens for forms and the newsletter.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#FFF4F5", color: "#18181B", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#18181B", color: "#E8293A", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Full button states
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  Defined hover (10% darker), pressed (20% darker), focus ring, disabled and loading.
                </span>
              </div>
              <div style={{ padding: "24px", borderRadius: "20px", background: "#FFF4F5", color: "#18181B", display: "flex", flexDirection: "column", gap: "8px" }}>
                {" "}
                <span style={{ alignSelf: "flex-start", padding: "5px 10px", borderRadius: "999px", background: "#18181B", color: "#E8293A", fontSize: "11px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Fixed
                </span>
                {" "}
                <b style={{ fontSize: "18px" }}>
                  Empty and loading
                </b>
                <span style={{ fontSize: "14px", lineHeight: "1.55" }}>
                  {"Designed \"Nessun prodotto trovato\" with a reset action, and a skeleton grid for loading."}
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
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#E8293A" }}>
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
              <button type={"button"} onClick={v.next} aria-label={"Next slide"} style={{ width: "48px", height: "48px", borderRadius: "999px", border: "none", background: "#E8293A", color: "#ffffff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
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
        <Link href="/work/aura" style={{ display: "block", textDecoration: "none", color: "#ffffff" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#073B3A", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Aura →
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
