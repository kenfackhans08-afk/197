"use client";
import React from "react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LOGO_CANDIDATES = [
  "/logo_retravaillé.svg",
  "/logo_retravaillé.svg",
  "/logo_retravaille.svg",
];

function Logo({ size = 40 }) {
  const [idx, setIdx] = useState(0);
  const src = LOGO_CANDIDATES[idx];
  return (
    <img
      data-testid="logo"
      src={src}
      alt="197Finance Logo"
      width={size}
      height={size}
      className="rounded-md"
      onError={(e) => {
        if (idx < LOGO_CANDIDATES.length - 1) {
          setIdx(idx + 1);
          return;
        }
        const svg = encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>\n<rect width='100%' height='100%' fill='#e6d6b8'/>\n<text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='16' fill='#0f2138' font-family='Arial, sans-serif'>197</text>\n</svg>`
        );
        e.currentTarget.src = `data:image/svg+xml;charset=utf-8,${svg}`;
      }}
    />
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0f2138] text-white">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={40} />
          <span className="font-semibold tracking-wide text-[#e6d6b8]">197Finance</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a href="#features" className="hover:text-white">Avantages</a>
          <a href="#pricing" className="hover:text-white">Offre</a>
          <a href="#trust" className="hover:text-white">Sécurité</a>
        </nav>
        <a href="#cta" className="px-4 py-2 rounded-xl bg-white text-[#0f2138] font-medium shadow hover:shadow-lg transition">M’abonner</a>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">Des analyses professionnelles, claires et orientées résultats pour les traders sérieux.</h1>
        <p className="mt-4 text-white/80">Page Next.js prête. Remplacez ce contenu par votre version complète si besoin.</p>
      </main>
    </div>
  );
}
