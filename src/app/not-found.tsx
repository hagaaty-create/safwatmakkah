import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="text-6xl font-extrabold text-emerald-800 mb-3">404</div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
        الصفحة المطلوبة غير موجودة
      </h1>
      <p className="text-slate-600 text-sm sm:text-base mb-8">
        يمكنك العودة إلى الصفحة الرئيسية أو تصفح خدمات التنظيف ومكافحة الحشرات في مكة المكرمة أو الاتصال بنا مباشرة.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="bg-emerald-800 text-white font-bold px-6 py-3 rounded-xl"
        >
          العودة للرئيسية
        </Link>
        <Link
          href="/blog"
          className="bg-white border border-slate-300 text-emerald-950 font-bold px-6 py-3 rounded-xl"
        >
          المدونة والدليل
        </Link>
        <a
          href={`tel:${SITE_CONFIG.phoneDisplay}`}
          className="bg-amber-400 text-emerald-950 font-extrabold px-6 py-3 rounded-xl"
          dir="ltr"
        >
          {SITE_CONFIG.phoneDisplay}
        </a>
      </div>
    </main>
  );
}
