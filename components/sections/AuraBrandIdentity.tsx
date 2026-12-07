'use client';

/* Aura brand identity, ported from the earlier rojinrokhosh.com code. Real HTML, not a screenshot. */
import { useLegacy } from '@/lib/legacy';

const SAGE = '#6c9a8b';

function SectionTag({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-[33px] h-0.5" style={{ background: SAGE }} />
      <p className="font-[family-name:var(--font-syne)] font-semibold text-xl tracking-[2.4px] uppercase leading-5" style={{ color: SAGE }}>
        {label}
      </p>
    </div>
  );
}

export default function AuraBrandIdentity() {
  const t = useLegacy();
  return (
    <div className="legacy flex flex-col gap-10 w-full">
      <div className="w-full">
        <div className="flex flex-col gap-4 w-full">

          <SectionTag label={t.aura.logo.tag} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">

            <div className="bg-[#282727] rounded-2xl p-8 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: "clamp(18px, 1.7vw, 24px)" }}>
                {t.aura.logo.pictogramTitle}
              </p>
              <p className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]" style={{ fontSize: "clamp(14px, 1.3vw, 20px)", lineHeight: "1.4" }}>
                {t.aura.logo.pictogramBodyPrefix}
                <strong className="font-bold text-white">{t.aura.logo.pictogramBold1}</strong>
                {t.aura.logo.pictogramMid}
                <strong className="font-bold text-white">{t.aura.logo.pictogramBold2}</strong>
                {t.aura.logo.pictogramBodySuffix}
              </p>

              {/* Pictogram display: white pictogram, no surrounding white box */}
              <div className="flex items-center justify-start py-[10px]">
                <div className="flex items-center justify-center" style={{ width: 175, height: 184, padding: 16 }}>
                  <img
                    src="/images/aura/brand/pictogram.svg"
                    alt="Aura pictogram"
                    className="w-full h-full object-contain select-none pointer-events-none"
                    draggable={false}
                  />
                </div>
              </div>

              {/* Geometric note */}
              <div className="rounded-lg p-4" style={{ background: "rgba(7,59,58,0.40)" }}>
                <p className="font-[family-name:var(--font-inter)] font-normal" style={{ color: SAGE, fontSize: 16, lineHeight: "1.4" }}>
                  {t.aura.logo.geometricNote}
                </p>
              </div>
            </div>

            {/* Right: Logotype */}
            <div className="bg-[#282727] rounded-2xl p-8 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: "clamp(18px, 1.7vw, 24px)" }}>
                {t.aura.logo.logotypeTitle}
              </p>
              <p className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]" style={{ fontSize: "clamp(14px, 1.3vw, 20px)", lineHeight: "1.4" }}>
                {t.aura.logo.logotypeBodyPrefix}
                <strong className="font-bold text-white">{t.aura.logo.logotypeBold1}</strong>
                {t.aura.logo.logotypeMid}
                <strong className="font-bold text-white">{t.aura.logo.logotypeBold2}</strong>
                {t.aura.logo.logotypeBodySuffix}
              </p>

              {/* Logotype display: uses logotype_Aura.svg */}
              <div className="rounded-lg flex items-center justify-center py-10" style={{ minHeight: 184 }}>
                <img
                  src="/images/aura/brand/logotype.svg"
                  alt="Aura logotype: Aura in Mrigny Bold + Medical Clinic"
                  className="max-w-full h-auto object-contain select-none pointer-events-none"
                  style={{ maxHeight: 120 }}
                  draggable={false}
                />
              </div>

              {/* Attribute tags */}
              <div className="flex flex-wrap gap-2">
                {t.aura.logo.attributeTags.map((tag) => (
                  <div
                    key={tag}
                    className="rounded-md px-4 py-2"
                    style={{ background: "rgba(7,59,58,0.40)" }}
                  >
                    <span className="font-[family-name:var(--font-inter)] font-semibold" style={{ color: SAGE, fontSize: 14 }}>
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Color Strategy */}
      <div className="w-full">
        <div className="flex flex-col gap-4 w-full">

          <SectionTag label={t.aura.colorStrategy.tag} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {[
              { hex: "#073B3A", hexText: "#f8f7ff", swatchBg: "#073B3A", rgb: "rgb(7, 59, 58)" },
              { hex: "#6C9A8B", hexText: "#f8f7ff", swatchBg: "#6C9A8B", rgb: "rgb(108, 154, 139)" },
              { hex: "#F8F7FF", hexText: "#073B3A", swatchBg: "#F8F7FF", rgb: "rgb(248, 247, 255)" },
            ].map((meta, ci) => {
              const color = { ...meta, ...t.aura.colorStrategy.colors[ci] };
              return (
              <div
                key={color.hex}
                className="rounded-2xl overflow-hidden border border-[#3e3d3c] flex flex-col"
              >
                {/* Swatch */}
                <div
                  className="flex items-center justify-center"
                  style={{ background: color.swatchBg, height: 80 }}
                >
                  <p
                    className="font-[family-name:var(--font-syne)] font-extrabold"
                    style={{ color: color.hexText, fontSize: "clamp(18px, 1.7vw, 24px)" }}
                  >
                    {color.hex}
                  </p>
                </div>
                {/* Info */}
                <div className="bg-[#282727] flex flex-col gap-3 p-6 flex-1">
                  <p
                    className="font-[family-name:var(--font-inter)] font-bold text-[#f5f5ff]"
                    style={{ fontSize: "clamp(15px, 1.3vw, 18px)" }}
                  >
                    {color.name}
                  </p>
                  <p
                    className="font-[family-name:var(--font-inter)] font-normal"
                    style={{ color: "#818181", fontSize: 14 }}
                  >
                    {color.rgb}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {color.associations.map((a) => (
                      <li
                        key={a}
                        className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]"
                        style={{ fontSize: 14, lineHeight: "1.5" }}
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
            })}
          </div>

          {/* Callout */}
          <div
            className="rounded-xl p-6 w-full border"
            style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.10)" }}
          >
            <p
              className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]"
              style={{ fontSize: "clamp(15px, 1.4vw, 20px)", lineHeight: "1.4" }}
            >
              {t.aura.colorStrategy.callout}
            </p>
          </div>

        </div>
      </div>

      {/* Typography Strategy */}
      <div className="w-full">
        <div className="flex flex-col gap-4 w-full">

          <SectionTag label={t.aura.typography.tag} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">

            {/* DM Serif Display */}
            <div className="bg-[#282727] border border-[#3e3d3c] rounded-2xl p-8 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: 16 }}>
                DM Serif Display
              </p>
              <p style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 36, fontWeight: 400, color: "#f5f5ff", lineHeight: 1.2 }}>
                Aura
              </p>
              <p className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]" style={{ fontSize: "clamp(15px, 1.4vw, 20px)", lineHeight: "1.4" }}>
                {t.aura.typography.dmSerifBody}
              </p>
            </div>

            {/* Marigny */}
            <div className="bg-[#282727] border border-[#3e3d3c] rounded-2xl p-8 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-syne)] font-bold" style={{ color: SAGE, fontSize: 16 }}>
                Marigny
              </p>
              <p style={{ fontFamily: "Arimo, Arial, sans-serif", fontSize: 36, fontWeight: 700, color: "#f5f5ff", lineHeight: 1.2 }}>
                Medical Clinic
              </p>
              <p className="font-[family-name:var(--font-inter)] font-normal text-[#e0e0e0]" style={{ fontSize: "clamp(15px, 1.4vw, 20px)", lineHeight: "1.4" }}>
                {t.aura.typography.marignyBody}
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Brand Identity Showcase */}
      <div className="w-full">
        <div className="w-full">
          <div
            className="w-full rounded-3xl flex items-center justify-center overflow-hidden"
            style={{ background: "#073B3A", padding: "64px 0" }}
          >
            <div className="flex items-center gap-6 sm:gap-10 px-6" aria-label="Aura Medical Clinic lockup">
              <img src="/images/aura/brand/pictogram.svg" alt="Aura pictogram" className="select-none" style={{ height: "clamp(96px, 14vw, 184px)", width: "auto" }} draggable={false} />
              <img src="/images/aura/brand/logotype.svg" alt="Aura Medical Clinic logotype" className="select-none" style={{ height: "clamp(64px, 9vw, 130px)", width: "auto" }} draggable={false} />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
