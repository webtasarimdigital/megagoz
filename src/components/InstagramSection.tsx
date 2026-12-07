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

/** Kurum ana sayfasındaki Instagram şeridi: en güncel paylaşımlar yatay kaydırmalı */
export default function InstagramSection({ locale, count = 8 }: { locale: string; count?: number }) {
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
      </div>
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-6 lg:px-[max(1.5rem,calc((100vw-1300px)/2+1.5rem))] pb-4 [scrollbar-width:thin]">
        {INSTAGRAM_POSTS.slice(0, count).map((code) => (
          <div key={code} className="snap-start shrink-0 w-[300px] sm:w-[330px] rounded-[24px] overflow-hidden bg-white shadow-lg border border-gray-100">
            <InstagramEmbed code={code} className="h-[520px]" />
          </div>
        ))}
      </div>
    </section>
  );
}
