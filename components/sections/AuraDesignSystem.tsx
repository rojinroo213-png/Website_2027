'use client';

/* Aura website design system, ported from the earlier rojinrokhosh.com code and rebuilt where it used screenshots. Real HTML. */
import { useLegacy } from '@/lib/legacy';

const SAGE = '#6c9a8b';

export default function AuraDesignSystem() {
  const t = useLegacy();
  return (
    <div className="legacy scrollbox w-full" tabIndex={0} aria-label="Aura design system, scrollable" style={{ maxHeight: 900, overflowY: 'auto', borderRadius: 24 }}>
            {/* ── Design System Card ── */}
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Title bar: node 2001-3693 */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-8 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <p className="font-[family-name:var(--font-inter)] font-medium text-[#e0e0e0]" style={{ fontSize: 20 }}>
                  {t.aura.phase4.dsTitle}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {t.aura.phase4.tabs.map((tab) => (
                    <div
                      key={tab}
                      className="rounded-md font-[family-name:var(--font-inter)] font-medium text-[#818181]"
                      style={{ background: "rgba(255,255,255,0.04)", border: "0.8px solid rgba(255,255,255,0.06)", padding: "8px 16px", fontSize: 16 }}
                    >
                      {tab}
                    </div>
                  ))}
                </div>
              </div>

              {/* Atoms label: node 2001-3712 */}
              <div
                className="flex items-center gap-3 px-8 py-4"
                style={{ background: "rgba(108,154,139,0.04)", borderTop: "1px solid rgba(108,154,139,0.10)", borderBottom: "1px solid rgba(108,154,139,0.10)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: SAGE }} />
                <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: 16 }}>
                  {t.aura.phase4.atomsLabel}
                </p>
              </div>

              {/* Atomic sections: node 2001-3716 */}
              <div className="flex flex-col gap-12 p-8">

                {/* A-01 Colour */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 01</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.atomTitles[0]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 16 }}>8 tokens</span>
                  </div>
                  {/* Swatch bar */}
                  <div className="grid grid-cols-3 rounded-xl overflow-hidden" style={{ height: 64 }}>
                    <div style={{ background: "#073B3A" }} />
                    <div style={{ background: "#6C9A8B" }} />
                    <div style={{ background: "#F8F7FF" }} />
                  </div>
                  {/* Table */}
                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-sm font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Name", "Hex", "Token", "Role"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-6" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: "Primary",    hex: "#073B3A", token: "--color-primary",   role: "Trust · Authority · Professionalism",   swatch: "#073B3A" },
                          { name: "Secondary",  hex: "#6C9A8B", token: "--color-secondary",  role: "Care · Natural elegance · Balance",       swatch: "#6C9A8B" },
                          { name: "Neutral",    hex: "#F8F7FF", token: "--color-neutral",    role: "Space · Softness · Modern elegance",      swatch: "#F8F7FF" },
                          { name: "Text Dark",  hex: "#1A1A1A", token: "--color-text-dark",  role: "Body text",                              swatch: "#1A1A1A" },
                          { name: "Text Muted", hex: "#6B7280", token: "--color-text-muted", role: "Secondary text · Captions",              swatch: "#6B7280" },
                          { name: "Surface",    hex: "#FFFFFF", token: "--color-surface",    role: "Card backgrounds · Form fields",         swatch: "#FFFFFF" },
                          { name: "Border",     hex: "#E5E7EB", token: "--color-border",     role: "Dividers · Input borders",               swatch: "#E5E7EB" },
                          { name: "Banner",     hex: "#073B3A", token: "--color-banner",     role: "CTA banner background",                  swatch: "#073B3A" },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-6">
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded shrink-0 border border-white/10" style={{ background: row.swatch }} />
                                <span className="text-[#e0e0e0] font-medium">{row.name}</span>
                              </div>
                            </td>
                            <td className="py-3 pr-6 font-mono text-[#e0e0e0]" style={{ fontSize: 13 }}>{row.hex}</td>
                            <td className="py-3 pr-6 font-mono text-[#818181]" style={{ fontSize: 13 }}>{row.token}</td>
                            <td className="py-3 text-[#818181]" style={{ fontSize: 13 }}>{row.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* A-02 Typography */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 02</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.atomTitles[1]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 16 }}>2 typefaces · 7 size steps</span>
                  </div>
                  {/* Typeface preview cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: "Display · --font-display", preview: "Beauty is balance.", role: "Hero · Headlines · Editorial", font: "var(--font-syne)", weight: 700 },
                      { label: "Body · --font-body",       preview: "Advanced aesthetic care.", role: "Body · UI · Navigation",    font: "var(--font-inter)", weight: 400 },
                    ].map((tf) => (
                      <div key={tf.label} className="rounded-xl p-5 flex flex-col gap-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                        <p className="font-[family-name:var(--font-inter)] text-[#818181]" style={{ fontSize: 13 }}>{tf.label}</p>
                        <p style={{ fontFamily: `family-name:${tf.font}`, fontWeight: tf.weight, color: "#f5f5ff", fontSize: "clamp(18px, 2vw, 28px)", lineHeight: 1.2 }}>
                          {tf.preview}
                        </p>
                        <p className="text-[#818181]" style={{ fontSize: 13, fontFamily: "var(--font-inter)" }}>{tf.role}</p>
                      </div>
                    ))}
                  </div>
                  {/* Type scale table */}
                  <div className="w-full overflow-x-auto">
                    <table className="w-full font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Style", "Size · Weight", "Token", "Sample"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-6" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { style: "Hero",    spec: "clamp(40px, 6vw, 72px) · 700", token: "--font-size-hero",  sample: "Aura Medical Clinic" },
                          { style: "H1",      spec: "48px · 700",                   token: "--font-size-h1",    sample: "Benvenuti" },
                          { style: "H2",      spec: "32px · 700",                   token: "--font-size-h2",    sample: "I nostri trattamenti" },
                          { style: "H3 / UI", spec: "20px · 500",                   token: "--font-size-h3",    sample: "Biorivitalizzazione" },
                          { style: "Body",    spec: "16px · 400",                   token: "--font-size-body",  sample: "Trattamenti non invasivi per il tuo benessere" },
                          { style: "Small",   spec: "13px · 400",                   token: "--font-size-small", sample: "Prenota una consulenza gratuita oggi stesso." },
                          { style: "Label",   spec: "11px · 700",                   token: "--font-size-label", sample: "TRATTAMENTI · VISO · MEDICINA ESTETICA" },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-6 text-[#e0e0e0] font-medium" style={{ fontSize: 13 }}>{row.style}</td>
                            <td className="py-3 pr-6 font-mono text-[#818181]" style={{ fontSize: 12 }}>{row.spec}</td>
                            <td className="py-3 pr-6 font-mono text-[#818181]" style={{ fontSize: 12 }}>{row.token}</td>
                            <td className="py-3 text-[#e0e0e0]" style={{ fontSize: 13 }}>{row.sample}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* A-03 Spacing */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 03</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.atomTitles[2]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 16 }}>7 steps</span>
                  </div>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Token", "Value", "Visual"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-6" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { token: "--space-xs",  value: "8px",   px: 8 },
                          { token: "--space-sm",  value: "16px",  px: 16 },
                          { token: "--space-md",  value: "24px",  px: 24 },
                          { token: "--space-lg",  value: "40px",  px: 40 },
                          { token: "--space-xl",  value: "64px",  px: 64 },
                          { token: "--space-2xl", value: "96px",  px: 96 },
                          { token: "--space-3xl", value: "128px", px: 128 },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-6 font-mono text-[#818181]" style={{ fontSize: 13 }}>{row.token}</td>
                            <td className="py-3 pr-6 text-[#e0e0e0] font-medium" style={{ fontSize: 13 }}>{row.value}</td>
                            <td className="py-3">
                              <div className="h-2 rounded-full" style={{ width: Math.min(row.px * 1.2, 200), background: SAGE, opacity: 0.5 }} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* A-04 Border Radius + A-05 Shadow (side-by-side) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                  {/* A-04 Border Radius */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <div className="flex items-center gap-4">
                        <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 04</span>
                        <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(18px, 2vw, 28px)" }}>{t.aura.phase4.atomTitles[3]}</span>
                      </div>
                    </div>
                    <table className="w-full font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Token", "Value", "Usage"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-4" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { token: "--radius-sm",   value: "6px",    usage: "Tags · Chips" },
                          { token: "--radius-md",   value: "12px",   usage: "Service cards" },
                          { token: "--radius-lg",   value: "20px",   usage: "CTA buttons · Pills" },
                          { token: "--radius-xl",   value: "24px",   usage: "Large content cards" },
                          { token: "--radius-full", value: "9999px", usage: "Circular elements" },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-4 font-mono text-[#818181]" style={{ fontSize: 12 }}>{row.token}</td>
                            <td className="py-3 pr-4 text-[#e0e0e0] font-medium" style={{ fontSize: 13 }}>{row.value}</td>
                            <td className="py-3 text-[#818181]" style={{ fontSize: 13 }}>{row.usage}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* A-05 Shadow */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      <div className="flex items-center gap-4">
                        <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 05</span>
                        <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(18px, 2vw, 28px)" }}>{t.aura.phase4.atomTitles[4]}</span>
                      </div>
                    </div>
                    <table className="w-full font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Token", "Level", "Value"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-4" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { token: "--shadow-card",  level: "Card",  value: "0 2px 16px rgba(7,59,58,0.08)" },
                          { token: "--shadow-hover",  level: "Hover", value: "0 8px 32px rgba(7,59,58,0.14)" },
                          { token: "--shadow-modal",  level: "Modal", value: "0 16px 48px rgba(7,59,58,0.18)" },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-4 font-mono text-[#818181]" style={{ fontSize: 12 }}>{row.token}</td>
                            <td className="py-3 pr-4 text-[#e0e0e0] font-medium" style={{ fontSize: 13 }}>{row.level}</td>
                            <td className="py-3 font-mono text-[#818181]" style={{ fontSize: 11 }}>{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* A-06 Motion */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 06</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.atomTitles[5]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 16 }}>3 durations · 3 easings</span>
                  </div>
                  <div className="w-full overflow-x-auto">
                    <table className="w-full font-[family-name:var(--font-inter)]" style={{ borderCollapse: "collapse" }}>
                      <thead>
                        <tr className="text-left border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                          {["Token", "Value", "Label"].map((h) => (
                            <th key={h} className="font-semibold text-[#818181] pb-2 pr-6" style={{ fontSize: 13 }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { token: "--duration-fast",  value: "150ms",                        label: "Fast" },
                          { token: "--duration-base",  value: "250ms",                        label: "Base" },
                          { token: "--duration-slow",  value: "400ms",                        label: "Slow" },
                          { token: "--ease-default",   value: "cubic-bezier(0.4, 0, 0.2, 1)", label: "Default" },
                          { token: "--ease-in",        value: "cubic-bezier(0.4, 0, 1, 1)",   label: "Ease In" },
                          { token: "--ease-out",       value: "cubic-bezier(0, 0, 0.2, 1)",   label: "Ease Out" },
                        ].map((row) => (
                          <tr key={row.token} className="border-b" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                            <td className="py-3 pr-6 font-mono text-[#818181]" style={{ fontSize: 13 }}>{row.token}</td>
                            <td className="py-3 pr-6 font-mono text-[#e0e0e0]" style={{ fontSize: 13 }}>{row.value}</td>
                            <td className="py-3 text-[#818181]" style={{ fontSize: 13 }}>{row.label}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* A-07 Iconography */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>A: 07</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.atomTitles[6]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 16 }}>Graphic language marks</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}>
                    {[
                      ["peeling", "Peeling"], ["botox", "Botox"], ["biostimolazioni", "Biostimolazioni"], ["rinofiller", "Rinofiller"],
                      ["intralipoterapia", "Intralipoterapia"], ["radiofrequenza", "Radiofrequenza"], ["filler", "Filler"], ["criolipolisi", "Criolipolisi"],
                    ].flatMap(([k, label]) => [{ k, label, on: false }]).concat(
                      ["peeling", "botox", "biostimolazioni", "rinofiller", "intralipoterapia", "radiofrequenza", "filler", "criolipolisi"].map((k) => ({ k, label: "On primary", on: true }))
                    ).map((ic, i) => (
                      <div key={i} className="flex flex-col items-center justify-center gap-3 py-7" style={{ background: ic.on ? "#073B3A" : "#111111" }}>
                        <img src={`/images/aura/brand/icon-${ic.k}-${ic.on ? "light" : "sage"}.png`} alt="" aria-hidden="true" style={{ width: 64, height: 64, objectFit: "contain" }} draggable={false} />
                        <span className="font-[family-name:var(--font-inter)] font-medium uppercase" style={{ color: ic.on ? "#bce1d1" : "#818181", fontSize: 11, letterSpacing: "1.5px" }}>{ic.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Molecules label */}
              <div
                className="flex items-center gap-3 px-8 py-4"
                style={{ background: "rgba(108,154,139,0.04)", borderTop: "1px solid rgba(108,154,139,0.10)", borderBottom: "1px solid rgba(108,154,139,0.10)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: SAGE }} />
                <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: 16 }}>
                  {t.aura.phase4.moleculesLabel}
                </p>
              </div>

              {/* Molecule sections */}
              <div className="flex flex-col gap-12 p-8">

                {/* M-01 Buttons */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>M: 01</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.moleculeTitles[0]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--btn-radius: 9999px · --btn-padding: 12px 28px</span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-3 rounded-xl overflow-hidden"
                    style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}
                  >
                    {[
                      {
                        name: "Primary", token: "--btn-primary-bg",
                        el: <div className="rounded-full px-6 py-3 font-bold text-[#f8f7ff]" style={{ background: SAGE, fontSize: 14 }}>Prenota ora</div>,
                      },
                      {
                        name: "Primary Hover", token: "background → #073B3A",
                        el: <div className="rounded-full px-6 py-3 font-bold text-[#f8f7ff]" style={{ background: "#073B3A", fontSize: 14 }}>Prenota ora</div>,
                      },
                      {
                        name: "Secondary", token: "--btn-secondary-border",
                        el: <div className="rounded-full px-6 py-3 font-bold border" style={{ borderColor: SAGE, color: SAGE, fontSize: 14 }}>Scopri di più</div>,
                      },
                      {
                        name: "Secondary Hover", token: "bg → rgba(7,59,58,0.06)",
                        el: <div className="rounded-full px-6 py-3 font-bold border" style={{ background: "rgba(7,59,58,0.06)", borderColor: "#073B3A", color: "#073B3A", fontSize: 14 }}>Scopri di più</div>,
                      },
                      {
                        name: "Disabled", token: "opacity: 0.4",
                        el: <div className="rounded-full px-6 py-3 font-bold text-[#f8f7ff]" style={{ background: SAGE, fontSize: 14, opacity: 0.4 }}>Prenota ora</div>,
                      },
                      {
                        name: "Icon CTA", token: "--radius-lg + icon",
                        el: <div className="rounded-full px-5 py-2.5 font-bold text-[#f8f7ff] flex items-center gap-2" style={{ background: "#073B3A", fontSize: 14 }}>
                          <span>Scopri</span><span style={{ color: SAGE }}>→</span>
                        </div>,
                      },
                    ].map((btn) => (
                      <div key={btn.name} className="flex flex-col items-center justify-center gap-4 py-7 px-4" style={{ background: "#0d0d0d" }}>
                        {btn.el}
                        <div className="flex flex-col items-center gap-0.5">
                          <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>{btn.name}</span>
                          <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 11 }}>{btn.token}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* M-02 Tags & Pills */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>M: 02</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.moleculeTitles[1]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--radius-sm: 6px · --radius-full: 9999px</span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-3 rounded-xl overflow-hidden"
                    style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}
                  >
                    {[
                      {
                        name: "Category tag", sub: "pill + sage tint",
                        el: <div className="rounded-full px-4 py-2 font-bold border" style={{ background: "rgba(108,154,139,0.12)", borderColor: SAGE, color: SAGE, fontSize: 11 }}>Trattamento</div>,
                      },
                      {
                        name: "Status badge", sub: "pill + dark tint",
                        el: <div className="rounded-full px-4 py-2 font-bold border" style={{ background: "rgba(7,59,58,0.10)", borderColor: "#073B3A", color: "#073B3A", fontSize: 11 }}>Nuovo</div>,
                      },
                      {
                        name: "Featured", sub: "pill filled",
                        el: <div className="rounded-full px-4 py-2 font-bold" style={{ background: "#073B3A", color: "#f8f7ff", fontSize: 11 }}>In evidenza</div>,
                      },
                      {
                        name: "Label / nav", sub: "plain uppercase",
                        el: <div className="rounded-full px-4 py-2 font-bold" style={{ color: "#6B7280", fontSize: 11 }}>VISO · CORPO</div>,
                      },
                      {
                        name: "Pill link", sub: "light fill",
                        el: <div className="rounded-full px-4 py-2 font-bold border" style={{ background: "#F8F7FF", borderColor: "#E5E7EB", color: "#073B3A", fontSize: 11 }}>Scopri →</div>,
                      },
                      {
                        name: "Phase marker", sub: "dark tint + border",
                        el: <div className="rounded-full px-4 py-2 font-bold border" style={{ background: "rgba(7,59,58,0.10)", borderColor: "#073B3A", color: "#073B3A", fontSize: 11 }}>Phase 03</div>,
                      },
                    ].map((tag) => (
                      <div key={tag.name} className="flex flex-col items-center justify-center gap-3 py-6 px-4" style={{ background: "#0d0d0d" }}>
                        {tag.el}
                        <div className="flex flex-col items-center gap-0.5">
                          <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>{tag.name}</span>
                          <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181]" style={{ fontSize: 11 }}>{tag.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* M-03 Form Inputs */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>M: 03</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.moleculeTitles[2]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--input-radius: 8px · --input-focus: #6C9A8B</span>
                  </div>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden"
                    style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}
                  >
                    {/* Default */}
                    <div className="flex flex-col gap-3 p-6" style={{ background: "#0d0d0d" }}>
                      <div className="rounded-lg px-4 py-3 border" style={{ background: "#F8F7FF", borderColor: "#E5E7EB" }}>
                        <span style={{ color: "#6B7280", fontSize: 13, fontFamily: "var(--font-inter)" }}>Nome completo</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>Default</span>
                        <span className="font-[family-name:var(--font-inter)] text-[#e0e0e0]" style={{ fontSize: 10 }}>Rest</span>
                      </div>
                    </div>
                    {/* Focus */}
                    <div className="flex flex-col gap-3 p-6" style={{ background: "#0d0d0d" }}>
                      <div className="rounded-lg px-4 py-3 border flex items-center gap-2" style={{ background: "#F8F7FF", borderColor: SAGE }}>
                        <span style={{ color: "#1a1a1a", fontSize: 13, fontFamily: "var(--font-inter)", flex: 1 }}>Giulia Rossi</span>
                        <div className="w-px h-4" style={{ background: "#073B3A" }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>Focus</span>
                        <span className="font-[family-name:var(--font-inter)] text-[#e0e0e0]" style={{ fontSize: 10 }}>--input-focus</span>
                      </div>
                    </div>
                    {/* Error */}
                    <div className="flex flex-col gap-3 p-6" style={{ background: "#0d0d0d" }}>
                      <div className="rounded-lg px-4 py-3 border" style={{ background: "#F8F7FF", borderColor: "#ff2545" }}>
                        <span style={{ color: "#ff2545", fontSize: 13, fontFamily: "var(--font-inter)" }}>Campo obbligatorio</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>Error</span>
                        <span className="font-[family-name:var(--font-inter)] text-[#e0e0e0]" style={{ fontSize: 10 }}>Validation</span>
                      </div>
                    </div>
                    {/* Filled */}
                    <div className="flex flex-col gap-3 p-6" style={{ background: "#0d0d0d" }}>
                      <div className="rounded-lg px-4 py-3 border flex items-center gap-2" style={{ background: "#F8F7FF", borderColor: SAGE }}>
                        <span style={{ color: "#1a1a1a", fontSize: 13, fontFamily: "var(--font-inter)", flex: 1 }}>giulia.rossi@email.com</span>
                        <span style={{ color: SAGE, fontSize: 12 }}>✓</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 14 }}>Filled</span>
                        <span className="font-[family-name:var(--font-inter)] text-[#e0e0e0]" style={{ fontSize: 10 }}>Completed</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Organisms label */}
              <div
                className="flex items-center gap-3 px-8 py-4"
                style={{ background: "rgba(7,59,58,0.15)", borderTop: "1px solid rgba(7,59,58,0.30)", borderBottom: "1px solid rgba(7,59,58,0.30)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#073B3A" }} />
                <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: 16 }}>
                  {t.aura.phase4.organismsLabel}
                </p>
              </div>

              {/* Organism sections */}
              <div className="flex flex-col gap-12 p-8">

                {/* O-01 Navigation */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>O: 01</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.organismTitles[0]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--nav-height: 72px · --nav-bg: #073B3A</span>
                  </div>
                  <div className="rounded-xl overflow-hidden" style={{ background: "#FFFFFF" }}>
                    <div className="flex items-center justify-between gap-6 flex-wrap" style={{ padding: "22px 32px" }}>
                      <div className="flex items-center gap-3">
                        <img src="/images/aura/brand/pictogram-sage.svg" alt="Aura pictogram" style={{ height: 44, width: "auto" }} draggable={false} />
                        <img src="/images/aura/brand/logotype-sage.svg" alt="Aura Medical Clinic" style={{ height: 40, width: "auto" }} draggable={false} />
                      </div>
                      <nav aria-label="Aura website navigation (sample)" className="flex items-center gap-8 font-[family-name:var(--font-inter)]" style={{ fontSize: 15, color: "#1A1A1A" }}>
                        <span style={{ fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 6 }}>Home</span>
                        <span>Chi siamo</span>
                        <span>Contattaci</span>
                      </nav>
                      <span className="font-[family-name:var(--font-inter)] font-semibold" style={{ background: SAGE, color: "#FFFFFF", borderRadius: 9999, padding: "12px 28px", fontSize: 14 }}>Consulenza gratuita</span>
                    </div>
                  </div>
                   <div className="flex flex-wrap items-center gap-6 px-6 py-3" style={{ background: "rgba(255,255,255,0.02)" }}>
                      {[
                        { dot: "#f5f5ff", label: "--nav-bg: #FFFFFF" },
                        { dot: SAGE,      label: "--nav-cta-bg: #6C9A8B" },
                        { dot: null,      label: "--nav-height: 112px" },
                      ].map((t) => (
                        <div key={t.label} className="flex items-center gap-2">
                          {t.dot && <div className="w-2 h-2 rounded-full shrink-0" style={{ background: t.dot, border: "1px solid rgba(255,255,255,0.2)" }} />}
                          <span className="font-mono text-[#818181]" style={{ fontSize: 13 }}>{t.label}</span>
                        </div>
                      ))}
                    </div>
                </div>

                {/* O-02 Service Cards */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>O: 02</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.organismTitles[1]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--card-radius: 12px · --card-padding: 24px</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}>
                    {[
                      { name: "Default",  token: "--card-bg",          bg: "#0d0d0d" },
                      { name: "Featured", token: "--card-bg-featured",  bg: "#111111" },
                      { name: "Dark",     token: "--card-bg-dark",      bg: "#0d0d0d" },
                    ].map((card) => (
                      <div key={card.name} className="flex flex-col gap-5 p-7" style={{ background: card.bg }}>
                        {(() => {
                            const dark = card.name !== "Default";
                            const fg = card.name === "Default" ? "#1A1A1A" : "#F8F7FF";
                            return (
                              <div style={{ background: card.name === "Default" ? "#FFFFFF" : card.name === "Featured" ? "linear-gradient(135deg, #6C9A8B 0%, #073B3A 100%)" : "#0F2E2D", border: card.name === "Dark" ? "1px solid rgba(108,154,139,0.35)" : "1px solid rgba(108,154,139,0.6)", borderRadius: 16, padding: 24, minHeight: 230, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20, opacity: card.name === "Dark" ? 0.85 : 1 }}>
                                <img src={`/images/aura/brand/icon-filler-${card.name === "Default" ? "dark" : "light"}.png`} alt="" aria-hidden="true" style={{ width: 56, height: 56, objectFit: "contain" }} draggable={false} />
                                <div className="flex flex-col gap-1 font-[family-name:var(--font-inter)]" style={{ color: fg }}>
                                  <span style={{ fontSize: 12 }}>Medicina estetica</span>
                                  <div className="flex items-center justify-between gap-3">
                                    <span style={{ fontSize: 20, fontWeight: 600 }}>FILLER</span>
                                    {!dark && <span aria-hidden="true" style={{ fontSize: 22 }}>→</span>}
                                  </div>
                                  {dark && <span style={{ fontSize: 12, opacity: 0.85 }}>VOLUMI VISO, LABBRA, CORPO</span>}
                                  {dark && <span style={{ marginTop: 12, alignSelf: "flex-start", border: "1px solid currentColor", borderRadius: 9999, padding: "8px 20px", fontSize: 12, opacity: card.name === "Dark" ? 0.5 : 1 }}>Prenota</span>}
                                </div>
                              </div>
                            );
                          })()}
                        <div className="flex flex-col gap-0.5">
                          <span className="font-[family-name:var(--font-inter)] font-semibold text-[#f5f5ff]" style={{ fontSize: 12 }}>{card.name}</span>
                          <span className="font-mono text-[#3e3d3c]" style={{ fontSize: 14 }}>{card.token}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Card link states */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)", gap: 1, background: "rgba(255,255,255,0.06)" }}>
                    {[
                      { state: "Default",         bg: "#F8F7FF", textColor: "#073B3A", opacity: 1 },
                      { state: "Hover",            bg: "#EEF4F2", textColor: "#073B3A", opacity: 1 },
                      { state: "Active / Pressed", bg: "#073B3A", textColor: "#F8F7FF", opacity: 1 },
                      { state: "Disabled",         bg: "#F8F7FF", textColor: "#073B3A", opacity: 0.4 },
                    ].map((s) => (
                      <div key={s.state} className="flex flex-col gap-3 p-5" style={{ background: "#0d0d0d" }}>
                        <div className="rounded-xl flex items-center justify-between px-4 py-3" style={{ background: s.bg, opacity: s.opacity }}>
                          <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: s.textColor, fontSize: 13 }}>Card</span>
                          <span style={{ color: s.textColor, fontSize: 13 }}>→</span>
                        </div>
                        <span className="font-[family-name:var(--font-inter)] font-medium text-[#e0e0e0]" style={{ fontSize: 13 }}>{s.state}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* O-03 Quote Banner */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>O: 03</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.organismTitles[2]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--banner-bg: #073B3A · --banner-font: DM Serif Display</span>
                  </div>
                  <div className="rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)" }}>
                    <div className="px-12 py-9 flex flex-col gap-3" style={{ background: "#1E1E1E" }}>
                      <p className="font-[family-name:var(--font-inter)] font-bold text-[#F8F7FF]" style={{ fontSize: "clamp(16px, 1.8vw, 26px)", lineHeight: 1.35 }}>
                        &ldquo;La bellezza è equilibrio. Il nostro impegno è restituirtelo.&rdquo;
                      </p>
                      <p className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 11 }}>: Aura Medical Clinic</p>
                    </div>
                    <div className="flex flex-wrap gap-6 px-6 py-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                      {["--banner-bg: #1E1E1E", "--banner-text: #F8F7FF", "--banner-font: Inter"].map((t) => (
                        <span key={t} className="font-mono text-[#e0e0e0]" style={{ fontSize: 13 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* O-04 Numbers / Stats */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>O: 04</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.organismTitles[3]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] md:text-right md:max-w-[260px] lg:max-w-none break-words" style={{ fontSize: 14 }}>--numbers-value-size: 48px · --numbers-value-font: DM Serif Display</span>
                  </div>
                  <div className="rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)" }}>
                    <div className="grid grid-cols-2 sm:grid-cols-4" style={{ background: "#F8F7FF" }}>
                      {[
                        { value: "1.200+", label: "Pazienti trattati" },
                        { value: "98%",    label: "Soddisfazione" },
                        { value: "12+",    label: "Anni esperienza" },
                        { value: "30+",    label: "Trattamenti" },
                      ].map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-1 px-8 py-8">
                          <span className="font-[family-name:var(--font-syne)] font-bold text-[#1E1E1E] block" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>{stat.value}</span>
                          <span className="font-[family-name:var(--font-inter)] font-normal" style={{ color: "#6B7280", fontSize: 16 }}>{stat.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-6 px-6 py-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                      {["--numbers-value-size: 48px", "--numbers-label-color: #6B7280"].map((t) => (
                        <span key={t} className="font-mono text-[#3e3d3c]" style={{ fontSize: 13 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* O-05 Footer */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 pb-3 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex items-center gap-4">
                      <span className="font-[family-name:var(--font-inter)] font-bold" style={{ color: SAGE, fontSize: 16 }}>O: 05</span>
                      <span className="font-[family-name:var(--font-syne)] font-extrabold text-[#f5f5ff]" style={{ fontSize: "clamp(20px, 2.2vw, 32px)" }}>{t.aura.phase4.organismTitles[4]}</span>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] font-normal text-[#818181] hidden sm:block" style={{ fontSize: 14 }}>--footer-bg: #6C9A8B · --footer-link: #F8F7FF</span>
                  </div>
                  <div className="rounded-xl overflow-hidden" style={{ border: "0.8px solid rgba(255,255,255,0.06)" }}>
                    <div className="font-[family-name:var(--font-inter)]" style={{ background: "#6C9A8B", color: "#F8F7FF", padding: "40px 40px 28px" }}>
                      <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
                        <div className="flex flex-col gap-3" style={{ gridColumn: "span 2" }}>
                          <div className="flex items-center gap-3">
                            <img src="/images/aura/brand/pictogram.svg" alt="Aura pictogram" style={{ height: 40, width: "auto" }} draggable={false} />
                            <img src="/images/aura/brand/logotype.svg" alt="Aura Medical Clinic" style={{ height: 36, width: "auto" }} draggable={false} />
                          </div>
                          <p style={{ fontSize: 14, lineHeight: 1.5, maxWidth: 360 }}>Medicina estetica, rigenerativa e funzionale a Roma.</p>
                          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "1px", marginTop: 12 }}>OPENING HOURS</p>
                          <div className="flex gap-8" style={{ fontSize: 13, lineHeight: 1.5 }}>
                            <span>Lunedì - Venerdì<br />Dalle 19:00 alle 22:00</span>
                            <span>Sabato e Domenica<br />Dalle 12:00 alle 22:00</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2" style={{ fontSize: 14 }}>
                          <span style={{ fontWeight: 600, fontSize: 12, letterSpacing: "1px" }}>NAVIGAZIONE</span>
                          <span>Home</span><span>Chi siamo</span><span>Contattaci</span>
                        </div>
                        <div className="flex flex-col gap-2" style={{ fontSize: 14, lineHeight: 1.5 }}>
                          <span style={{ fontWeight: 600, fontSize: 12, letterSpacing: "1px" }}>CONTATTACI</span>
                          <span>Via Francesco De Vico, 37<br />00142 Roma RM</span>
                          <span>email@auraclinic.it</span>
                        </div>
                        <div className="flex flex-col gap-3" style={{ fontSize: 14 }}>
                          <span style={{ fontWeight: 600, fontSize: 12, letterSpacing: "1px" }}>SEGUICI</span>
                          <div className="flex gap-2">
                            {["f", "ig", "tt"].map((s) => (
                              <span key={s} aria-hidden="true" className="flex items-center justify-center" style={{ width: 40, height: 40, borderRadius: 9999, border: "1.5px solid #F8F7FF", fontSize: 12, fontWeight: 700 }}>{s}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between flex-wrap gap-4" style={{ borderTop: "1px solid rgba(248,247,255,0.3)", marginTop: 32, paddingTop: 16, fontSize: 13 }}>
                        <span>© Created by Resilience Agency 2025</span>
                        <span>Terms of Service · Privacy Policy</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-6 px-6 py-4" style={{ background: "rgba(255,255,255,0.02)" }}>
                      {["--footer-bg: #6C9A8B", "--footer-text: #F3F3F3", "--footer-link: #F3F3F3"].map((t) => (
                        <span key={t} className="font-mono text-[#3e3d3c]" style={{ fontSize: 13 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
    </div>
  );
}
