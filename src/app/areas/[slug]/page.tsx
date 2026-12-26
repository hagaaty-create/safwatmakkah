import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MAKKAH_DISTRICTS, SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import QuoteForm from "@/components/QuoteForm";

export async function generateStaticParams() {
  return MAKKAH_DISTRICTS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const district = MAKKAH_DISTRICTS.find((d) => d.slug === slug);
  if (!district) return {};

  return {
    title: `شركة تنظيف ومكافحة حشرات في ${district.name} بمكة | ${SITE_CONFIG.phoneDisplay}`,
    description: `خدمات تنظيف المنازل والفلل بالبخار وتنظيف وعزل الخزانات ومكافحة الحشرات والنمل الأبيض في حي ${district.name} بمكة المكرمة. اتصل الآن ${SITE_CONFIG.phoneDisplay}.`,
    alternates: { canonical: `/areas/${district.slug}` },
  };
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const district = MAKKAH_DISTRICTS.find((d) => d.slug === slug);
  if (!district) notFound();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <nav className="text-xs text-slate-500 mb-6 font-semibold">
        <Link href="/" className="hover:text-emerald-800">
          الرئيسية
        </Link>{" "}
        / <span className="text-emerald-900">حي {district.name} - مكة المكرمة</span>
      </nav>

      <div className="bg-emerald-950 text-white rounded-3xl p-8 sm:p-12 mb-12">
        <span className="inline-block text-xs font-bold text-amber-300 bg-amber-400/15 px-3 py-1 rounded-full mb-3">
          تغطية محلية في مكة المكرمة
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold mb-4">
          شركة تنظيف ومكافحة حشرات في حي {district.name} بمكة
        </h1>
        <p className="text-emerald-100 text-sm sm:text-base max-w-2xl leading-relaxed mb-3">
          {district.highlights}
        </p>
        <p className="text-amber-200 text-sm font-bold mb-6">{district.responseNote}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`tel:${SITE_CONFIG.phoneDisplay}`}
            className="bg-amber-400 text-emerald-950 font-extrabold px-6 py-3 rounded-xl"
          >
            اتصل الآن: <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppUrl(`السلام عليكم، أطلب خدمة في حي ${district.name} بمكة المكرمة`)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white font-bold px-6 py-3 rounded-xl"
          >
            واتساب حي {district.name}
          </a>
        </div>
      </div>

      <h2 className="text-2xl font-extrabold text-emerald-950 mb-6">
        الخدمات المتاحة في حي {district.name}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {SERVICES.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-700 hover:shadow-sm transition"
          >
            <h3 className="font-extrabold text-emerald-950 mb-1.5">{s.shortTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              متوفرة في {district.name} وجميع أحياء مكة المكرمة.
            </p>
            <span className="text-xs font-extrabold text-emerald-800">تفاصيل الخدمة ←</span>
          </Link>
        ))}
      </div>

      <QuoteForm defaultDistrict={district.name} />
    </main>
  );
}
