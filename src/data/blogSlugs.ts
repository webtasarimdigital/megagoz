// Blog yazılarının TR ↔ EN adres eşleşmeleri (dil değiştirici için).
// Header istemci tarafında çalıştığından tüm yazı içeriklerini yüklememek
// için bu küçük liste ayrı tutulur. Yeni yazı eklerken buraya da ekleyin;
// eksik/yanlış eşleşme geliştirme ortamında uyarı verir (bkz. blog.ts).
export const BLOG_SLUGS: { id: number; tr: string; en: string }[] = [
  { id: 1, tr: "lazer-goz-ameliyati-nedir", en: "what-is-laser-eye-surgery" },
  { id: 2, tr: "goz-rengi-degistirme", en: "eye-color-change" },
  { id: 3, tr: "cocuklarda-goz-sagligi", en: "eye-health-in-children" },
  { id: 4, tr: "katarakt-belirtileri-ve-tedavisi", en: "cataract-symptoms-and-treatment" },
  { id: 5, tr: "kuru-goz-sendromu", en: "how-to-cure-dry-eye" },
  { id: 6, tr: "akilli-lens-tedavisi", en: "who-is-eligible-for-smart-lenses" },
  { id: 101, tr: "botoks-hakkinda-merak-edilenler", en: "botox-frequently-asked-questions" },
  { id: 102, tr: "implant-tedavisi-adim-adim", en: "dental-implant-step-by-step" },
  { id: 103, tr: "sac-dokulmesi-nedenleri", en: "causes-of-hair-loss" },
  { id: 104, tr: "dolgu-mu-mezoterapi-mi", en: "fillers-or-mesotherapy" },
  { id: 105, tr: "fue-ve-dhi-sac-ekimi-farki", en: "fue-vs-dhi-hair-transplant" },
  { id: 106, tr: "seffaf-plak-mi-braket-mi", en: "clear-aligners-or-braces" },
];

export function translateBlogSlug(slug: string, to: "tr" | "en"): string | undefined {
  return BLOG_SLUGS.find((p) => p.tr === slug || p.en === slug)?.[to];
}
