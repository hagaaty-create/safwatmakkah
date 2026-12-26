export const SITE_CONFIG = {
  brandName: "صفوة مكة",
  brandFullName: "صفوة مكة للتنظيف ومكافحة الحشرات",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://safwatmakkah.pro",
  phoneDisplay: "0542030601",
  phoneTel: "+966542030601",
  whatsappNumber: "966542030601",
  city: "مكة المكرمة",
  region: "منطقة مكة المكرمة",
  country: "SA",
  geo: {
    latitude: 21.3891,
    longitude: 39.8579,
  },
  creditName: "hagaaty.pro",
  creditUrl: "https://hagaaty.pro/contact",
} as const;

export interface MakkahDistrict {
  slug: string;
  name: string;
  highlights: string;
  responseNote: string;
}

export const MAKKAH_DISTRICTS: MakkahDistrict[] = [
  {
    slug: "aziziyah",
    name: "العزيزية",
    highlights: "تنظيف الفنادق والشقق المفروشة والمنازل، ومكافحة بق الفراش والصراصير على مدار الساعة.",
    responseNote: "وصول سريع لفرق الطوارئ والتنظيف في العزيزية الشمالية والجنوبية.",
  },
  {
    slug: "shawqiyah",
    name: "الشوقية",
    highlights: "تنظيف الفلل والمجالس والكنب بالبخار، وتنظيف وعزل خزانات المياه الأرضية والعلوية.",
    responseNote: "تغطية شاملة لمخططات الشوقية بطواقم تنظيف بالبخار ومكافحة حشرات.",
  },
  {
    slug: "awali",
    name: "العوالي",
    highlights: "تنظيف الفلل بعد التشطيب، تنظيف المسابح، ورش دفان النمل الأبيض قبل الصبة وبعد البناء.",
    responseNote: "خدمة مخصصة للفلل والقصور والمنشآت السكنية في حي العوالي.",
  },
  {
    slug: "batha-quraish",
    name: "بطحاء قريش",
    highlights: "غسيل السجاد والموكيت والستائر بالبخار، ومكافحة النمل الأبيض والصراصير والوزغ.",
    responseNote: "استجابة مرنة ومواعيد مسائية وصباحية في جميع شوارع بطحاء قريش.",
  },
  {
    slug: "nawariyah",
    name: "النوارية",
    highlights: "تنظيف وتعقيم الخزانات، رش دفنيات النمل الأبيض للفلل الجديدة، وتنظيف المساجد بالبخار.",
    responseNote: "فرق مجهزة لمناطق النوارية والمخططات المجاورة شمال مكة.",
  },
  {
    slug: "sharaye",
    name: "الشرائع",
    highlights: "مكافحة الحشرات والفئران والوزغ، تنظيف المنازل والشقق، وعزل خزانات المياه.",
    responseNote: "تغطية كاملة لمخططات الشرائع بأسعار واضحة ومعاينة مسبقة.",
  },
  {
    slug: "zaher",
    name: "الزاهر",
    highlights: "تنظيف الشقق والمنازل، تعقيم الكنب والمجالس بالبخار، ومكافحة بق الفراش والعتة.",
    responseNote: "خدمة سريعة للعائلات والمنشآت في حي الزاهر.",
  },
  {
    slug: "naseem",
    name: "النسيم",
    highlights: "تنظيف المساجد والمنازل والفلل، غسيل المفروشات بالبخار، ومكافحة الصراصير والنمل الأبيض.",
    responseNote: "تنسيق فوري لخدمة المساجد والمنازل في حي النسيم.",
  },
  {
    slug: "kakiyah",
    name: "الكعكية",
    highlights: "مكافحة الفئران والقوارض للمستودعات والمطاعم، تنظيف الخزانات، ورش المبيدات الآمنة.",
    responseNote: "حلول متخصصة للمنشآت التجارية والسكنية في حي الكعكية.",
  },
  {
    slug: "misfalah",
    name: "المسفلة",
    highlights: "عقود تنظيف الفنادق ودور الضيافة، إبادة بق الفراش، وتعقيم السجاد والستائر بالبخار.",
    responseNote: "تجهيز سريع للغرف والمرافق الفندقية في نطاق المسفلة والمنطقة المركزية.",
  },
];

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
