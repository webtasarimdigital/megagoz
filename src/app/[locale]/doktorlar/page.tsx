import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "@/components/demo/DemoHeader";
import Footer from "@/components/demo/DemoFooter";
import BranchIcon from "@/components/demo/BranchIcon";
import { Link } from "@/i18n/navigation";
import { DOCTORS } from "@/data/doctors";
import { getBranches } from "@/data/branches";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "Our Doctors | MegaGöz Medical Centre", description: "Meet the specialist doctors of MegaGöz Medical Centre in Ümraniye, Istanbul." }
    : { title: "Doktorlarımız | MegaGöz Tıp Merkezi", description: "MegaGöz Tıp Merkezi uzman hekim kadrosu ile tanışın." };
}

export default async function DoctorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const en = locale === "en";
  const l = en ? "en" : "tr";
  const branches = getBranches(locale);

  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <section className="relative w-full h-[380px] md:h-[460px] flex items-center justify-center">
        <Image src="/images/slide4.webp" alt="" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-[#0a111a]/85" />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl -mt-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-[0.2em] uppercase text-xs md:text-sm">{en ? "OUR EXPERT TEAM" : "UZMAN KADROMUZ"}</span>
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">{en ? "Our Doctors" : "Doktorlarımız"}</h1>
          <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed max-w-2xl px-4">
            {en ? "Every treatment at MegaGöz starts with an examination by our specialist doctors." : "MegaGöz'de her tedavi, uzman hekimlerimizin muayenesiyle başlar."}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 max-w-[1100px] relative z-20 -mt-16 md:-mt-20 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 max-w-[820px] mx-auto">
          {DOCTORS.map((d) => {
            const b = branches.find((x) => x.id === d.branch)!;
            return (
              <Link
                key={d.slug}
                href={{ pathname: "/doktorlar/[slug]", params: { slug: d.slug } }}
                className="group flex flex-col bg-white rounded-[28px] overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0a111a]">
                  <Image src={d.image} alt={d.name} fill sizes="(min-width:640px) 400px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: d.focus }} />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a111a]/70 to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl text-[12px] font-black text-[#162f5d] shadow">
                    <span style={{ color: b.accent }}><BranchIcon icon={b.icon} size={14} /></span>
                    {b.shortName}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h2 className="text-[22px] font-black text-[#162f5d] leading-tight mb-1.5 group-hover:text-[#ecbb3f] transition-colors">{d.name}</h2>
                  <p className="text-[12px] font-black tracking-[0.15em] uppercase text-[#ecbb3f] mb-5">{d.title[l]}</p>
                  <span className="mt-auto flex items-center gap-2 text-[#162f5d] font-bold text-sm tracking-wider uppercase">
                    {en ? "View profile" : "Profili incele"}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-2 text-[#ecbb3f]" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
