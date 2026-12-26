"use client";

import { useState, type FormEvent } from "react";
import { SITE_CONFIG, MAKKAH_DISTRICTS, getWhatsAppUrl } from "@/lib/site-config";

const SERVICE_OPTIONS = [
  "تنظيف منزل / شقة / فيلا",
  "تنظيف فندق / شقق مفروشة",
  "تنظيف وتعقيم مسبح",
  "تنظيف كنب وسجاد وستائر بالبخار",
  "تنظيف وتعقيم مسجد بالبخار",
  "تنظيف وعزل خزان مياه",
  "مكافحة حشرات (صراصير / بق / فئران / وزغ / عتة)",
  "مكافحة النمل الأبيض ودفنيات الأرضة",
];

export default function QuoteForm({ defaultDistrict }: { defaultDistrict?: string }) {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [district, setDistrict] = useState(defaultDistrict || MAKKAH_DISTRICTS[0].name);
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `السلام عليكم، أرغب في حجز/تسعير خدمة: ${service}\nالحي في مكة: ${district}${
      notes.trim() ? `\nالتفاصيل: ${notes.trim()}` : ""
    }`;
    setSent(true);
    window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mb-2">
          اطلب تسعيرة فورية أو موعد معاينة
        </h2>
        <p className="text-sm text-slate-600">
          اختر الخدمة والحي بمكة المكرمة لتجهيز رسالتك مباشرة عبر واتساب أو الاتصال الفوري.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            الخدمة المطلوبة
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            الحي في مكة المكرمة
          </label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            {MAKKAH_DISTRICTS.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
            <option value="حي آخر بمكة المكرمة">حي آخر بمكة المكرمة</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            تفاصيل إضافية (المساحة أو نوع المشكلة)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="مثال: تنظيف فيلا دورين في الشوقية أو رش دفان قبل الصبة"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
        </div>

        <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 min-w-[200px] bg-green-600 hover:bg-green-700 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-sm transition"
          >
            إرسال الطلب عبر واتساب
          </button>
          <a
            href={`tel:${SITE_CONFIG.phoneDisplay}`}
            className="flex-1 min-w-[200px] text-center bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-sm transition"
          >
            اتصال مباشر: <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </form>

      {sent && (
        <p className="mt-4 text-center text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          تم تجهيز رسالتك! يمكنك أيضاً الاتصال مباشرة على{" "}
          <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>.
        </p>
      )}
    </div>
  );
}
