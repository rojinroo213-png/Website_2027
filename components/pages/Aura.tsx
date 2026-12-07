'use client';

import { Fragment } from 'react';
import Link from '@/lib/SmartLink';
import AuraBrandIdentity from '@/components/sections/AuraBrandIdentity';
import AuraDesignSystem from '@/components/sections/AuraDesignSystem';
import { DCLogic, useLogic } from '@/lib/dc';
import { useT } from '@/lib/i18n';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    return {};
  }
}

const css = "body{margin:0;background:#062A29}\na{color:#f5f5ff}a:hover{color:#8FC1B0}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.lift{transition:transform .6s cubic-bezier(.22,1,.36,1)}\n.lift:hover{transform:translateY(-14px)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#8FC1B0;border-radius:8px}\n@media (max-width:760px){\n.two,.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.three{grid-template-rows:none !important}.three>.zoom{grid-row:auto !important;height:300px}\n.six{grid-template-columns:repeat(3,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}\n.ascroll::-webkit-scrollbar{width:8px}.ascroll::-webkit-scrollbar-thumb{background:#6c9a8b;border-radius:8px}";

export default function AuraPage() {
  useLogic(Logic);
  const tr = useT();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#062A29", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <div aria-hidden={"true"} style={{ height: "104px" }} />
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "48px 48px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Healthcare")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Brand")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Web design")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Webflow")}
            </span>
          </div>
          {" "}
          <h1 className={"ptitle otl otl-aura"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "150px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            {tr("Aura")}
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              {tr("Building trust for a modern aesthetic clinic.")}
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {tr("Client")}
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  {tr("Aura Medical Clinic, Rome")}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {tr("Role")}
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  {tr("Product & Brand Designer")}
                </dd>
              </div>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {tr("Years")}
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  {tr("[YEAR]")}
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
            <img src={"/images/aura/aura-hero.webp"} alt={tr("Aura Medical Clinic shop sign")} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#8FC1B0" }}>
              {tr("01 · Brief")}
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                {tr("Aura is an aesthetic medicine clinic for natural beauty and wellbeing, with non-invasive treatments.")}
              </p>
              <p style={{ margin: "0" }}>
                {tr("I took it from zero to live: the brand, the social media system, the website design and the build in Webflow.")}
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#8FC1B0" }}>
            {tr("02 · The problem")}
          </p>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B3A38", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#8FC1B0", lineHeight: "1" }}>
                {tr("01")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("Trust before words")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("Aesthetic medicine must look safe and expert at first sight, before users read any copy.")}
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B3A38", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#8FC1B0", lineHeight: "1" }}>
                {tr("02")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("Warm, not cold")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("The brand had to feel medical and credible, but also welcoming and human.")}
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B3A38", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#8FC1B0", lineHeight: "1" }}>
                {tr("03")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("Stand out")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("Many clinics share the same beige, serif, luxury look. Aura needed a memorable identity.")}
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "72px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#8FC1B0" }}>
            {tr("03 · Design solutions")}
          </p>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Brand identity")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("A stylised flower and the letter A in one pictogram, the name in Marigny Bold, and a palette of dark green, sage and light neutral.")}
              </p>
            </div>
            <AuraBrandIdentity />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Social media system")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("Templates for posts, stories and reel covers, plus print and in-clinic materials.")}
              </p>
            </div>
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gridTemplateRows: "350px 294px", gap: "16px", padding: "24px", borderRadius: "24px", background: "#1b1a1a" }}>
              <div className={"zoom"} style={{ display: "flex", alignItems: "center", justifyContent: "center", gridRow: "span 2" }}>
                <img src={"/images/aura/aura-phone.webp"} alt={tr("Aura Instagram profile on a phone")} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={"/images/aura/aura-cards.webp"} alt={tr("Business cards")} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={"/images/aura/aura-tshirt-tote.webp"} alt={tr("T-shirt and tote bag")} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={"/images/aura/aura-bottle.webp"} alt={tr("Water bottle")} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={"/images/aura/aura-cap.webp"} alt={tr("Cap")} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Design system")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("Website tokens and components: color, type, spacing, radius, motion, icons, buttons, forms, cards and footer. Scroll inside the frame.")}
              </p>
            </div>
            <AuraDesignSystem />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Live website")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("Designed and built in Webflow, with responsive layouts, interactions and QA. Scroll inside the frame to see the full home page.")}
              </p>
            </div>
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#073b3a", boxShadow: "0 24px 64px rgba(0,0,0,0.35)" }}>
              <div style={{ height: "44px", display: "flex", alignItems: "center", gap: "8px", padding: "0 18px", background: "#0a2f2e" }}>
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#f8f7ff" }} />
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#6c9a8b" }} />
                <span style={{ width: "12px", height: "12px", borderRadius: "999px", background: "#3f6e62" }} />
                <span style={{ marginLeft: "16px", padding: "4px 16px", borderRadius: "999px", background: "rgba(255,255,255,0.08)", color: "#bce1d1", fontSize: "12px" }}>
                  {tr("auramedicalclinic.it · Home")}
                </span>
                <span style={{ marginLeft: "auto", color: "#bce1d1", fontSize: "12px" }}>
                  {tr("Scroll inside the frame")}
                </span>
              </div>
              <div className={"ascroll"} tabIndex={0} aria-label={tr("Aura website home page, scrollable")} style={{ height: "760px", overflowY: "auto", background: "#ffffff" }}>
                <img src={"/images/aura/aura-site-full.webp"} alt={tr("Aura website home page: hero, services, numbers, team, before and after, contact form, Instagram feed and footer")} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#8FC1B0" }}>
            {tr("04 · Palette")}
          </p>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px" }}>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#073B3A", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Dark green")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#073B3A")}
                </b>
                <span>
                  {tr("RGB 7, 59, 58")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Brand, headings")}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#6C9A8B", color: "#062A29", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Sage")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#6C9A8B")}
                </b>
                <span>
                  {tr("RGB 108, 154, 139")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Secondary, accents")}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#F8F7FF", color: "#073B3A", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Light neutral")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#F8F7FF")}
                </b>
                <span>
                  {tr("RGB 248, 247, 255")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Surfaces")}
                </span>
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#F8F7FF", color: "#062A29", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>
              {tr("05 · What I learned")}
            </p>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#062A29", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#062A29" }}>
                  {tr("01")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("Look outside the category")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("The first three directions were too clinical, too luxury, too generic. The fourth worked because it looked at hospitality, not medicine.")}
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#062A29", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#062A29" }}>
                  {tr("02")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("Design for the build")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("Building the site in Webflow myself kept every detail of the system in the live product.")}
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#062A29", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#062A29" }}>
                  {tr("03")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("One system, every touchpoint")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("Brand, social and web share the same tokens, so the clinic looks the same everywhere.")}
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/deriv" style={{ display: "block", textDecoration: "none", color: "#ffffff" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#FF444F", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                {tr("Next project")}
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                {tr("Deriv →")}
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
