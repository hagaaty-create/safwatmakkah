import Link from "next/link";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-100 py-12 px-4 sm:px-6 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-emerald-900">
          <div>
            <div className="font-extrabold text-white text-lg mb-2">
              {SITE_CONFIG.brandFullName}
            </div>
            <p className="text-sm text-emerald-200/90 leading-relaxed mb-4">
              نغطي جميع أحياء مكة المكرمة على مدار الساعة بخدمات التنظيف الشامل،
              البخار، عزل الخزانات، ومكافحة الحشرات والنمل الأبيض ودفنيات الأرضة.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${SITE_CONFIG.phoneDisplay}`}
                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-5 py-2 rounded-xl text-sm transition"
                dir="ltr"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl("السلام عليكم، أرغب في حجز خدمة بمكة المكرمة")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2 rounded-xl text-sm transition"
              >
                واتساب
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-extrabold text-white mb-3">روابط الموقع والخدمات</h3>
            <ul className="space-y-2 text-sm text-emerald-200">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-amber-300 transition">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              <li><Link href="/blog" className="hover:text-amber-300 transition">المدونة والدليل الإرشادي</Link></li>
              <li><a href="/feed.xml" className="hover:text-amber-300 transition">خلاصة الأخبار RSS Feed</a></li>
              <li><a href="/sitemap.xml" className="hover:text-amber-300 transition">خريطة الموقع Sitemap</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-extrabold text-white mb-3">مناطق الخدمة بمكة المكرمة</h3>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {[
                { slug: "aziziyah", name: "العزيزية" },
                { slug: "shawqiyah", name: "الشوقية" },
                { slug: "awali", name: "العوالي" },
                { slug: "batha-quraish", name: "بطحاء قريش" },
                { slug: "nawariyah", name: "النوارية" },
                { slug: "sharaye", name: "الشرائع" },
                { slug: "zaher", name: "الزاهر" },
                { slug: "naseem", name: "النسيم" },
                { slug: "kakiyah", name: "الكعكية" },
                { slug: "misfalah", name: "المسفلة" },
              ].map((d) => (
                <Link
                  key={d.slug}
                  href={`/areas/${d.slug}`}
                  className="bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-800 px-3 py-1 rounded-full transition"
                >
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/80">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.brandFullName} — جميع الحقوق محفوظة.
          </div>
          <div>
            تم التصميم والتطوير بواسطة{" "}
            <a
              href={SITE_CONFIG.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-amber-300 hover:text-amber-200 underline underline-offset-4 transition"
            >
              {SITE_CONFIG.creditName}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
