'use client';

import { Fragment } from 'react';
import Link from '@/lib/SmartLink';
import { DCLogic, useLogic } from '@/lib/dc';
import { useT } from '@/lib/i18n';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    return {};
  }
}

const css = "body{margin:0;background:#012030}\na{color:#f5f5ff}a:hover{color:#45C4B0}\n.zoom{transition:transform 1s cubic-bezier(.22,1,.36,1)}\n.zoom:hover{transform:scale(1.02)}\n.lift{transition:transform .6s cubic-bezier(.22,1,.36,1)}\n.lift:hover{transform:translateY(-14px)}\n.sw{transition:flex-grow .6s cubic-bezier(.22,1,.36,1)}\n.sw:hover{flex-grow:2.2 !important}\n.icell{background:#011b29;padding:18%;transition:background-color .3s ease}\n.icell:hover{background:#0b3246}\n.icell img{transition:filter .3s ease}.icell:hover img{filter:brightness(2.4)}\n.scrollbox::-webkit-scrollbar{width:8px}.scrollbox::-webkit-scrollbar-thumb{background:#45C4B0;border-radius:8px}\n@media (max-width:760px){\n.two,.three{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.six{grid-template-columns:repeat(3,minmax(0,1fr)) !important}\n.icongrid{grid-template-columns:repeat(4,minmax(0,1fr)) !important}\n.illgrid{grid-template-columns:repeat(2,minmax(0,1fr)) !important}\n.ptitle{font-size:64px !important}\n.swrow{flex-direction:column}\n.wrapx{padding-left:20px !important;padding-right:20px !important}\n}";

export default function StarcksPage() {
  useLogic(Logic);
  const tr = useT();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#012030", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif" }}>
        {" "}
        <div aria-hidden={"true"} style={{ height: "104px" }} />
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "48px 48px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
          {" "}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Web3")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Product design")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Brand")}
            </span>
            <span style={{ padding: "8px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.25)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
              {tr("Design system")}
            </span>
          </div>
          {" "}
          <h1 className={"ptitle otl otl-starcks"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "150px", lineHeight: "0.88", letterSpacing: "-4px", textTransform: "uppercase" }}>
            {tr("Starcks")}
          </h1>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", alignItems: "end" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "28px", lineHeight: "1.3", maxWidth: "560px" }}>
              {tr("Turning football fandom into a digital economy.")}
            </p>
            {" "}
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {" "}
              <div>
                <dt style={{ fontSize: "12px", color: "#a8a8a8", textTransform: "uppercase", letterSpacing: "1px" }}>
                  {tr("Client")}
                </dt>
                <dd style={{ margin: "6px 0 0", fontSize: "15px" }}>
                  {tr("Starcks.io, Rome")}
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
                  {tr("2023 to 2025")}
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
          <div className={"zoom"} style={{ borderRadius: "32px", overflow: "hidden", background: "#012030" }}>
            <img src={"/images/starcks/st-banner.webp"} alt={tr("Starcks cover")} style={{ width: "100%", display: "block" }} />
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#45C4B0" }}>
              {tr("01 · Brief")}
            </p>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "20px", lineHeight: "1.55", color: "#e6e6e6" }}>
              <p style={{ margin: "0" }}>
                {tr("Starcks lets fans buy and trade tokens of real football players. The value of each token moves with the player's performance in live matches.")}
              </p>
              <p style={{ margin: "0" }}>
                {tr("I joined at an early stage as the only designer. I rebuilt the brand, designed THE GAME, a mobile fantasy football app, and made the first design system and brand book.")}
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#45C4B0" }}>
            {tr("02 · The problem")}
          </p>
          {" "}
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B2D3E", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#45C4B0", lineHeight: "1" }}>
                {tr("01")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("No precedent")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("No product linked real match performance to token value. There was no pattern to copy, so the design logic and user education started from zero.")}
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B2D3E", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#45C4B0", lineHeight: "1" }}>
                {tr("02")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("Trust in Web3")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("Italian fans knew fantasy football, but not wallets and volatile tokens. The product had to feel safe and clear.")}
              </span>
            </div>
            <div style={{ padding: "28px", borderRadius: "24px", background: "#0B2D3E", border: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: "12px" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", color: "#45C4B0", lineHeight: "1" }}>
                {tr("03")}
              </span>
              {" "}
              <b style={{ fontSize: "20px", fontWeight: "600" }}>
                {tr("One designer, small budget")}
              </b>
              <span style={{ fontSize: "15px", lineHeight: "1.55", color: "#cdcecd" }}>
                {tr("Brand, product and marketing with one designer and tight deadlines. Every decision had to have high impact.")}
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "72px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#45C4B0" }}>
            {tr("03 · Design solutions")}
          </p>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("The Game")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("Pick a tactic, build a formation, choose players, follow your team. A game layer on top of the tokens, so fans come back for more than trading.")}
              </p>
            </div>
            <div style={{ borderRadius: "28px", background: "#45C4B0", padding: "48px 32px 0", display: "flex", gap: "16px", justifyContent: "center", alignItems: "flex-start", flexWrap: "wrap", overflow: "hidden", maxHeight: "640px" }}>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/starcks/st-p1.webp"} alt={tr("The Game screen 1")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "48px" }}>
                <img src={"/images/starcks/st-p2.webp"} alt={tr("The Game screen 2")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/starcks/st-p3.webp"} alt={tr("The Game screen 3")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "48px" }}>
                <img src={"/images/starcks/st-p4.webp"} alt={tr("The Game screen 4")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "0px" }}>
                <img src={"/images/starcks/st-p5.webp"} alt={tr("The Game screen 5")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
              <div className={"lift"} style={{ flex: "1 1 140px", maxWidth: "230px", aspectRatio: "390 / 844", borderRadius: "26px", overflow: "hidden", border: "6px solid #0d0d0d", background: "#0d0d0d", boxShadow: "0 24px 48px rgba(0,0,0,0.3)", marginTop: "48px" }}>
                <img src={"/images/starcks/st-p6.webp"} alt={tr("The Game screen 6")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("The full flow")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("A walkthrough of THE GAME prototype: team, formation, game calendar and wallet.")}
              </p>
            </div>
            <div style={{ borderRadius: "24px", overflow: "hidden", background: "#5f8ea0", aspectRatio: "1440 / 738" }}>
              <video src={"/video/starcks-game.mp4"} poster={"/video/starcks-game-poster.webp"} autoPlay muted loop playsInline controls preload={"metadata"} aria-label={tr("Screen recording of THE GAME prototype: team, formation, game calendar and wallet")} style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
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
                {tr("Atoms and molecules: jerseys, badges, player cards, prize banners and icons. One library for app, web and marketing.")}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              <div className={"icongrid"} role={"img"} aria-label={tr("Starcks icon set: 40 line icons")} style={{ display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))", gap: "3px", background: "#0b3246", borderRadius: "24px", overflow: "hidden" }}>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-01.webp"} alt={tr("Starcks icon: coins")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-02.webp"} alt={tr("Starcks icon: calendar")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-03.webp"} alt={tr("Starcks icon: arrow down")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-04.webp"} alt={tr("Starcks icon: edit")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-05.webp"} alt={tr("Starcks icon: edit profile")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-06.webp"} alt={tr("Starcks icon: goalkeeper glove and ball")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-07.webp"} alt={tr("Starcks icon: shield and sword")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-08.webp"} alt={tr("Starcks icon: crossed swords")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-09.webp"} alt={tr("Starcks icon: shield")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-10.webp"} alt={tr("Starcks icon: growth chart")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-11.webp"} alt={tr("Starcks icon: close")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-12.webp"} alt={tr("Starcks icon: game controller")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-13.webp"} alt={tr("Starcks icon: settings")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-14.webp"} alt={tr("Starcks icon: information")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-15.webp"} alt={tr("Starcks icon: add user")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-16.webp"} alt={tr("Starcks icon: podium")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-17.webp"} alt={tr("Starcks icon: first place")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-18.webp"} alt={tr("Starcks icon: second place")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-19.webp"} alt={tr("Starcks icon: list")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-20.webp"} alt={tr("Starcks icon: lock")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-21.webp"} alt={tr("Starcks icon: news")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-22.webp"} alt={tr("Starcks icon: filters")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-23.webp"} alt={tr("Starcks icon: speedometer")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-24.webp"} alt={tr("Starcks icon: profile card")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-25.webp"} alt={tr("Starcks icon: plus")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-26.webp"} alt={tr("Starcks icon: arrow up")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-27.webp"} alt={tr("Starcks icon: gift")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-28.webp"} alt={tr("Starcks icon: user")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-29.webp"} alt={tr("Starcks icon: basket")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-30.webp"} alt={tr("Starcks icon: search results")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-31.webp"} alt={tr("Starcks icon: calendar with trophy")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-32.webp"} alt={tr("Starcks icon: player card")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-33.webp"} alt={tr("Starcks icon: cart")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-34.webp"} alt={tr("Starcks icon: lifebuoy")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-35.webp"} alt={tr("Starcks icon: tactics board")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-36.webp"} alt={tr("Starcks icon: tournament bracket")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-37.webp"} alt={tr("Starcks icon: ball and pennants")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-38.webp"} alt={tr("Starcks icon: help")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-39.webp"} alt={tr("Starcks icon: checklist")} style={{ width: "100%", display: "block" }} />
                </div>
                <div className={"icell"}>
                  <img src={"/images/starcks/starcks-icon-40.webp"} alt={tr("Starcks icon: wallet")} style={{ width: "100%", display: "block" }} />
                </div>
              </div>
              <div className={"illgrid"} aria-label={tr("Team mascots and jerseys")} style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "32px 48px", padding: "32px", borderRadius: "24px", background: "#011b29" }}>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-01.webp"} alt={tr("Starcks team badge: mandrill")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-02.webp"} alt={tr("Starcks team badge: gorilla")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-03.webp"} alt={tr("Starcks team badge: eagle")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-04.webp"} alt={tr("Starcks team badge: crocodile")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-05.webp"} alt={tr("Starcks team badge: fox")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-06.webp"} alt={tr("Starcks team badge: cobra")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-07.webp"} alt={tr("Starcks team badge: wolf")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-08.webp"} alt={tr("Starcks team badge: bull")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-09.webp"} alt={tr("Starcks jersey: teal")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-10.webp"} alt={tr("Starcks jersey: black and purple")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-11.webp"} alt={tr("Starcks team badge: shark")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-12.webp"} alt={tr("Starcks team badge: lioness")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-13.webp"} alt={tr("Starcks jersey: coral")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-14.webp"} alt={tr("Starcks jersey: pink")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-15.webp"} alt={tr("Starcks jersey: orange")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-16.webp"} alt={tr("Starcks jersey: blue")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-17.webp"} alt={tr("Starcks jersey: orange and white")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-18.webp"} alt={tr("Starcks jersey: purple")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-19.webp"} alt={tr("Starcks jersey: blue and white")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
                <div className={"lift"} style={{ display: "flex", alignItems: "center", justifyContent: "center", aspectRatio: "1" }}>
                  <img src={"/images/starcks/starcks-asset-20.webp"} alt={tr("Starcks jersey: white with an orange stripe")} style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} />
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Web app")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("app.starcks.io: the same system on desktop.")}
              </p>
            </div>
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "32px", maxWidth: "1064px", margin: "0 auto", width: "100%" }}>
              <div className={"scrollbox"} tabIndex={0} aria-label={tr("Web app, empty states, scrollable")} style={{ borderRadius: "24px", height: "1180px", overflowY: "auto" }}>
                <img src={"/images/starcks/starcks-game-empty.webp"} alt={tr("Web app with empty states")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"scrollbox"} tabIndex={0} aria-label={tr("Web app, filled game, scrollable")} style={{ borderRadius: "24px", height: "1180px", overflowY: "auto" }}>
                <img src={"/images/starcks/starcks-game-filled.webp"} alt={tr("Web app with a filled game")} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Brand book")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("The first structured brand book: logo, color, type and tone.")}
              </p>
            </div>
            <div className={"two"} style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "24px", gridAutoFlow: "dense" }}>
              <div className={"zoom"} style={{ gridRow: "span 2", borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-01.webp"} alt={tr("Brand book spread 1")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-02.webp"} alt={tr("Brand book spread 2")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-03.webp"} alt={tr("Brand book spread 3")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-04.webp"} alt={tr("Brand book spread 4")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-05.webp"} alt={tr("Brand book spread 5")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-06.webp"} alt={tr("Brand book spread 6")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-07.webp"} alt={tr("Brand book spread 7")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-08.webp"} alt={tr("Brand book spread 8")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-09.webp"} alt={tr("Brand book spread 9")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-10.webp"} alt={tr("Brand book spread 10")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-11.webp"} alt={tr("Brand book spread 11")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-12.webp"} alt={tr("Brand book spread 12")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ gridRow: "span 2", borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-13.webp"} alt={tr("Brand book spread 13")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "#1b2b33" }}>
                <img src={"/images/starcks/starcks-brandbook-14.webp"} alt={tr("Brand book spread 14")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              {" "}
              <h3 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", textTransform: "uppercase" }}>
                {tr("Social system")}
              </h3>
              {" "}
              <p style={{ margin: "0", maxWidth: "480px", fontSize: "16px", lineHeight: "1.5", color: "#cdcecd" }}>
                {tr("Templates for packs, player cards, winners and AMAs.")}
              </p>
            </div>
            <div className={"six"} style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "12px", alignItems: "start" }}>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-1.webp"} alt={tr("Social system 1")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-2.webp"} alt={tr("Social system 2")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-3.webp"} alt={tr("Social system 3")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-4.webp"} alt={tr("Social system 4")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-5.webp"} alt={tr("Social system 5")} style={{ width: "100%", display: "block" }} />
              </div>
              <div className={"zoom"} style={{ borderRadius: "14px", overflow: "hidden", background: "transparent" }}>
                <img src={"/images/starcks/so-6.webp"} alt={tr("Social system 6")} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box" }}>
          <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#45C4B0", color: "#012030" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                {tr("11,000+")}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                {tr("users on the platform")}
              </p>
            </div>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#0B2D3E", color: "#f5f5ff" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                {tr("200%")}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                {tr("month-on-month registration growth")}
              </p>
            </div>
            <div style={{ padding: "32px", borderRadius: "24px", background: "#0B2D3E", color: "#f5f5ff" }}>
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "56px", lineHeight: "1" }}>
                {tr("500%")}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: "16px" }}>
                {tr("increase in deposits after launch")}
              </p>
            </div>
          </div>
        </section>
        {" "}
        <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px 96px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
          {" "}
          <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "#45C4B0" }}>
            {tr("04 · Palette")}
          </p>
          {" "}
          <div className={"swrow"} style={{ display: "flex", gap: "12px" }}>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#012030", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Deep navy")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#012030")}
                </b>
                <span>
                  {tr("RGB 1, 32, 48")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Backgrounds")}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#45C4B0", color: "#012030", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Mint")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#45C4B0")}
                </b>
                <span>
                  {tr("RGB 69, 196, 176")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Primary actions")}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#203B49", color: "#ffffff", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("Card")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#203B49")}
                </b>
                <span>
                  {tr("RGB 32, 59, 73")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Cards, inputs")}
                </span>
              </span>
            </div>
            <div className={"sw"} style={{ flex: "1 1 0%", minWidth: "0", minHeight: "280px", borderRadius: "24px", background: "#FFFFFF", color: "#012030", border: "1px solid rgba(255,255,255,0.12)", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "20px" }}>
                {tr("White")}
              </span>
              {" "}
              <span style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px" }}>
                <b style={{ fontSize: "18px" }}>
                  {tr("#FFFFFF")}
                </b>
                <span>
                  {tr("RGB 255, 255, 255")}
                </span>
                <span style={{ opacity: "0.85" }}>
                  {tr("Text, icons")}
                </span>
              </span>
            </div>
          </div>
          {" "}
        </section>
        {" "}
        <section style={{ background: "#E9F7F4", color: "#012030", padding: "96px 0" }}>
          {" "}
          <div className={"wrapx"} style={{ maxWidth: "1344px", margin: "0 auto", padding: "0 48px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "28px" }}>
            {" "}
            <p style={{ margin: "0", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700" }}>
              {tr("05 · What I learned")}
            </p>
            {" "}
            <div className={"three"} style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#012030", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#012030" }}>
                  {tr("01")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("Test early with real fans")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("With no precedent, interviews, focus groups and A/B tests with the community replaced guesswork.")}
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#012030", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#012030" }}>
                  {tr("02")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("A game gives a reason to return")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("A token alone invites speculation. A game layer gives fans a reason to come back every week.")}
                </span>
              </div>
              <div style={{ padding: "28px", borderRadius: "24px", background: "#ffffff", color: "#012030", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "32px", lineHeight: "1", color: "#012030" }}>
                  {tr("03")}
                </span>
                <b style={{ fontSize: "19px" }}>
                  {tr("A system saves a solo designer")}
                </b>
                <span style={{ fontSize: "15px", lineHeight: "1.55" }}>
                  {tr("Reusable components and templates were the only way to cover brand, product and marketing alone.")}
                </span>
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <Link href="/work/mellow" style={{ display: "block", textDecoration: "none", color: "#1a0010" }}>
          {" "}
          <section className={"wrapx"} style={{ maxWidth: "1344px", margin: "64px auto", padding: "0 48px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ borderRadius: "32px", height: "300px", background: "#FD439F", padding: "48px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              {" "}
              <span style={{ fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "600" }}>
                {tr("Next project")}
              </span>
              {" "}
              <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "88px", lineHeight: "0.9", textTransform: "uppercase" }}>
                {tr("Mellow →")}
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
