// ─────────────────────────────────────────────────────────────
// Hekim kadrosu — Doktorlarımız listesi ve hekim detay sayfaları buradan beslenir.
// Yeni hekim eklemek için listeye bir kayıt eklemek yeterli.
// ─────────────────────────────────────────────────────────────

import type { BranchId } from "./branches";

type L = { tr: string; en: string };

export type Doctor = {
  slug: string;
  name: string;
  title: L;
  branch: BranchId;
  image: string;
  /** Kartta yüzün kadrajda kalması için görsel odağı (CSS object-position) */
  focus?: string;
  specialties: { tr: string[]; en: string[] };
  about?: L;
};

export const DOCTORS: Doctor[] = [
  {
    slug: "osman-dursun",
    name: "Op. Dr. Osman Dursun",
    title: { tr: "Başhekim / Göz Hastalıkları Uzmanı", en: "Chief Physician / Ophthalmologist" },
    branch: "goz",
    image: "/images/dr-osman-dursun.webp",
    focus: "50% 18%",
    specialties: { tr: ["Katarakt (Akıllı Lens)", "Excimer Lazer"], en: ["Cataract (Smart Lens)", "Excimer Laser"] },
  },
  {
    slug: "esra-bulut-kizilay",
    name: "Op. Dr. Esra Bulut Kızılay",
    title: { tr: "Göz Hastalıkları Uzmanı", en: "Ophthalmologist" },
    branch: "goz",
    image: "/images/dr-esra-bulut-kizilay.webp",
    focus: "50% 20%",
    specialties: { tr: [], en: [] },
  },
];

export const getDoctor = (slug: string) => DOCTORS.find((d) => d.slug === slug);
