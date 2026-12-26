import Link from "next/link";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export default function Header() {
  return (
    <>
      <div className="bg-emerald-950 text-emerald-50 text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>خدمة 24 ساعة في جميع أحياء مكة المكرمة • وصول سريع ومعاينة مجانية</span>
          <a
            href={`tel:${SITE_CONFIG.phoneDisplay}`}
            className="font-bold text-amber-300 hover:text-amber-200 transition"
            dir="ltr"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center shadow-sm font-extrabold">
              ص
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-base sm:text-lg text-emerald-950">
                {SITE_CONFIG.brandName}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500">
                للتنظيف ومكافحة الحشرات
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-700">
            <Link href="/services/tanzif-manazel-makkah" className="hover:text-emerald-800 transition">
              تنظيف شامل
            </Link>
            <Link href="/services/tanzif-bokhar-makkah" className="hover:text-emerald-800 transition">
              بالبخار
            </Link>
            <Link href="/services/tanzif-masajed-makkah" className="hover:text-emerald-800 transition">
              المساجد
            </Link>
            <Link href="/services/tanzif-azl-khazanat-makkah" className="hover:text-emerald-800 transition">
              الخزانات والعزل
            </Link>
            <Link href="/services/mokafahat-hasharat-makkah" className="hover:text-emerald-800 transition">
              مكافحة الحشرات
            </Link>
            <Link href="/services/mokafahat-naml-abyad-makkah" className="hover:text-emerald-800 transition">
              النمل الأبيض
            </Link>
            <Link href="/blog" className="hover:text-emerald-800 transition">
              المدونة
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.phoneDisplay}`}
              className="inline-flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 rounded-xl shadow-sm transition"
              dir="ltr"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl("السلام عليكم، أرغب في طلب خدمة في مكة المكرمة")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition"
            >
              واتساب
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
