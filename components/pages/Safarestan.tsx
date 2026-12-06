'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    const pages = [{"label": "Home", "img": "/images/safarestan/safarestan-home.webp"}, {"label": "Search results", "img": "/images/safarestan/saf-search.webp"}, {"label": "Passenger details", "img": "/images/safarestan/saf-pass.webp"}];
    const wp = this.state.wp ?? 0;
    return {
      webImg: pages[wp].img,
      webLabel: pages[wp].label,
      webTabs: pages.map((pg, k) => ({ label: pg.label, on: k === wp ? 'true' : 'false', bg: k === wp ? '#FDC700' : 'transparent', fg: k === wp ? '#060F3A' : '#f5f5ff', pick: () => this.setState({ wp: k }) }))
    };
  }
}

const css = "body{margin:0;background:#060F3A}\na{color:#f5f5ff}a:hover{color:#FDC700}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.lift{transition:transform .6s cubic-bezier(.22,1,.36,1)}\n.lift:hover{transform:translateY(-14px)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#FDC700;border-radius:8px}\n@media (max-width:760px){\n.two,.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.six{grid-template-columns:repeat(3,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function SafarestanPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#060F3A", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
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
              Travel
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              UX / UI
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Web + App
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Marketing
            </span>
          </div>
          {" "}
          <h1 className={"ptitle"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "112px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            Safarestan
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              Simplifying travel booking in a crowded market.
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Client
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  Safarestan, Tehran
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Role
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  {"Product & Visual Designer"}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Years
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  2018 to 2019
                </dd>
              </div>
              {" "}
            </dl>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 24px 96px", boxSizing: "border-box" }}>
          {" "}
          <div className={"zoom"} style={{ borderRadius: "32px", overflow: "hidden", background: "#ffffff" }}>
            <img src={"/images/safarestan/safarestan-hero.webp"} alt={"Safarestan app and website on a phone and a laptop"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FDC700" }}>
              01 · Brief
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                Safarestan brings flights, hotels, trains, insurance and tours into one search. Its promise: the best price, fast.
              </p>
              <p style={{ margin: "0" }}>
                I redesigned the key screens of the website and the app: home, search results, passenger details and profile. I also designed the marketing visuals.
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FDC700" }}>
            02 · The problem
          </p>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#101a4d", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FDC700", lineHeight: "1" }}>
                01
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Hidden total cost
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Users left when the final price was not clear. Price transparency was the biggest trust driver.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#101a4d", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FDC700", lineHeight: "1" }}>
                02
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Too many options
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Results with weak hierarchy made less experienced travellers give up in seconds.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#101a4d", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FDC700", lineHeight: "1" }}>
                03
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                No internal data
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                There was no access to analytics. Research came from public sources, competitors and interviews.
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "72px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FDC700" }}>
            03 · Design solutions
          </p>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Website
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Clear search, the total price up front, filters always in view. Right-to-left layout in Persian. Choose a page and scroll inside the frame.
              </p>
            </div>
            <div role={"group"} aria-label={"Choose a page"} style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {" "}
              {(v.webTabs ?? []).map((w: any, i0: number) => (
                <Fragment key={i0}>
                  {" "}
                  <button type={"button"} onClick={w.pick} aria-pressed={w.on} style={{ height: "44px", padding: "0 20px", borderRadius: "999px", border: "1.5px solid #FDC700", background: w.bg, color: w.fg, font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
                    {w.label}
                  </button>
                  {" "}
                </Fragment>
              ))}
            </div>
            {" "}
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#ffffff" }}>
              {" "}
              <div style={{ height: "40px", display: "flex", alignItems: "center", gap: "8px", padding: "0 16px", background: "#101a4d" }}>
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "#FDC700" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "999px", background: "rgba(255,255,255,0.4)" }} />
                <span style={{ marginLeft: "12px", fontSize: "12px", color: "#f5f5ff" }}>
                  {"Safarestan · "}{v.webLabel}
                </span>
              </div>
              {" "}
              <div className={"scrollbox"} tabIndex={0} aria-label={"Website page, scrollable"} style={{ height: "760px", overflowY: "auto" }}>
                <img src={v.webImg} alt={"Safarestan website page"} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                App
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Login, guest prompt, sign up, profile and the empty search state.
              </p>
            </div>
            <div style={{ borderRadius: "28px", background: "#FDC700", padding: "48px 32px 0", display: "flex", gap: "16px", justifyContent: "center", alignItems: "flex-start", flexWrap: "wrap", overflow: "hidden", maxHeight: "640px" }}>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/safarestan/saf-a1.webp"} alt={"App screen 1"} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "48px" }}>
                <img src={"/images/safarestan/saf-a2.webp"} alt={"App screen 2"} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/safarestan/saf-a3.webp"} alt={"App screen 3"} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "48px" }}>
                <img src={"/images/safarestan/saf-a4.webp"} alt={"App screen 4"} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/safarestan/saf-a5.webp"} alt={"App screen 5"} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Marketing
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                App banners, loading and pop-up banners, publisher ads and the SibApp store banner.
              </p>
            </div>
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", alignItems: "start" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m1.webp"} alt={"Marketing 1"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m2.webp"} alt={"Marketing 2"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m3.webp"} alt={"Marketing 3"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m4.webp"} alt={"Marketing 4"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m5.webp"} alt={"Marketing 5"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m6.webp"} alt={"Marketing 6"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m11.webp"} alt={"Marketing 7"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m9.webp"} alt={"Marketing 8"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m10.webp"} alt={"Marketing 9"} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/safarestan/saf-m7.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box" }}>
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#FDC700", color: "#060F3A" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                2M+
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                annual visits after the redesign
              </p>
            </div>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#101a4d", color: "#f5f5ff" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                35 → 2
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                Google rank for flight booking
              </p>
            </div>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#101a4d", color: "#f5f5ff" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                15+
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                usability test sessions
              </p>
            </div>
          </div>
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FDC700" }}>
            04 · Palette
          </p>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px" }}>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#FDC700", color: "#060F3A", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Yellow
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #FDC700
                </b>
                <span>
                  RGB 253, 199, 0
                </span>
                <span style={{ opacity: "0.85" }}>
                  Brand, primary actions
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#060F3A", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Navy
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #060F3A
                </b>
                <span>
                  RGB 6, 15, 58
                </span>
                <span style={{ opacity: "0.85" }}>
                  App bars, footer
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#101828", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Ink
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #101828
                </b>
                <span>
                  RGB 16, 24, 40
                </span>
                <span style={{ opacity: "0.85" }}>
                  Text
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#FFFFFF", color: "#060F3A", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                White
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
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
        <section style={{ background: "#FFF9E0", color: "#060F3A", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>
              05 · What I learned
            </p>
            {" "}
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#060F3A", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#060F3A" }}>
                  01
                </span>
                <b style={{ fontSize: "19px" }}>
                  Research works without data
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  Public sources, competitor analysis and interviews were enough to find the friction that shaped the redesign.
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#060F3A", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#060F3A" }}>
                  02
                </span>
                <b style={{ fontSize: "19px" }}>
                  Bring developers in early
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  Engineering limits inside the design process prevented rework and kept every solution buildable.
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/starcks" style={{ display: "block", textDecoration: "none", color: "#012030" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#45C4B0", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Starcks →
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
