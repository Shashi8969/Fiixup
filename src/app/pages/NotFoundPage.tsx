import { useEffect, useState } from "react";
import { SEO } from "../components/SEO";

export default function NotFoundPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const goBack = () => {
    if (window.history.length > 1) window.history.back();
    else window.location.href = "/";
  };

  return (
  <>
    <SEO
      title="404 — Page Not Found | Fiixup"
      description="This page doesn't exist."
      noindex={true}
    />
    
    <div className="min-h-screen bg-[#eef2fb] font-nunito flex flex-col items-center justify-center overflow-hidden px-6 py-10">

      {/* ── Main content ── */}
      <div
        className={`w-full max-w-[620px] text-center transition-all duration-700 ease-out
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >

        {/* ══════════════════════════
            CAR SCENE
        ══════════════════════════ */}
        <div className="relative w-full h-36 mb-2">

          {/* Sky */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{ background: "linear-gradient(180deg, #bfdbfe 0%, #e0f2fe 60%, #f1f5f9 100%)" }}
          >
            {/* Sun */}
            <div className="absolute top-3 right-10 w-7 h-7 bg-amber-400 rounded-full shadow-[0_0_0_6px_rgba(251,191,36,0.2)]" />

            {/* Cloud 1 */}
            <div className="absolute top-4 h-4 w-14 bg-white rounded-full opacity-85 animate-cloud1">
              <div className="absolute -top-2.5 left-2 w-6 h-6 bg-white rounded-full" />
              <div className="absolute -top-1.5 left-7 w-4 h-4 bg-white rounded-full" />
            </div>

            {/* Cloud 2 */}
            <div className="absolute top-7 h-3 w-10 bg-white rounded-full opacity-60 animate-cloud2">
              <div className="absolute -top-2 left-1.5 w-5 h-5 bg-white rounded-full" />
              <div className="absolute -top-1.5 left-5 w-3.5 h-3.5 bg-white rounded-full" />
            </div>
          </div>

          {/* Grass strip */}
          <div className="absolute bottom-11 left-0 right-0 h-2 bg-green-300 border-t-2 border-green-400 z-10" />

          {/* Road */}
          <div className="absolute bottom-0 left-0 right-0 h-11 bg-slate-700 rounded-b-2xl z-10 overflow-hidden">
            {/* Animated dashes */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 animate-dash"
              style={{
                backgroundImage: "repeating-linear-gradient(90deg, #f1f5f9 0px, #f1f5f9 24px, transparent 24px, transparent 48px)",
                backgroundSize: "48px 4px",
              }}
            />
          </div>

          {/* Car track layer */}
          <div className="absolute bottom-11 left-0 right-0 h-14 z-20">

            {/* Exhaust puffs */}
            <div className="absolute bottom-5 left-[25%] w-2.5 h-2.5 rounded-full bg-slate-400/50 animate-puff1" />
            <div className="absolute bottom-5 left-[22%] w-2 h-2 rounded-full bg-slate-400/50 animate-puff2" />
            <div className="absolute bottom-5 left-[19%] w-1.5 h-1.5 rounded-full bg-slate-400/50 animate-puff3" />

            {/* Speed lines */}
            <div className="absolute bottom-2.5 left-[4%] flex flex-col gap-1.5 animate-speedlines">
              <div className="h-0.5 w-9 rounded-sm" style={{ background: "linear-gradient(90deg, transparent, #94a3b8)" }} />
              <div className="h-0.5 w-6 rounded-sm" style={{ background: "linear-gradient(90deg, transparent, #94a3b8)" }} />
              <div className="h-0.5 w-4 rounded-sm" style={{ background: "linear-gradient(90deg, transparent, #94a3b8)" }} />
            </div>

            {/* Car */}
            <div className="absolute bottom-0.5 text-5xl animate-car drop-shadow-lg">🚗</div>

            {/* Barriers */}
            <div className="absolute bottom-11 right-[14%] text-2xl animate-barrier z-30">🚧</div>
            <div className="absolute bottom-11 right-[22%] text-xl animate-barrier2 z-30">🚧</div>
          </div>
        </div>

        {/* ── 404 ── */}
        <div className="flex items-center justify-center leading-none mb-1">
          <span className="font-black text-[#1a56db] tracking-tighter drop-shadow-md"
            style={{ fontSize: "clamp(5rem, 18vw, 7.5rem)", textShadow: "0 4px 20px rgba(26,86,219,0.18)" }}>
            4
          </span>
          <span className="font-black text-[#e63329] tracking-tighter drop-shadow-md"
            style={{ fontSize: "clamp(5rem, 18vw, 7.5rem)", textShadow: "0 4px 20px rgba(230,51,41,0.18)" }}>
            0
          </span>
          <span className="font-black text-[#1a56db] tracking-tighter drop-shadow-md"
            style={{ fontSize: "clamp(5rem, 18vw, 7.5rem)", textShadow: "0 4px 20px rgba(26,86,219,0.18)" }}>
            4
          </span>
        </div>

        {/* ── Headline ── */}
        <h1 className="font-black text-[#0f172a] tracking-tight mb-2"
          style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)" }}>
          Oops! Wrong Turn.
        </h1>

        {/* ── Subtext ── */}
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          Looks like this page broke down on the way.<br />
          Don't worry — our team is always on the road. Let's get you home.
        </p>

        {/* ── Pills ── */}
        <div className="flex flex-wrap gap-2 justify-center mb-7">
          {["✅ 24/7 Emergency Service", "✅ Doorstep Across Bangalore", "✅ Car & Bike Service"].map((pill) => (
            <span
              key={pill}
              className="bg-white border border-slate-200 rounded-full text-xs font-bold text-[#1e293b] px-4 py-1.5 shadow-sm"
            >
              {pill}
            </span>
          ))}
        </div>

        {/* ── CTAs ── */}
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          <a
            href="/"
            className="bg-[#1a56db] hover:bg-[#1044b8] text-white font-extrabold text-base px-8 py-4 rounded-xl no-underline shadow-[0_4px_16px_rgba(26,86,219,0.3)] hover:shadow-[0_8px_24px_rgba(26,86,219,0.4)] hover:-translate-y-0.5 transition-all duration-200"
          >
            🏠 Back to Homepage
          </a>
          <button
            onClick={goBack}
            className="bg-transparent text-slate-500 hover:text-[#1a56db] font-bold text-sm px-6 py-4 rounded-xl border-2 border-slate-200 hover:border-[#1a56db] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            ← Go Back
          </button>
        </div>

        {/* ── Error label ── */}
        <p className="text-xs text-slate-400 tracking-widest font-semibold">
          Error 404 · Page Not Found
        </p>
      </div>
    </div>
    </>
  );
}
