import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `دليل ومقالات التنظيف ومكافحة الحشرات بمكة | ${SITE_CONFIG.brandName}`,
  description:
    "مقالات وأدلة عملية حول رش دفان النمل الأبيض قبل الصبة، تنظيف وعزل خزانات المياه بالإيبوكسي، التنظيف بالبخار للمجالس والمساجد، ومكافحة بق الفراش والصراصير بمكة المكرمة.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-xs font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3">
          المدونة والدليل الإرشادي
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mb-3">
          مقالات وأدلة التنظيف ومكافحة الحشرات بمكة المكرمة
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          معلومات عملية مبنية على واقع مناخ ومباني مكة لمساعدتك في حماية منزلك وخزاناتك ومفروشاتك.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
          >
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex-1">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-semibold">
                <span className="text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {post.category}
                </span>
                <span>{post.readingTime} قراءة</span>
              </div>
              <h2 className="text-lg font-extrabold text-emerald-950 leading-snug mb-2">
                <Link href={`/blog/${post.slug}`} className="hover:text-emerald-800 transition">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/blog/${post.slug}`}
                className="text-sm font-extrabold text-emerald-800 hover:text-emerald-950"
              >
                اقرأ المقال ←
              </Link>
              <Link
                href={`/services/${post.pillarServiceSlug}`}
                className="text-xs font-bold text-slate-600 hover:text-emerald-800"
              >
                اطلب الخدمة
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
