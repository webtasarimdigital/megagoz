import { Info, Stethoscope } from "lucide-react";
import { BRANCH_GUIDES } from "@/data/branchGuides";
import type { BranchId } from "@/data/branches";

/** Branş sayfası: "Tedavi sürecinde bilmeniz gerekenler" (görsel + 4 adım + bilgilendirme notu) */
export default function BranchGuide({ id, locale, accent }: { id: BranchId; locale: string; accent: string }) {
  const g = BRANCH_GUIDES[id];
  if (!g) return null;
  const t = locale === "en" ? g.en : g.tr;
  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc] w-full overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1300px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(22,47,93,0.18)]">
            <img src={g.image} alt={t.title.join(" ")} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#162f5d]/55 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 sm:left-auto sm:-right-6 sm:max-w-[300px] bg-white rounded-2xl shadow-xl border border-gray-100 p-5 flex items-center gap-4">
            <span className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white" style={{ backgroundColor: accent }}>
              <Stethoscope size={22} />
            </span>
            <p className="text-[#162f5d] font-black text-[15px] leading-tight">{t.badge}</p>
          </div>
        </div>

        <div className="lg:col-span-7 pt-6 lg:pt-0">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-[2px] w-12 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-widest uppercase text-sm">{t.eyebrow}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight leading-[1.1] mb-6">
            {t.title[0]} <span className="text-[#ecbb3f]">{t.title[1]}</span>
          </h2>
          <p className="text-gray-500 text-[17px] leading-[1.8] font-medium mb-10">{t.lead}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.items.map((it, i) => (
              <div key={it.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
                <span className="text-[13px] font-black tracking-widest" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[18px] font-black text-[#162f5d] mt-2 mb-2">{it.title}</h3>
                <p className="text-gray-500 text-[14px] leading-relaxed">{it.text}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 flex items-start gap-3 text-[13px] text-gray-500 leading-relaxed bg-white border border-gray-100 rounded-xl p-4">
            <Info size={18} className="shrink-0 text-[#ecbb3f] mt-0.5" />
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}
