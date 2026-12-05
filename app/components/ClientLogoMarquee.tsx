"use client";

import { useState } from "react";
import ClientMarqueeLogo from "@/app/components/ClientMarqueeLogo";
import { industryLeaderClientLogos, CLIENT_LOGO_MARQUEE_TRACK } from "@/app/lib/industryLeaderClientLogos";

export default function ClientLogoMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative mt-5 pb-2 pt-3 sm:pt-4">
      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" aria-hidden />

      <div className="overflow-hidden">
        <div
          className={`hero-trusted-marquee relative ${CLIENT_LOGO_MARQUEE_TRACK}`}
          role="list"
          aria-label="Client logos"
        >
          <div
            className={`${CLIENT_LOGO_MARQUEE_TRACK} animate-marquee motion-reduce:animate-none`}
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {industryLeaderClientLogos.map((src, i) => (
              <ClientMarqueeLogo key={`hero-a-${i}`} src={src} />
            ))}
          </div>
          <div
            className={`${CLIENT_LOGO_MARQUEE_TRACK} animate-marquee motion-reduce:animate-none`}
            style={{ animationPlayState: paused ? "paused" : "running" }}
            aria-hidden
          >
            {industryLeaderClientLogos.map((src, i) => (
              <ClientMarqueeLogo key={`hero-b-${i}`} src={src} alt="" />
            ))}
          </div>
        </div>
      </div>

      {/* Pause / Play button */}
      <div className="mt-3 flex justify-center">
        <button
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play logo scroll" : "Pause logo scroll"}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.65rem] font-semibold text-slate-500 shadow-sm transition hover:border-blue-300 hover:text-blue-600"
        >
          {paused ? (
            <>
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </>
          ) : (
            <>
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
              Pause
            </>
          )}
        </button>
      </div>
    </div>
  );
}
