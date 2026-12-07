import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Calendar } from "lucide-react";
import Header from "@/components/demo/DemoHeader";
import Footer from "@/components/demo/DemoFooter";
import BranchIcon from "@/components/demo/BranchIcon";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/data/blog";
import { getBranches, type BranchId } from "@/data/branches";

type Params = { params: Promise<{ locale: string }>; searchParams: Promise<{ kategori?: string }> };

export async function generateMetadata({ params, searchParams }: Params): Promise<Metadata> {
  const { locale } = await params;
  const { kategori } = await searchParams;
  const b = getBranches(locale).find((x) => x.id === kategori);
  const base = locale === "en" ? "Blog | MegaGöz Medical Centre" : "Blog | MegaGöz Tıp Merkezi";
  return {
    title: b ? `${b.name} · ${base}` : base,
    description:
      locale === "en"
        ? "Articles on eye health, medical aesthetics, hair transplant and dental health from the MegaGöz medical team."
        : "MegaGöz hekim kadrosundan göz sağlığı, medikal estetik, saç ekimi ve diş sağlığı üzerine bilgilendirici yazılar.",
    // Kategori filtreleri aynı sayfanın görünümleridir; ana adres canonical kabul edilir
    alternates: b ? { canonical: locale === "en" ? "/en/blog" : "/blog" } : undefined,
  };
}

export default async function BlogPage({ params, searchParams }: Params) {
  const { locale } = await params;
  const { kategori } = await searchParams;
  const t = await getTranslations({ locale, namespace: "Blog" });
  const en = locale === "en";
  const branches = getBranches(locale);
  const active = branches.find((b) => b.id === kategori)?.id as BranchId | undefined;
  const all = getPosts(locale);
  const posts = active ? all.filter((p) => p.branch === active) : all;
  const nameOf = (id: BranchId) => branches.find((x) => x.id === id)!.shortName;

  const tabs: { id?: BranchId; label: string; count: number; accent?: string; icon?: (typeof branches)[number]["icon"] }[] = [
    { label: en ? "All" : "Tümü", count: all.length },
    ...branches.map((b) => ({ id: b.id, label: b.shortName, count: all.filter((p) => p.branch === b.id).length, accent: b.accent, icon: b.icon })),
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <section className="relative w-full h-[380px] md:h-[460px] flex items-center justify-center">
        <Image src="/images/slide3.webp" alt="MegaGöz Blog" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-[#0a111a]/85" />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl -mt-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-[0.2em] uppercase text-xs md:text-sm">MEGAGÖZ BLOG</span>
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4 md:mb-6">{t("title")}</h1>
          <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed max-w-2xl px-4">{t("subtitle")}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 max-w-[1300px] relative z-20 -mt-16 md:-mt-20 pb-20">
        {/* Kategori sekmeleri */}
        <nav aria-label={en ? "Blog categories" : "Blog kategorileri"} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-10 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const on = tab.id === active;
            return (
              <Link
                key={tab.label}
                href={tab.id ? { pathname: "/blog", query: { kategori: tab.id } } : "/blog"}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={`shrink-0 flex items-center gap-2 h-[48px] px-5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-colors ${
                  on ? "bg-[#162f5d] text-white" : "text-[#162f5d] hover:bg-[#f4f6fa]"
                }`}
              >
                {tab.icon && (
                  <span style={{ color: tab.accent }}>
                    <BranchIcon icon={tab.icon} size={16} />
                  </span>
                )}
                {tab.label}
                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${on ? "bg-[#ecbb3f] text-[#162f5d]" : "bg-[#f4f6fa] text-gray-500"}`}>{tab.count}</span>
              </Link>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {posts.map((post) => (
            <Link
              href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
              key={post.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image src={post.image} alt={post.title} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute top-4 left-4 bg-[#162f5d]/90 backdrop-blur-sm text-[#ecbb3f] font-bold text-xs uppercase px-3 py-1.5 rounded-lg">{nameOf(post.branch)}</span>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-gray-400 mb-4 text-xs font-bold uppercase tracking-widest">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-[#162f5d] mb-3 leading-snug group-hover:text-[#ecbb3f] transition-colors">{post.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">{post.excerpt}</p>
                <div className="mt-auto flex items-center gap-2 text-[#ecbb3f] font-bold text-sm tracking-wider uppercase">
                  {t("read_more")}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
