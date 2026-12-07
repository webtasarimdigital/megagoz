import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/demo/DemoHeader";
import Footer from "@/components/demo/DemoFooter";
import VideoGallery from "@/components/VideoGallery";
import { SOCIAL } from "@/data/social";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "Videos | MegaGöz Medical Centre", description: "Informative videos from MegaGöz doctors on cataract, smart lenses, glaucoma and eyelid surgery." }
    : { title: "Videolar | MegaGöz Tıp Merkezi", description: "MegaGöz hekimlerinden katarakt, akıllı mercek, glokom ve göz kapağı üzerine bilgilendirici videolar." };
}

export default async function VideosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const en = locale === "en";
  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />
      <section className="relative w-full h-[380px] md:h-[460px] flex items-center justify-center">
        <Image src="/images/slide1.webp" alt="" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-[#0a111a]/85" />
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl -mt-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-[0.2em] uppercase text-xs md:text-sm">{en ? "MEGAGÖZ ON YOUTUBE" : "MEGAGÖZ YOUTUBE"}</span>
            <div className="h-[1px] w-8 md:w-12 bg-[#ecbb3f]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4 md:mb-6">{en ? "Videos" : "Videolar"}</h1>
          <p className="text-gray-300 text-sm md:text-base font-medium leading-relaxed max-w-2xl px-4">
            {en
              ? "Our doctors answer the most common questions about treatments in short, clear videos."
              : "Hekimlerimiz tedavilerle ilgili en sık sorulan soruları kısa ve anlaşılır videolarla yanıtlıyor."}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 max-w-[1300px] relative z-20 -mt-16 md:-mt-20 pb-20">
        <VideoGallery locale={locale} filters />
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-3xl bg-[#162f5d] px-8 py-7 text-white">
          <p className="font-bold text-lg">{en ? "New videos every week on our YouTube channel." : "Yeni videolar her hafta YouTube kanalımızda."}</p>
          <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#ecbb3f] text-[#162f5d] font-black text-[13px] tracking-widest uppercase h-[50px] px-6 rounded-lg hover:bg-white transition-colors">
            {en ? "Subscribe" : "Abone Ol"}
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
