import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/services-data";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import QuoteForm from "@/components/QuoteForm";

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_CONFIG.domain}/services/${service.slug}`,
      locale: "ar_SA",
      type: "article",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const clusterPosts = BLOG_POSTS.filter((p) => p.pillarServiceSlug === service.slug || p.relatedServices.some((r) => r.slug === service.slug)).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.h1,
        description: service.metaDescription,
        provider: {
          "@type": "LocalBusiness",
          name: SITE_CONFIG.brandFullName,
          telephone: SITE_CONFIG.phoneTel,
          areaServed: SITE_CONFIG.city,
        },
        areaServed: { "@type": "City", name: SITE_CONFIG.city },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_CONFIG.domain },
          {
            "@type": "ListItem",
            position: 2,
            name: service.shortTitle,
            item: `${SITE_CONFIG.domain}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <nav className="text-xs text-slate-500 mb-6 font-semibold">
        <Link href="/" className="hover:text-emerald-800">
          الرئيسية
        </Link>{" "}
        / <span className="text-emerald-900">{service.shortTitle}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
        <div>
          <span className="inline-block text-xs font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3">
            {service.categoryLabel}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-emerald-950 leading-tight mb-4">
            {service.h1}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
            {service.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${SITE_CONFIG.phoneDisplay}`}
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-6 py-3 rounded-xl shadow-sm transition"
            >
              اتصل الآن: <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl(`السلام عليكم، أرغب في خدمة: ${service.shortTitle} بمكة المكرمة`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl transition"
            >
              طلب عبر واتساب
            </a>
          </div>
        </div>
        <img
          src={service.heroImage}
          alt={service.heroAlt}
          className="rounded-3xl shadow-md w-full h-64 sm:h-80 object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {service.sections.map((sec) => (
          <div
            key={sec.title}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
          >
            <h2 className="text-xl font-extrabold text-emerald-950 mb-2">
              {sec.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {sec.body}
            </p>
          </div>
        ))}
      </div>

      <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-12">
        <h2 className="text-lg font-extrabold text-emerald-950 mb-3">
          مميزات تنفيذ الخدمة معنا
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm font-bold text-emerald-900">
          {service.bullets.map((b) => (
            <li key={b} className="bg-white rounded-xl p-3 border border-emerald-100">
              ✓ {b}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-extrabold text-emerald-950 mb-5">
          الأسئلة الشائعة حول {service.shortTitle}
        </h2>
        <div className="space-y-3">
          {service.faqs.map((f) => (
            <div key={f.q} className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-extrabold text-emerald-950 mb-1.5">{f.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {clusterPosts.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-extrabold text-emerald-950">مقالات وأدلة مرتبطة بهذه الخدمة</h2>
            <Link href="/blog" className="text-sm font-bold text-emerald-800 hover:underline">كل المقالات ←</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {clusterPosts.map((cp) => (
              <Link
                key={cp.slug}
                href={`/blog/${cp.slug}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-700 hover:shadow-sm transition"
              >
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">{cp.category}</span>
                <h3 className="font-extrabold text-sm text-emerald-950 mt-2 mb-2 leading-snug">{cp.title}</h3>
                <span className="text-xs font-bold text-emerald-700">اقرأ الدليل ←</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <QuoteForm />
    </main>
  );
}
