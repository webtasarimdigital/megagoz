"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import { VIDEOS, VIDEO_CATEGORIES, videoThumb, type Video, type VideoCategory } from "@/data/social";

type Props = {
  locale: string;
  /** Kategori sekmelerini göster (Videolar sayfası) */
  filters?: boolean;
  /** Gösterilecek en fazla video sayısı */
  limit?: number;
};

/**
 * YouTube videoları: önce yalnızca kapak görseli yüklenir, tıklanınca
 * video büyük pencerede (youtube-nocookie) oynatılır. Sayfa hızı korunur.
 */
export default function VideoGallery({ locale, filters = false, limit }: Props) {
  const l = locale === "en" ? "en" : "tr";
  const [cat, setCat] = useState<VideoCategory | "all">("all");
  const [open, setOpen] = useState<Video | null>(null);

  const list = VIDEOS.filter((v) => cat === "all" || v.category === cat).slice(0, limit);
  const catName = (id: VideoCategory) => VIDEO_CATEGORIES.find((c) => c.id === id)![l];

  return (
    <>
      {filters && (
        <div role="tablist" className="bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-10 flex gap-2 overflow-x-auto">
          {[{ id: "all" as const, name: l === "en" ? "All videos" : "Tüm videolar" }, ...VIDEO_CATEGORIES.map((c) => ({ id: c.id, name: c[l] }))].map((c) => {
            const on = cat === c.id;
            const count = c.id === "all" ? VIDEOS.length : VIDEOS.filter((v) => v.category === c.id).length;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={on}
                onClick={() => setCat(c.id)}
                className={`shrink-0 flex items-center gap-2 h-[48px] px-5 rounded-xl text-[14px] font-bold whitespace-nowrap transition-colors ${
                  on ? "bg-[#162f5d] text-white" : "text-[#162f5d] hover:bg-[#f4f6fa]"
                }`}
              >
                {c.name}
                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${on ? "bg-[#ecbb3f] text-[#162f5d]" : "bg-[#f4f6fa] text-gray-500"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {list.map((v) => (
          <button
            key={v.id}
            onClick={() => setOpen(v)}
            className="group text-left bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgba(31,49,63,0.14)] border border-gray-100 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative aspect-video bg-[#0a111a] overflow-hidden">
              {/* Shorts dikey olduğu için bulanık zemin + ortalanmış görsel */}
              {v.kind === "short" && (
                <img src={videoThumb(v.id)} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60" />
              )}
              <img
                src={videoThumb(v.id)}
                alt={v.title[l]}
                loading="lazy"
                className={`absolute inset-0 h-full transition-transform duration-700 group-hover:scale-105 ${v.kind === "short" ? "left-1/2 -translate-x-1/2 w-auto aspect-[9/16] object-cover" : "w-full object-cover"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a]/70 via-transparent to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-[#ecbb3f] text-[#162f5d] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play size={26} fill="currentColor" className="ml-1" />
                </span>
              </span>
              <span className="absolute top-3 left-3 bg-[#162f5d]/90 text-[#ecbb3f] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg">
                {v.kind === "short" ? "Shorts" : "Video"}
              </span>
            </div>
            <div className="p-6">
              <p className="text-[11px] font-black tracking-[0.15em] text-gray-400 uppercase mb-2">{catName(v.category)}</p>
              <h3 className="text-[18px] font-black text-[#162f5d] leading-snug group-hover:text-[#ecbb3f] transition-colors">{v.title[l]}</h3>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title[l]} className="fixed inset-0 z-[2000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} aria-label={l === "en" ? "Close" : "Kapat"} className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20">
            <X size={22} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${open.kind === "short" ? "h-[85vh] max-h-[860px] aspect-[9/16]" : "w-full max-w-[1100px] aspect-video"}`}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${open.id}?autoplay=1&rel=0&modestbranding=1`}
              title={open.title[l]}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
