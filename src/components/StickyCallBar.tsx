import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export default function StickyCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-slate-200 shadow-2xl p-2.5 grid grid-cols-2 gap-2.5">
      <a
        href={`tel:${SITE_CONFIG.phoneDisplay}`}
        className="flex items-center justify-center bg-emerald-800 text-white font-extrabold py-3 rounded-xl text-sm"
        dir="ltr"
      >
        {SITE_CONFIG.phoneDisplay}
      </a>
      <a
        href={getWhatsAppUrl("السلام عليكم، أرغب في حجز خدمة في مكة المكرمة")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-green-600 text-white font-extrabold py-3 rounded-xl text-sm"
      >
        واتساب فوري
      </a>
    </div>
  );
}
