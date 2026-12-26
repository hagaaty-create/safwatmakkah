import Link from "next/link";
import { SITE_CONFIG, MAKKAH_DISTRICTS } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { BLOG_POSTS } from "@/lib/blog-data";
import QuoteForm from "@/components/QuoteForm";

const HOME_FAQS = [
  {
    q: "هل تشمل خدماتكم مكافحة دفنيات النمل الأبيض قبل وبعد البناء بمكة؟",
    a: "نعم، ننفذ رش دفان النمل الأبيض (الأرضة) قبل الصبة الخرسانية، بالإضافة إلى حقن الأرضيات والجدران لعلاج الإصابات في المنازل والفلل القائمة في جميع أحياء مكة المكرمة.",
  },
  {
    q: "هل يتم تنظيف الكنب والسجاد والستائر والمساجد بالبخار في موقعها؟",
    a: "نعم، نستخدم ماكينات بخار متخصصة لتنظيف وتعقيم الكنب والمجالس والسجاد والستائر في موقعها داخل المنزل أو المسجد مع تجفيف سريع.",
  },
  {
    q: "هل تقدمون خدمات تنظيف وعزل خزانات المياه والفنادق والمسابح بمكة؟",
    a: "نعم، نوفر تنظيف وتعقيم وعزل الخزانات بالإيبوكسي والإسمنتي، وعقود تنظيف الفنادق والمسابح بجدولة مرنة على مدار الساعة.",
  },
  {
    q: "كيف أطلب الخدمة أو المعاينة السريعة في مكة المكرمة؟",
    a: "اتصل مباشرة على الرقم 0542030601 أو أرسل طلبك عبر واتساب من خلال النموذج في هذه الصفحة لتحديد الموعد.",
  },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-950">
        <img
          src="/images/hero-villa-makkah.jpg"
          alt="تنظيف فلل ومنازل ومجالس فاخرة بمكة المكرمة"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl text-white">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full mb-5">
              خدمة 24 ساعة • جميع أحياء مكة المكرمة
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-5">
              شركة تنظيف ومكافحة حشرات بمكة المكرمة
            </h1>
            <p className="text-base sm:text-lg text-emerald-50/95 leading-relaxed mb-8">
              حلول متكاملة بأحدث المعدات: تنظيف المنازل والشقق والفلل والفنادق والمسابح،
              التنظيف بالبخار للكنب والسجاد والستائر والمساجد، تنظيف وعزل خزانات المياه،
              ومكافحة الحشرات والنمل الأبيض ودفنيات الأرضة بمبيدات آمنة.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:${SITE_CONFIG.phoneDisplay}`}
                className="inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-base sm:text-lg px-7 py-3.5 rounded-2xl shadow-lg transition"
              >
                اتصل الآن: <span dir="ltr" className="mr-1.5">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href="#quote"
                className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur border border-white/30 text-white font-bold text-base px-6 py-3.5 rounded-2xl transition"
              >
                اطلب تسعيرة فورية
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Silo Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
            أقسام الخدمات المتخصصة في مكة المكرمة
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            صفحة مخصصة لكل خدمة بتفاصيل كاملة وإجابات واضحة لتسهيل اختيارك وطلب الخدمة فوراً.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <img
                src={service.heroImage}
                alt={service.heroAlt}
                className="w-full h-44 object-cover"
              />
              <div className="p-6 flex-1">
                <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full mb-2">
                  {service.categoryLabel}
                </span>
                <h3 className="text-lg font-extrabold text-emerald-950 mb-2">
                  {service.shortTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {service.intro}
                </p>
              </div>
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm font-extrabold text-emerald-800 hover:text-emerald-950"
                >
                  تفاصيل الخدمة ←
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phoneDisplay}`}
                  className="text-xs font-bold text-slate-600 hover:text-emerald-800"
                  dir="ltr"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Districts Local SEO Section */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-3">
            نغطي جميع أحياء مكة المكرمة
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            اختر الحي لعرض تفاصيل التغطية والخدمات المتاحة وطلب فريقنا فوراً.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {MAKKAH_DISTRICTS.map((d) => (
              <Link
                key={d.slug}
                href={`/areas/${d.slug}`}
                className="bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-700 text-emerald-950 font-bold text-sm px-4 py-2 rounded-xl transition"
              >
                {d.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quote Builder */}
      <section id="quote" className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <QuoteForm />
      </section>

      {/* Blog Cluster Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-1">
              دليل التنظيف ومكافحة الحشرات في مكة
            </h2>
            <p className="text-sm text-slate-600">مقالات عملية مربوطة مباشرة بصفحات الخدمات والأحياء.</p>
          </div>
          <Link href="/blog" className="text-sm font-extrabold text-emerald-800 hover:underline">
            عرض جميع المقالات ←
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <img src={post.coverImage} alt={post.coverAlt} className="w-full h-40 object-cover" />
              <div className="p-5 flex-1">
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {post.category}
                </span>
                <h3 className="font-extrabold text-base text-emerald-950 mt-2 mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 text-center mb-8">
          الأسئلة الشائعة
        </h2>
        <div className="space-y-3">
          {HOME_FAQS.map((f) => (
            <div key={f.q} className="bg-white border border-slate-200 rounded-2xl p-5">
              <h3 className="font-extrabold text-emerald-950 mb-1.5">{f.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
