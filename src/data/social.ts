// ─────────────────────────────────────────────────────────────
// Sosyal medya: hesap adresleri, YouTube videoları, Instagram paylaşımları.
// Yeni video/paylaşım eklemek için ilgili listenin BAŞINA yeni kayıt eklemek yeterli.
// ─────────────────────────────────────────────────────────────

import type { BranchId } from "./branches";

export const SOCIAL = {
  instagram: "https://www.instagram.com/megagoz/",
  youtube: "https://www.youtube.com/@Megag%C3%B6zT%C4%B1pMerkezi",
  facebook: "https://www.facebook.com/profile.php?id=61579553615596",
} as const;

/* ───────────── YouTube ───────────── */
export type VideoCategory = "katarakt-akilli-mercek" | "goz-hastaliklari" | "goz-kapagi";

export const VIDEO_CATEGORIES: { id: VideoCategory; branch: BranchId; tr: string; en: string }[] = [
  { id: "katarakt-akilli-mercek", branch: "goz", tr: "Katarakt & Akıllı Mercek", en: "Cataract & Smart Lenses" },
  { id: "goz-hastaliklari", branch: "goz", tr: "Göz Hastalıkları", en: "Eye Diseases" },
  { id: "goz-kapagi", branch: "goz", tr: "Göz Kapağı", en: "Eyelids" },
];

export type Video = {
  id: string;
  /** "video" = yatay YouTube videosu, "short" = dikey YouTube Shorts */
  kind: "video" | "short";
  category: VideoCategory;
  title: { tr: string; en: string };
};

export const VIDEOS: Video[] = [
  { id: "FZItoVzx0xw", kind: "video", category: "katarakt-akilli-mercek", title: { tr: "A'dan Z'ye Katarakt Tedavisi", en: "Cataract Treatment from A to Z" } },
  { id: "0RpP41xdSX8", kind: "video", category: "goz-hastaliklari", title: { tr: "Gözün Sessiz Hastalıkları: Glokom, Keratokonus ve Üveit", en: "Silent Eye Diseases: Glaucoma, Keratoconus and Uveitis" } },
  { id: "_b4lJDnubtw", kind: "video", category: "katarakt-akilli-mercek", title: { tr: "Akıllı Mercek Rehberi", en: "Smart Lens Guide" } },
  { id: "LfOmnT4OR-s", kind: "short", category: "katarakt-akilli-mercek", title: { tr: "Akıllı Mercek Ömür Boyu Kalıcı mı?", en: "Does a Smart Lens Last a Lifetime?" } },
  { id: "zuzospRRM_k", kind: "short", category: "katarakt-akilli-mercek", title: { tr: "40 Yaş Sonrası Yakını Görememe Neden Olur?", en: "Why Does Near Vision Fade After 40?" } },
  { id: "z7CyP3Zdriw", kind: "short", category: "goz-kapagi", title: { tr: "Göz Kapağı Düşüklüğü Ameliyatla Düzelir mi?", en: "Can Droopy Eyelids Be Corrected with Surgery?" } },
];

export const videoThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* ───────────── Instagram ─────────────
 * @megagoz hesabının güncel paylaşımları (en yeni üstte; sabitlenmiş
 * gönderiler dahil). Galeri sayfası ve ana sayfadaki Instagram bölümü
 * bu listeden beslenir.
 */
export const INSTAGRAM_POSTS: string[] = [
  "Df2DMqiNOJt",
  "Df2DKkLtBu1",
  "Df2DIZLNp-8",
  "DgpGEVUx1--",
  "Dgj6rukxYi5",
  "DghWIbujS_f",
  "DgffHodKmno",
  "DgcQoLINoGJ",
  "DgXWSAvt6z5",
  "DgMwxBHjY07",
  "DgCeb-MjSmg",
  "Df9j2MQN_m0",
  "Df7G-jDt_b4",
  "Df4ASgpjUHA",
  "Dfmkh43tpDF",
  "Dfj6B0AtyfY",
  "DfhVok-NzZo",
  "DfZuB3VtblN",
];
