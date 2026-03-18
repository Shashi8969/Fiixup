import { useEffect, useState } from "react";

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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

        .nf-root {
          --red:   #e63329;
          --blue:  #1a56db;
          --blue2: #1044b8;
          --light: #eef2fb;
          --dark:  #0f172a;
          --text:  #1e293b;
          --muted: #64748b;
          --white: #ffffff;
          --road:  #334155;

          min-height: 100vh;
          background: var(--light);
          font-family: 'Nunito', sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 24px 24px 40px;
        }

        /* ── Content fade in ── */
        .nf-content {
          width: 100%;
          max-width: 620px;
          text-align: center;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .nf-content.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ════════════════════════════
           CAR SCENE
        ════════════════════════════ */
        .nf-scene {
          position: relative;
          width: 100%;
          height: 140px;
          margin-bottom: 8px;
        }

        /* Sky gradient */
        .nf-sky {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, #bfdbfe 0%, #e0f2fe 60%, #f1f5f9 100%);
          border-radius: 16px;
          overflow: hidden;
        }

        /* Sun */
        .nf-sun {
          position: absolute;
          top: 14px; right: 40px;
          width: 28px; height: 28px;
          background: #fbbf24;
          border-radius: 50%;
          box-shadow: 0 0 0 6px rgba(251,191,36,0.2);
        }

        /* Clouds */
        .nf-cloud {
          position: absolute;
          top: 18px;
          background: white;
          border-radius: 50px;
          opacity: 0.85;
          animation: cloudDrift linear infinite;
        }
        .nf-cloud::before, .nf-cloud::after {
          content: '';
          position: absolute;
          background: white;
          border-radius: 50%;
        }
        .nf-cloud-1 { width: 52px; height: 16px; left: -60px; animation-duration: 14s; animation-delay: 0s; }
        .nf-cloud-1::before { width: 22px; height: 22px; top: -10px; left: 8px; }
        .nf-cloud-1::after  { width: 16px; height: 16px; top: -6px;  left: 26px; }

        .nf-cloud-2 { width: 40px; height: 12px; top: 28px; left: -50px; animation-duration: 20s; animation-delay: -7s; opacity: 0.6; }
        .nf-cloud-2::before { width: 18px; height: 18px; top: -8px; left: 6px; }
        .nf-cloud-2::after  { width: 13px; height: 13px; top: -5px; left: 20px; }

        @keyframes cloudDrift {
          from { transform: translateX(0); }
          to   { transform: translateX(720px); }
        }

        /* Ground / Road */
        .nf-ground {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 44px;
          background: var(--road);
          border-radius: 0 0 16px 16px;
        }
        /* Road dashes */
        .nf-ground::after {
          content: '';
          position: absolute;
          top: 50%; left: 0; right: 0;
          height: 4px;
          margin-top: -2px;
          background: repeating-linear-gradient(
            90deg,
            #f1f5f9 0px, #f1f5f9 24px,
            transparent 24px, transparent 48px
          );
          animation: dashMove 0.4s linear infinite;
        }
        @keyframes dashMove {
          from { background-position: 0 0; }
          to   { background-position: -48px 0; }
        }

        /* Grass strip */
        .nf-grass {
          position: absolute;
          bottom: 44px; left: 0; right: 0;
          height: 8px;
          background: #86efac;
          border-top: 2px solid #4ade80;
        }

        /* ── Car ── */
        .nf-car-track {
          position: absolute;
          bottom: 44px;
          left: 0; right: 0;
          height: 54px;
          display: flex;
          align-items: flex-end;
        }

        .nf-car {
          position: absolute;
          bottom: 2px;
          font-size: 3rem;
          left: 30%;
          /* Subtle side-to-side bounce simulating road feel */
          animation: carBounce 0.3s ease-in-out infinite alternate,
                     carSway   2.5s ease-in-out infinite;
          filter: drop-shadow(2px 4px 8px rgba(0,0,0,0.25));
        }
        @keyframes carBounce {
          from { transform: translateY(0px) rotate(-0.5deg); }
          to   { transform: translateY(-3px) rotate(0.5deg); }
        }
        @keyframes carSway {
          0%,100% { left: 28%; }
          50%      { left: 32%; }
        }

        /* Wheels spin illusion via shadow pulse */
        .nf-wheel {
          position: absolute;
          bottom: -1px;
          width: 14px; height: 14px;
          background: #1e293b;
          border-radius: 50%;
          border: 3px solid #94a3b8;
          animation: wheelSpin 0.25s linear infinite;
        }
        @keyframes wheelSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        /* Speed lines */
        .nf-speed-lines {
          position: absolute;
          bottom: 10px;
          left: 4%;
          display: flex;
          flex-direction: column;
          gap: 5px;
          animation: speedFade 0.4s ease-in-out infinite alternate;
        }
        @keyframes speedFade {
          from { opacity: 0.7; transform: scaleX(1); }
          to   { opacity: 0.2; transform: scaleX(0.6); }
        }
        .nf-line {
          height: 2px;
          background: linear-gradient(90deg, transparent, #94a3b8);
          border-radius: 2px;
          transform-origin: right center;
        }
        .nf-line-1 { width: 36px; }
        .nf-line-2 { width: 24px; }
        .nf-line-3 { width: 16px; }

        /* Road barrier / cone at end */
        .nf-barrier {
          position: absolute;
          bottom: 44px;
          right: 14%;
          font-size: 1.6rem;
          animation: barrierPulse 1s ease-in-out infinite alternate;
        }
        @keyframes barrierPulse {
          from { transform: scale(1) rotate(-2deg); }
          to   { transform: scale(1.08) rotate(2deg); }
        }
        .nf-barrier-2 { right: 22%; animation-delay: 0.3s; font-size: 1.3rem; }

        /* Exhaust puffs */
        .nf-puff {
          position: absolute;
          bottom: 20px;
          border-radius: 50%;
          background: rgba(148,163,184,0.5);
          animation: puffOut 0.6s ease-out infinite;
        }
        .nf-puff-1 { width: 10px; height: 10px; left: 25%; animation-delay: 0s; }
        .nf-puff-2 { width: 7px;  height: 7px;  left: 22%; animation-delay: 0.2s; }
        .nf-puff-3 { width: 5px;  height: 5px;  left: 19%; animation-delay: 0.4s; }
        @keyframes puffOut {
          0%   { transform: translate(0,0) scale(1); opacity: 0.6; }
          100% { transform: translate(-20px,-12px) scale(2.5); opacity: 0; }
        }

        /* ── 404 ── */
        .nf-code {
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          margin-bottom: 4px;
        }
        .nf-num {
          font-size: clamp(5rem, 18vw, 7.5rem);
          font-weight: 900;
          color: var(--blue);
          letter-spacing: -0.04em;
          text-shadow: 0 4px 20px rgba(26,86,219,0.18);
        }
        .nf-num.red {
          color: var(--red);
          text-shadow: 0 4px 20px rgba(230,51,41,0.18);
        }

        /* ── Text ── */
        .nf-headline {
          font-size: clamp(1.5rem, 5vw, 2rem);
          font-weight: 900;
          color: var(--dark);
          margin: 10px 0 8px;
          letter-spacing: -0.01em;
        }
        .nf-subtext {
          font-size: 0.92rem;
          color: var(--muted);
          line-height: 1.7;
          margin-bottom: 22px;
        }

        /* ── Pills ── */
        .nf-pills {
          display: flex; flex-wrap: wrap; gap: 8px;
          justify-content: center; margin-bottom: 26px;
        }
        .nf-pill {
          background: var(--white);
          border: 1.5px solid #e2e8f0;
          border-radius: 50px;
          font-size: 0.78rem; font-weight: 700;
          color: var(--text); padding: 7px 14px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        /* ── CTA ── */
        .nf-cta {
          display: flex; gap: 14px; flex-wrap: wrap;
          justify-content: center; margin-bottom: 16px;
        }
        .nf-btn-primary {
          background: var(--blue); color: var(--white);
          font-family: 'Nunito', sans-serif;
          font-size: 1rem; font-weight: 800;
          padding: 15px 30px; border-radius: 10px;
          text-decoration: none; border: none; cursor: pointer;
          box-shadow: 0 4px 16px rgba(26,86,219,0.3);
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .nf-btn-primary:hover {
          background: var(--blue2); transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(26,86,219,0.4);
        }
        .nf-btn-secondary {
          background: transparent; color: var(--muted);
          font-family: 'Nunito', sans-serif;
          font-size: 0.9rem; font-weight: 700;
          padding: 15px 24px; border-radius: 10px;
          border: 2px solid #e2e8f0; cursor: pointer;
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .nf-btn-secondary:hover {
          border-color: var(--blue); color: var(--blue);
          transform: translateY(-2px);
        }

        .nf-err-label {
          font-size: 0.7rem; color: var(--muted);
          letter-spacing: 0.1em; font-weight: 600;
        }

        @media (max-width: 400px) {
          .nf-cta { flex-direction: column; }
          .nf-btn-primary, .nf-btn-secondary { width: 100%; text-align: center; }
        }
      `}</style>

      <div className="nf-root">
        <div className={`nf-content ${mounted ? "visible" : ""}`}>

          {/* ── Animated Car Scene ── */}
          <div className="nf-scene">
            <div className="nf-sky">
              <div className="nf-sun" />
              <div className="nf-cloud nf-cloud-1" />
              <div className="nf-cloud nf-cloud-2" />
            </div>
            <div className="nf-grass" />
            <div className="nf-ground" />

            <div className="nf-car-track">
              {/* Exhaust puffs */}
              <div className="nf-puff nf-puff-1" />
              <div className="nf-puff nf-puff-2" />
              <div className="nf-puff nf-puff-3" />

              {/* Speed lines */}
              <div className="nf-speed-lines">
                <div className="nf-line nf-line-1" />
                <div className="nf-line nf-line-2" />
                <div className="nf-line nf-line-3" />
              </div>

              {/* Car */}
              <div className="nf-car">🚗</div>

              {/* Road barriers */}
              <div className="nf-barrier">🚧</div>
              <div className="nf-barrier nf-barrier-2">🚧</div>
            </div>
          </div>

          {/* ── 404 ── */}
          <div className="nf-code">
            <span className="nf-num">4</span>
            <span className="nf-num red">0</span>
            <span className="nf-num">4</span>
          </div>

          <h1 className="nf-headline">Oops! Wrong Turn.</h1>
          <p className="nf-subtext">
            Looks like this page broke down on the way.<br />
            Don't worry — our team is always on the road. Let's get you home.
          </p>

          <div className="nf-pills">
            <span className="nf-pill">✅ 24/7 Emergency Service</span>
            <span className="nf-pill">✅ Doorstep Across Bangalore</span>
            <span className="nf-pill">✅ Car &amp; Bike Service</span>
          </div>

          <div className="nf-cta">
            <a href="/" className="nf-btn-primary">🏠 Back to Homepage</a>
            <button onClick={goBack} className="nf-btn-secondary">← Go Back</button>
          </div>

          <p className="nf-err-label">Error 404 · Page Not Found</p>
        </div>
      </div>
    </>
  );
}
