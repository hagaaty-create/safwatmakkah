import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandFullName,
    short_name: SITE_CONFIG.brandName,
    description:
      "تنظيف منازل وشقق وفلل وفنادق ومسابح، تنظيف بالبخار، تنظيف وعزل خزانات، ومكافحة حشرات والنمل الأبيض بمكة المكرمة.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#065f46",
    lang: "ar",
    dir: "rtl",
  };
}
