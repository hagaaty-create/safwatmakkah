import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import QuoteForm from "@/components/QuoteForm";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      type: "article",
      locale: "ar_SA",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: "ar",
        author: { "@type": "Organization", name: SITE_CONFIG.brandFullName },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.brandFullName,
          url: SITE_CONFIG.domain,
        },
        mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_CONFIG.domain },
          { "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE_CONFIG.domain}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE_CONFIG.domain}/blog/${post.slug}`,
          },
        ],
      },
      ...(post.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav className="text-xs text-slate-500 mb-6 font-semibold">
        <Link href="/" className="hover:text-emerald-800">
          الرئيسية
        </Link>{" "}
        /{" "}
        <Link href="/blog" className="hover:text-emerald-800">
          المدونة
        </Link>{" "}
        / <span className="text-emerald-900">{post.category}</span>
      </nav>

      <article>
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold mb-3">
            <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-slate-500">{post.readingTime} قراءة</span>
            <span className="text-slate-500">تحديث: {post.publishedAt}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-emerald-950 leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">{post.excerpt}</p>
        </div>

        <img
          src={post.coverImage}
          alt={post.coverAlt}
          className="w-full h-64 sm:h-96 object-cover rounded-3xl shadow-md mb-10"
        />

        {/* Cluster Pillar Link Box */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-emerald-700 mb-1">
              الخدمة الرئيسية المرتبطة بهذا الدليل
            </div>
            <Link
              href={`/services/${post.pillarServiceSlug}`}
              className="text-base sm:text-lg font-extrabold text-emerald-950 hover:text-emerald-800 underline underline-offset-4"
            >
              {post.pillarServiceLabel} ←
            </Link>
          </div>
          <a
            href={`tel:${SITE_CONFIG.phoneDisplay}`}
            className="shrink-0 text-center bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold px-5 py-2.5 rounded-xl text-sm"
            dir="ltr"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </div>

        <div className="space-y-8 mb-12">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mb-3">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-700 text-sm sm:text-base leading-relaxed mb-3">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5 text-sm font-semibold text-slate-800">
                  {sec.bullets.map((b) => (
                    <li key={b}>✓ {b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Cluster Internal Links: Services + Makkah Districts */}
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-extrabold text-emerald-950 mb-3">روابط عنقودية لخدمات ذات صلة</h3>
            <ul className="space-y-2 text-sm font-bold text-emerald-800">
              <li>
                <Link href={`/services/${post.pillarServiceSlug}`} className="hover:underline">
                  • {post.pillarServiceLabel}
                </Link>
              </li>
              {post.relatedServices.map((rs) => (
                <li key={rs.slug}>
                  <Link href={`/services/${rs.slug}`} className="hover:underline">
                    • {rs.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-extrabold text-emerald-950 mb-3">نقدم الخدمة في أحياء مكة التالية</h3>
            <div className="flex flex-wrap gap-2">
              {post.relatedAreas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/areas/${a.slug}`}
                  className="bg-white border border-slate-200 hover:border-emerald-700 px-3.5 py-1.5 rounded-xl text-xs font-bold text-emerald-900"
                >
                  حي {a.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {post.faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-extrabold text-emerald-950 mb-4">أسئلة شائعة</h2>
            <div className="space-y-3">
              {post.faqs.map((f) => (
                <div key={f.q} className="bg-white border border-slate-200 rounded-2xl p-5">
                  <h3 className="font-extrabold text-emerald-950 mb-1.5">{f.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 mb-12">
          <div>
            <div className="font-extrabold text-lg sm:text-xl mb-1">هل تحتاج مساعدة فورية في مكة المكرمة؟</div>
            <div className="text-emerald-200 text-sm">اتصل بنا أو راسلنا عبر واتساب لتحديد الموعد والمعاينة.</div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.phoneDisplay}`}
              className="bg-amber-400 text-emerald-950 font-extrabold px-5 py-2.5 rounded-xl"
              dir="ltr"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl(`السلام عليكم، قرأت مقال (${post.title}) وأرغب في حجز الخدمة.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white font-bold px-5 py-2.5 rounded-xl"
            >
              واتساب فوري
            </a>
          </div>
        </div>
      </article>

      {/* Related Cluster Articles */}
      <section className="mb-12">
        <h2 className="text-2xl font-extrabold text-emerald-950 mb-5">مقالات أخرى قد تهمك</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedPosts.map((rp) => (
            <Link
              key={rp.slug}
              href={`/blog/${rp.slug}`}
              className="bg-white border border-slate-200 rounded-2xl p-4 hover:border-emerald-700 hover:shadow-sm transition"
            >
              <span className="text-[11px] font-bold text-emerald-800">{rp.category}</span>
              <h3 className="font-extrabold text-sm text-emerald-950 mt-1 mb-2 leading-snug">
                {rp.title}
              </h3>
              <span className="text-xs font-bold text-emerald-700">اقرأ المزيد ←</span>
            </Link>
          ))}
        </div>
      </section>

      <QuoteForm />
    </main>
  );
}
