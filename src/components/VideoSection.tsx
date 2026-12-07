import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import VideoGallery from "./VideoGallery";
import { SOCIAL } from "@/data/social";

/** Göz branş sayfasındaki "Hekimlerimizden Videolar" bölümü */
export default function VideoSection({ locale }: { locale: string }) {
  const en = locale === "en";
  return (
    <section className="py-20 lg:py-24 bg-white w-full overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1300px]">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-[#ecbb3f]" />
              <span className="text-[#ecbb3f] font-bold tracking-widest uppercase text-sm">{en ? "MEGAGÖZ ON YOUTUBE" : "YOUTUBE KANALIMIZ"}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight">
              {en ? <>Videos from <span className="text-[#ecbb3f]">Our Doctors</span></> : <>Hekimlerimizden <span className="text-[#ecbb3f]">Videolar</span></>}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold text-gray-500 hover:text-[#ecbb3f] transition-colors">
              {en ? "Subscribe on YouTube" : "YouTube'da abone olun"}
            </a>
            <Link href="/videolar" className="group flex items-center gap-2 text-[#162f5d] font-bold tracking-wide uppercase text-sm border-b-2 border-[#ecbb3f] pb-1 hover:text-[#ecbb3f] transition-colors">
              {en ? "All videos" : "Tüm videolar"}
              <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-300 text-[#ecbb3f]" />
            </Link>
          </div>
        </div>
        <VideoGallery locale={locale} limit={3} />
      </div>
    </section>
  );
}
