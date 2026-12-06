'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { DCLogic, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    return {};
  }
}

const css = "body{margin:0;background:#0E0E0E}\na{color:#f5f5ff}a:hover{color:#FF444F}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.lift{transition:transform .6s cubic-bezier(.22,1,.36,1)}\n.lift:hover{transform:translateY(-14px)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#FF444F;border-radius:8px}\n@media (max-width:760px){\n.two,.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.six{grid-template-columns:repeat(3,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function DerivPage() {
  useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#0E0E0E", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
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
              Fintech
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Rebrand
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Product design
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              Illustration
            </span>
          </div>
          {" "}
          <h1 className={"ptitle"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "150px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            Deriv
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              Rebranding a trading pioneer for a new era.
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Client
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  Binary.com | Deriv, Malaysia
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
                  2019 to 2021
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
            <img src={"/images/deriv/deriv-hero.webp"} alt={"Deriv website on a laptop"} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FF444F" }}>
              01 · Brief
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                Binary.com, one of the first online trading platforms, became Deriv: a modern brand built to earn more trust and to compete with a new generation of fintech.
              </p>
              <p style={{ margin: "0" }}>
                I worked in a design team that grew from 10 to 21 designers. I contributed to the brand book and the secondary palette, and designed icons, illustrations, website UI and marketing.
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FF444F" }}>
            02 · The problem
          </p>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#1b1b1b", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FF444F", lineHeight: "1" }}>
                01
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                One language for 21 designers
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Product, marketing and motion teams worked at the same time. They needed one shared system.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#1b1b1b", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FF444F", lineHeight: "1" }}>
                02
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Change without losing users
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Binary.com had a large, loyal user base. The new site had to feel new, but still familiar.
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#1b1b1b", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#FF444F", lineHeight: "1" }}>
                03
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                Scope against capacity
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                Every improvement had to fit development capacity, timelines and resources.
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "72px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FF444F" }}>
            03 · Design solutions
          </p>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Brand book
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Tone, color, type and usage rules for the whole team.
              </p>
            </div>
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", alignItems: "start" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb1.webp"} alt={"Brand book 1"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb2.webp"} alt={"Brand book 2"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb4.webp"} alt={"Brand book 3"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb5.webp"} alt={"Brand book 4"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb9.webp"} alt={"Brand book 5"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-bb6.webp"} alt={"Brand book 6"} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Website: before and after
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Binary.com on the left, the new Deriv landing page on the right. Scroll inside each frame.
              </p>
            </div>
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px" }}>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", color: "#b3b3b3" }}>
                  Before · Binary.com
                </span>
                <div className={"scrollbox"} tabIndex={0} aria-label={"Before, scrollable"} style={{ borderRadius: "20px", background: "#ffffff", height: "680px", overflowY: "auto" }}>
                  <img src={"/images/deriv/d-before.webp"} alt={"Binary.com home page before the redesign"} style={{ width: "100%", display: "block" }} />
                </div>
              </div>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", color: "#FF444F" }}>
                  After · Deriv
                </span>
                <div className={"scrollbox"} tabIndex={0} aria-label={"After, scrollable"} style={{ borderRadius: "20px", background: "#ffffff", height: "680px", overflowY: "auto" }}>
                  <img src={"/images/deriv/d-after.webp"} alt={"New Deriv landing page"} style={{ width: "100%", display: "block" }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Icons
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Two versions: the first with the primary palette, the second with the new secondary palette. Same stroke, same corner radius.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#111111" }}>
                <img src={"/images/deriv/d-ic1.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#111111" }}>
                <img src={"/images/deriv/d-ic2.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#111111" }}>
                <img src={"/images/deriv/d-ic3.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                Illustrations
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                Isometric illustrations for product, website and campaigns.
              </p>
            </div>
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px", alignItems: "start" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il1.webp"} alt={"Illustrations 1"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il2.webp"} alt={"Illustrations 2"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il3.webp"} alt={"Illustrations 3"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il4.webp"} alt={"Illustrations 4"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il5.webp"} alt={"Illustrations 5"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <img src={"/images/deriv/d-il6.webp"} alt={"Illustrations 6"} style={{ width: "100%", display: "block" }} />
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
                Social posts and ad banners, all built on the same visual system.
              </p>
            </div>
            <div className={"six"} style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "12px", alignItems: "start" }}>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so1.webp"} alt={"Marketing 1"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so2.webp"} alt={"Marketing 2"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so3.webp"} alt={"Marketing 3"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so4.webp"} alt={"Marketing 4"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so5.webp"} alt={"Marketing 5"} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-so6.webp"} alt={"Marketing 6"} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-ad2.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "20px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/deriv/d-ad4.webp"} alt={""} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#FF444F" }}>
            04 · Palette
          </p>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px" }}>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#FF444F", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Coral red
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #FF444F
                </b>
                <span>
                  RGB 255, 68, 79
                </span>
                <span style={{ opacity: "0.85" }}>
                  Brand, actions
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#0E0E0E", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Black
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #0E0E0E
                </b>
                <span>
                  RGB 14, 14, 14
                </span>
                <span style={{ opacity: "0.85" }}>
                  Text, surfaces
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#FFC71B", color: "#0E0E0E", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Sunglow
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #FFC71B
                </b>
                <span>
                  RGB 255, 199, 27
                </span>
                <span style={{ opacity: "0.85" }}>
                  Secondary
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#8CB761", color: "#0E0E0E", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Olivine
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #8CB761
                </b>
                <span>
                  RGB 140, 183, 97
                </span>
                <span style={{ opacity: "0.85" }}>
                  Secondary
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#2A8F9D", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Jelly bean
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #2A8F9D
                </b>
                <span>
                  RGB 42, 143, 157
                </span>
                <span style={{ opacity: "0.85" }}>
                  Secondary
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#3C77AE", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Steel blue
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #3C77AE
                </b>
                <span>
                  RGB 60, 119, 174
                </span>
                <span style={{ opacity: "0.85" }}>
                  Secondary
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#6950A1", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                Butterfly bush
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  #6950A1
                </b>
                <span>
                  RGB 105, 80, 161
                </span>
                <span style={{ opacity: "0.85" }}>
                  Secondary
                </span>
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#F7F2F2", color: "#0E0E0E", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>
              05 · What I learned
            </p>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#0E0E0E", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#0E0E0E" }}>
                  01
                </span>
                <b style={{ fontSize: "19px" }}>
                  Systems scale people
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  A shared palette and clear rules let 21 designers ship work that looks like one team.
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#0E0E0E", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#0E0E0E" }}>
                  02
                </span>
                <b style={{ fontSize: "19px" }}>
                  Respect existing users
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  During a rebrand, keep the familiar flows. Change the look first, the habits later.
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#0E0E0E", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#0E0E0E" }}>
                  03
                </span>
                <b style={{ fontSize: "19px" }}>
                  Small parts, big reach
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  Icons and illustrations look small, but they carry the brand into every screen.
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/safarestan" style={{ display: "block", textDecoration: "none", color: "#060F3A" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#FDC700", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                Next project
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                Safarestan →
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
