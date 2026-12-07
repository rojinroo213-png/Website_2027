'use client';

import { Fragment, type CSSProperties } from 'react';
import Link from 'next/link';
import { DCLogic, on, route, useLogic } from '@/lib/dc';

/* Page logic, ported from the design mockup. */
class Logic extends DCLogic {
  renderVals(): any {
    return {
      work: [
        { tag: 'Web3 app', title: 'Starcks', sub: 'Football fandom, digital economy', img: '/images/shared/cover-starcks.webp', pos: 'center', href: 'Starcks.dc.html' },
        { tag: 'Brand', title: 'Mellow PMU', sub: 'A brand with a Bratz attitude', img: '/images/shared/cover-mellow.webp', pos: 'center', href: 'Mellow.dc.html' },
        { tag: 'E-commerce', title: 'Giorgelle', sub: 'Six stores, one identity', img: '/images/shared/cover-giorgelle.webp', pos: 'center', href: 'Giorgelle.dc.html' }
      ],
      small: [
        { title: 'Beyond Design', sub: 'Reading, running, thinking', href: 'Beyond.dc.html', bg: '#9798fe', i1: true, i2: false, i3: false },
        { title: 'Resume', sub: 'CV and experience', href: '#', bg: '#34bec5', i1: false, i2: true, i3: false },
        { title: 'Contact', sub: "Let's talk", href: 'Contact.dc.html', bg: '#23e4a1', i1: false, i2: false, i3: true }
      ],
      menuOpen: !!this.state.menuOpen,
      openMenu: () => this.setState({ menuOpen: true }),
      closeMenu: () => this.setState({ menuOpen: false }),
      menu: [
        { num: '01', label: 'About', note: 'Eight years, four countries', href: 'About.dc.html' },
        { num: '02', label: 'Portfolio', note: '9 projects', href: 'Portfolio.dc.html' },
        { num: '03', label: 'Beyond Design', note: 'Journal', href: 'Beyond.dc.html' },
        { num: '04', label: 'Resume', note: 'PDF', href: '#' },
        { num: '05', label: 'Contact', note: "Let's talk", href: 'Contact.dc.html' }
      ]
    };
  }
}

const css = "body{margin:0;background:#0d0d0d}\na{color:#f5f5ff}a:hover{color:#23e4a1}\n.tile{position:relative;overflow:hidden;border-radius:14px;background:rgba(20,20,20,0.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.08);text-decoration:none;color:#f5f5ff;display:block;transition:flex-grow .7s cubic-bezier(.22,1,.36,1),border-color .3s ease}\n.tile:hover{border-color:rgba(35,228,161,0.6)}\n.tile.social{transition:background-color .3s ease,border-color .3s ease}\n.tile.li:hover{background:#0072B1;border-color:#0072B1}\n.tile.be:hover{background:#053EFF;border-color:#053EFF}\n.tile .soft{position:absolute;inset:0;filter:blur(var(--b,8px));opacity:.55;transform:scale(1.08);transition:filter .6s ease,opacity .6s ease,transform .9s cubic-bezier(.22,1,.36,1)}\n.tile:hover .soft,.tile:focus-visible .soft{filter:blur(0);opacity:1;transform:scale(1)}\n.tile .go{transition:transform .4s ease}\n.tile:hover .go{transform:translate(4px,-4px)}\n.xrow{display:flex;gap:10px}\n.xrow>.tile{flex:1 1 0%;min-width:0}\n.xrow>.tile:hover,.xrow>.tile:focus-visible{flex-grow:2}\n\n@media (min-width:901px){\n.xs>.tile{flex:1 1 0%;transition:flex .6s cubic-bezier(.22,1,.36,1),padding .4s ease,filter .3s ease}\n.xs>.tile:hover,.xs>.tile:focus-visible{flex:6 1 0%}\n.xs:has(>.tile:hover,>.tile:focus-visible)>.tile:not(:hover):not(:focus-visible){flex:0 0 64px;padding-left:0 !important;padding-right:0 !important;filter:saturate(.85)}\n.xs:has(>.tile:hover,>.tile:focus-visible)>.tile:not(:hover):not(:focus-visible) .ico{align-self:center !important}\n.xs .txt{transition:opacity .25s ease .1s}\n.xs:has(>.tile:hover,>.tile:focus-visible)>.tile:not(:hover):not(:focus-visible) .txt{opacity:0;visibility:hidden;transition:opacity .1s ease}\n.xs .ttl{transition:font-size .45s cubic-bezier(.22,1,.36,1)}\n.xs>.tile:hover .ttl,.xs>.tile:focus-visible .ttl{font-size:34px !important}\n.xs>.tile:hover .sub,.xs>.tile:focus-visible .sub{font-size:14px !important}\n}\n.xs>.tile:hover{border-color:transparent}\n.ico{width:34px;height:34px;border-radius:8px;background:#23e4a1;color:#0d0d0d;display:flex;align-items:center;justify-content:center;flex-shrink:0}\n.mlink{transition:color .25s ease,padding-left .35s ease}\n.mlink:hover{color:#23e4a1;padding-left:24px}\n@media (max-width:900px){\n.dash{grid-template-columns:repeat(1,minmax(0,1fr)) !important}\n.xrow{flex-direction:column;height:auto !important}\n.xrow>.tile{min-height:180px;flex:none !important}\n.dash{padding:20px 20px 16px !important}\n.about{height:auto !important;padding:112px 24px 28px}\n.about-copy{position:relative !important;left:auto !important;bottom:auto !important}\n.foot{flex-wrap:wrap;padding:6px 20px 28px !important}\n.tile .soft{filter:none !important;opacity:1 !important}\n}";

export default function MainPage() {
  const v = useLogic(Logic);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden", background: "#0d0d0d", color: "#f5f5ff", fontFamily: "Inter, Arial, sans-serif", display: "flex", flexDirection: "column" }}>
        {" "}
        <img src={"/images/home/cover-starcks.webp"} alt={""} aria-hidden={"true"} style={{ position: "absolute", inset: "-40px", width: "calc(100% + 80px)", height: "calc(100% + 80px)", objectFit: "cover", filter: "blur(28px) brightness(0.45)", pointerEvents: "none" }} />
        {" "}
        <div className={"dash"} style={{ position: "relative", flexGrow: "1", maxWidth: "1360px", width: "100%", boxSizing: "border-box", margin: "0 auto", padding: "40px 40px 16px", display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: "10px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
            {" "}
            <Link className={"tile about"} href="/about" style={{ height: "430px" }}>
              {" "}
              <div className={"soft"} style={{ "--b": "6px" } as CSSProperties}>
                <img src={"/images/home/portrait.webp"} alt={""} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%" }} />
              </div>
              {" "}
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.2) 70%)" }} />
              {" "}
              <div style={{ position: "absolute", left: "0", top: "0", width: "84px", height: "84px", background: "#0d0d0d", borderRadius: "0 0 14px 0", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "28px", letterSpacing: "-1px" }}>
                RR
              </div>
              {" "}
              <span className={"ico"} style={{ position: "absolute", right: "18px", top: "18px" }}>
                <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <circle cx={"12"} cy={"8"} r={"4"} />
                  <path d={"M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"} />
                </svg>
              </span>
              {" "}
              <div className={"about-copy"} style={{ position: "absolute", left: "32px", bottom: "28px", maxWidth: "520px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {" "}
                <span style={{ fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: "#23e4a1" }}>
                  About
                </span>
                {" "}
                <h1 style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "40px", lineHeight: "1" }}>
                  I question the problem before I design the screen.
                </h1>
                {" "}
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#d9d9d9" }}>
                  Product designer in Rome. 8+ years across fintech, Web3, healthcare and brand. Eight years, four countries, one through line.
                </p>
                {" "}
                <svg className={"go"} aria-hidden={"true"} width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
                {" "}
              </div>
              {" "}
            </Link>
            {" "}
            <div className={"xrow"} style={{ height: "290px" }}>
              {" "}
              {(v.work ?? []).map((w: any, i0: number) => (
                <Fragment key={i0}>
                  {" "}
                  <Link className={"tile"} href={route(w.href)}>
                    {" "}
                    <div className={"soft"}>
                      <img src={w.img} alt={""} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: w.pos }} />
                    </div>
                    {" "}
                    <div style={{ position: "absolute", inset: "0", background: "linear-gradient(to top, rgba(13,13,13,0.85), rgba(13,13,13,0) 60%)" }} />
                    {" "}
                    <span style={{ position: "absolute", left: "16px", top: "16px", padding: "5px 10px", borderRadius: "999px", background: "rgba(13,13,13,0.8)", fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                      {w.tag}
                    </span>
                    {" "}
                    <div style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "10px" }}>
                      {" "}
                      <div style={{ minWidth: "0" }}>
                        <p style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px", lineHeight: "1.05" }}>
                          {w.title}
                        </p>
                        <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#d0d0d0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {w.sub}
                        </p>
                      </div>
                      {" "}
                      <svg className={"go"} aria-hidden={"true"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                        <path d={"M7 17L17 7M8 7h9v9"} />
                      </svg>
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
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "72px 72px minmax(0, 1fr)", gap: "10px", height: "72px" }}>
              {" "}
              <a className={"tile social li"} href={"https://www.linkedin.com/in/rojin-rokhosh/"} aria-label={"LinkedIn"} style={{ display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px" }}>
                in
              </a>
              {" "}
              <a className={"tile social be"} href={"https://www.behance.net/rojminographics"} aria-label={"Behance"} style={{ display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px" }}>
                Bē
              </a>
              {" "}
              <div className={"tile"} style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {" "}
                <div>
                  <p style={{ margin: "0", fontSize: "11px", color: "#b3b3b3" }}>
                    Rome, Italy
                  </p>
                  <p style={{ margin: "2px 0 0", fontSize: "16px", fontWeight: "600" }}>
                    Open to work
                  </p>
                </div>
                {" "}
                <span style={{ width: "10px", height: "10px", borderRadius: "999px", background: "#23e4a1", boxShadow: "0 0 0 6px rgba(35,228,161,0.2)" }} />
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <Link className={"tile"} href="/work/miya" style={{ flexGrow: "1", minHeight: "340px" }}>
              {" "}
              <div className={"soft"}>
                <img src={"/images/shared/miya-reception.webp"} alt={""} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              {" "}
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(to bottom, rgba(13,13,13,0.75), rgba(13,13,13,0.1) 50%, rgba(13,13,13,0.8))" }} />
              {" "}
              <div style={{ position: "absolute", left: "18px", right: "18px", top: "18px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                {" "}
                <div>
                  <p style={{ margin: "0", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: "#23e4a1" }}>
                    Project of the month
                  </p>
                  <p style={{ margin: "8px 0 0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "26px", lineHeight: "1.05" }}>
                    Miya Medicina Estetica
                  </p>
                  <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#d0d0d0" }}>
                    Brand identity + website
                  </p>
                </div>
                {" "}
                <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"currentColor"}>
                  <path d={"M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"} />
                </svg>
                {" "}
              </div>
              {" "}
              <div style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                {" "}
                <span>
                  9 projects in the portfolio
                </span>
                {" "}
                <svg className={"go"} aria-hidden={"true"} width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                  <path d={"M7 17L17 7M8 7h9v9"} />
                </svg>
                {" "}
              </div>
              {" "}
            </Link>
            {" "}
            <div className={"xrow xs"} style={{ height: "190px" }}>
              {" "}
              {(v.small ?? []).map((s: any, i0: number) => (
                <Fragment key={i0}>
                  {" "}
                  <Link className={"tile"} href={route(s.href)} style={{ padding: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between", background: s.bg, color: "#0d0d0d", borderColor: "transparent" }}>
                    {" "}
                    <span className={"ico"} style={{ alignSelf: "flex-end", background: "#0d0d0d", color: s.bg }}>
                      {" "}
                      {on(s.i1) && (
                        <>
                        <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"} />
                        </svg>
                        </>
                      )}
                      {" "}
                      {on(s.i2) && (
                        <>
                        <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"} />
                          <path d={"M14 2v6h6M8 13h8M8 17h5"} />
                        </svg>
                        </>
                      )}
                      {" "}
                      {on(s.i3) && (
                        <>
                        <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                          <path d={"M22 2L11 13M22 2l-7 20-4-9-9-4z"} />
                        </svg>
                        </>
                      )}
                      {" "}
                    </span>
                    {" "}
                    <div className={"txt"}>
                      <p className={"ttl"} style={{ margin: "0", fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "17px", lineHeight: "1.1" }}>
                        {s.title}
                      </p>
                      <p className={"sub"} style={{ margin: "6px 0 0", fontSize: "12px", color: "rgba(13,13,13,0.72)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {s.sub}
                      </p>
                      {" "}
                      <svg className={"go"} aria-hidden={"true"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} style={{ marginTop: "8px" }}>
                        <path d={"M7 17L17 7M8 7h9v9"} />
                      </svg>
                    </div>
                    {" "}
                  </Link>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"foot"} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1360px", width: "100%", boxSizing: "border-box", margin: "0 auto", padding: "6px 40px 28px", gap: "16px" }}>
          {" "}
          <button type={"button"} onClick={v.openMenu} style={{ height: "52px", minWidth: "220px", padding: "0 22px", borderRadius: "12px", border: "none", background: "#23e4a1", color: "#0d0d0d", font: "600 15px Inter, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            {"Explore "}
            <svg aria-hidden={"true"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"}>
              <path d={"M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
          {" "}
          <span style={{ fontSize: "13px", color: "#b3b3b3", marginLeft: "24px", marginRight: "auto" }}>
            © 2026 Rojin Rokhosh
          </span>
          {" "}
          <a href={"#"} style={{ fontSize: "13px", textDecoration: "underline" }}>
            Download CV
          </a>
          {" "}
        </div>
        {" "}
        {on(v.menuOpen) && (
          <>
          {" "}
          <div style={{ position: "absolute", inset: "0", background: "rgba(13,13,13,0.96)", zIndex: "20", display: "flex", flexDirection: "column", padding: "32px 48px", gap: "28px" }}>
            {" "}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {" "}
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "22px" }}>
                Rojin Rokhosh
              </span>
              {" "}
              <button type={"button"} onClick={v.closeMenu} style={{ height: "44px", padding: "0 22px", borderRadius: "999px", border: "1px solid rgba(245,245,255,0.3)", background: "transparent", color: "#f5f5ff", font: "600 14px Inter, sans-serif", cursor: "pointer" }}>
                Close
              </button>
              {" "}
            </div>
            {" "}
            <nav aria-label={"Main"} style={{ display: "flex", flexDirection: "column", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              {" "}
              {(v.menu ?? []).map((m: any, i0: number) => (
                <Fragment key={i0}>
                  {" "}
                  <Link className={"mlink"} href={route(m.href)} style={{ display: "flex", alignItems: "baseline", gap: "28px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.1)", textDecoration: "none", color: "#f5f5ff" }}>
                    {" "}
                    <span style={{ fontSize: "14px", color: "#8a8a8a", width: "32px" }}>
                      {m.num}
                    </span>
                    {" "}
                    <span style={{ fontFamily: "Syne, sans-serif", fontWeight: "800", fontSize: "48px", lineHeight: "1", textTransform: "uppercase" }}>
                      {m.label}
                    </span>
                    {" "}
                    <span style={{ marginLeft: "auto", fontSize: "15px", color: "#b3b3b3" }}>
                      {m.note}
                    </span>
                    {" "}
                  </Link>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
          </>
        )}
        {" "}
      </div>
      {" "}
    </>
  );
}
