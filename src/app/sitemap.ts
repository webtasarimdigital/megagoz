import { MetadataRoute } from "next";
import { TREATMENTS_DATA } from "@/data/treatments";
import { getBranches, branchHref, serviceHref, type ServiceBranchId } from "@/data/branches";
import { getPosts } from "@/data/blog";
import { DOCTORS } from "@/data/doctors";
import { getPathname } from "@/i18n/navigation";

const baseUrl = "https://www.megagoz.com";
type Href = Parameters<typeof getPathname>[0]["href"];
type Entry = MetadataRoute.Sitemap[number];

/** Bir sayfanın TR ve EN adreslerini (hreflang alternatifleriyle) üretir */
function entry(href: Href | ((l: "tr" | "en") => Href), priority: number, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry {
  const url = (l: "tr" | "en") => baseUrl + getPathname({ href: typeof href === "function" ? href(l) : href, locale: l });
  return {
    url: url("tr"),
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: { languages: { tr: url("tr"), en: url("en") } },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Entry[] = [
    entry("/", 1, "weekly"),
    ...(["/hakkimizda", "/iletisim", "/doktorlar", "/anlasmali-kurumlar", "/galeri", "/videolar", "/akilli-lensler", "/tedaviler", "/kvkk"] as const).map((p) =>
      entry(p, p === "/kvkk" ? 0.3 : 0.7),
    ),
    entry("/blog", 0.7, "weekly"),
  ];

  // Branş ana sayfaları ve hizmet sayfaları
  const branches = getBranches("tr").flatMap((b) => [
    entry(branchHref(b.id), 0.9, "weekly"),
    ...(b.id === "goz" ? [] : b.services.map((s) => entry(serviceHref(b.id as ServiceBranchId, s.slug), 0.8))),
  ]);

  // Göz tedavileri
  const treatments = TREATMENTS_DATA.flatMap((c) => [
    entry((l) => ({ pathname: "/tedaviler/[category]", params: { category: c.slug[l] } }), 0.8),
    ...c.items.map((i) =>
      entry((l) => ({ pathname: "/tedaviler/[category]/[slug]", params: { category: c.slug[l], slug: typeof i.slug === "string" ? i.slug : i.slug[l] } }), 0.8),
    ),
  ]);

  // Blog yazıları (TR ve EN aynı id ile eşleşir)
  const en = getPosts("en");
  const blog = getPosts("tr").map((p) =>
    entry((l) => ({ pathname: "/blog/[slug]", params: { slug: l === "tr" ? p.slug : en.find((x) => x.id === p.id)!.slug } }), 0.6),
  );

  const doctors = DOCTORS.map((d) => entry({ pathname: "/doktorlar/[slug]", params: { slug: d.slug } }, 0.6));

  return [...pages, ...branches, ...treatments, ...blog, ...doctors];
}
