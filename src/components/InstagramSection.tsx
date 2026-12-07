import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { INSTAGRAM_POSTS, SOCIAL } from "@/data/social";

export function InstagramEmbed({ code, className = "" }: { code: string; className?: string }) {
  return (
    <iframe
      src={`https://www.instagram.com/p/${code}/embed`}
      title={`Instagram ${code}`}
      loading="lazy"
      scrolling="no"
      className={`w-full border-0 bg-white ${className}`}
    />
  );
}

/** Kurum ana sayfasındaki Instagram şeridi: en güncel paylaşımlar, taşmayan duyarlı ızgara */
export default function InstagramSection({ locale, count = 6 }: { locale: string; count?: number }) {
  const en = locale === "en";
  return (
    <section className="py-20 lg:py-24 bg-[#f8fafc] w-full overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1300px]">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-[#ecbb3f]" />
              <span className="text-[#ecbb3f] font-bold tracking-widest uppercase text-sm">@megagoz</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight">
              {en ? <>Follow Us on <span className="text-[#ecbb3f]">Instagram</span></> : <>Instagram&apos;da <span className="text-[#ecbb3f]">Biz</span></>}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="text-[13px] font-bold text-gray-500 hover:text-[#ecbb3f] transition-colors">
              {en ? "Follow @megagoz" : "@megagoz'u takip edin"}
            </a>
            <Link href="/galeri" className="group flex items-center gap-2 text-[#162f5d] font-bold tracking-wide uppercase text-sm border-b-2 border-[#ecbb3f] pb-1 hover:text-[#ecbb3f] transition-colors">
              {en ? "Gallery" : "Tüm paylaşımlar"}
              <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-300 text-[#ecbb3f]" />
            </Link>
          </div>
        </div>
        {/*
          Konteyner içinde ızgara (taşma yok):
          mobil 1 sütun / 2 paylaşım · tablet 2 sütun / 4 paylaşım · masaüstü 3 sütun / 6 paylaşım
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {INSTAGRAM_POSTS.slice(0, count).map((code, i) => (
            <div
              key={code}
              className={`w-full max-w-[460px] mx-auto rounded-[24px] overflow-hidden bg-white shadow-lg border border-gray-100 ${
                i >= 4 ? "hidden lg:block" : i >= 2 ? "hidden md:block" : ""
              }`}
            >
              {/* Instagram gömmesi genişliğe göre uzar; 5:8 oran başlık, görsel ve alt satırı kesmeden sığdırır */}
              <InstagramEmbed code={code} className="aspect-[5/8]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
