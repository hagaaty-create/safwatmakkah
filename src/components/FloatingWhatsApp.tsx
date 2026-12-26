"use client";

import { useState } from "react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="fixed bottom-24 md:bottom-6 left-4 md:left-6 z-50 flex items-center gap-2.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        href={getWhatsAppUrl("السلام عليكم، أرغب في الاستفسار أو حجز خدمة في مكة المكرمة")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="relative group flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-xl transition-transform duration-300 hover:scale-110"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-green-400 opacity-60 animate-ping" />
        <span className="absolute -inset-1 rounded-full border-2 border-green-300/60 animate-pulse" />
        <svg
          className="relative w-7 h-7 md:w-8 md:h-8 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.47 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 005.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.24-6.2-3.51-8.42zM12.07 21.84h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.87 9.87 0 01-1.52-5.29c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.87-9.92 9.87zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
        </svg>
      </a>

      <div
        className={`hidden sm:flex flex-col bg-emerald-950 text-white text-xs px-3.5 py-2 rounded-xl shadow-lg border border-emerald-800 transition-all duration-200 ${
          hovered ? "opacity-100 translate-x-0" : "opacity-95 translate-x-1"
        }`}
      >
        <span className="font-extrabold text-amber-300">واتساب فوري 24 ساعة</span>
        <span dir="ltr" className="text-emerald-100 font-semibold">{SITE_CONFIG.phoneDisplay}</span>
      </div>
    </div>
  );
}
