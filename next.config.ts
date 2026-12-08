import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Çok branşlı yapı canlıya alındı: eski /demo adresleri kalıcı (301) olarak yeni adreslere gider.
  async redirects() {
    const en: Record<string, string> = { goz: "eye-health", "medikal-estetik": "medical-aesthetics", "sac-ekimi": "hair-transplant", dis: "dental" };
    const rules = [
      { source: "/demo", destination: "/" },
      { source: "/demo/yapi", destination: "/" },
      { source: "/en/demo", destination: "/en" },
      { source: "/en/demo/yapi", destination: "/en" },
      { source: "/tr/demo", destination: "/" },
      { source: "/tr/demo/:path*", destination: "/demo/:path*" },
      // Hekim adı düzeltmesi: eski profil adresi
      { source: "/doktorlar/esra-bulu-kizilay", destination: "/doktorlar/esra-bulut-kizilay" },
      { source: "/en/doctors/esra-bulu-kizilay", destination: "/en/doctors/esra-bulut-kizilay" },
    ];
    for (const [tr, enSlug] of Object.entries(en)) {
      rules.push({ source: `/demo/${tr}`, destination: `/${tr}` });
      rules.push({ source: `/en/demo/${tr}`, destination: `/en/${enSlug}` });
      if (tr !== "goz") {
        rules.push({ source: `/demo/${tr}/:hizmet`, destination: `/${tr}/:hizmet` });
        rules.push({ source: `/en/demo/${tr}/:hizmet`, destination: `/en/${enSlug}/:hizmet` });
      }
    }
    return rules.map((r) => ({ ...r, permanent: true }));
  },
};

export default withNextIntl(nextConfig);
