# موقع خدمات التنظيف ومكافحة الحشرات بمكة المكرمة (Next.js App Router)

مشروع **Next.js + TypeScript + Tailwind CSS** مهيأ بالكامل للسيو المحلي (Local SEO) والرفع المباشر على **GitHub** و**Vercel**.
تم التصميم والتطوير بواسطة [hagaaty.pro](https://hagaaty.pro/contact).

## المميزات المدمجة
- **17 صفحة SEO مولدة تلقائياً (SSG):** الرئيسية + 6 صفحات خدمات متخصصة + 10 صفحات أحياء في مكة المكرمة.
- **خريطة موقع وروبوتس تلقائية:** `src/app/sitemap.ts` و `src/app/robots.ts`.
- **بيانات منظمة Schema.org:** `LocalBusiness` + `Service` + `FAQPage` + `BreadcrumbList`.
- **رقم تحويل موحد:** `0542030601` (اتصال مباشر + واتساب فوري + شريط ثابت للجوال).

## خطوات التشغيل المحلي
```bash
npm install
npm run dev
```

## خطوات الرفع على GitHub و Vercel
1. عدّل `src/lib/site-config.ts` لاستبدال اسم الشركة والدومين.
2. أضف متغير البيئة `NEXT_PUBLIC_SITE_URL` في Vercel بقيمة دومينك الحقيقي (مثال: `https://safwatmakkah.pro`).
3. ارفع المشروع إلى GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Next.js SEO website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
   git push -u origin main
   ```
4. اربط المستودع في **Vercel** واضغط **Deploy**.
5. أرسل رابط `https://safwatmakkah.pro/sitemap.xml` في **Google Search Console**.
