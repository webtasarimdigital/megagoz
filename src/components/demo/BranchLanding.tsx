import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBranch, type BranchId } from "@/data/branches";
import DemoHeader from "./DemoHeader";
import DemoFooter from "./DemoFooter";
import BranchAppointmentForm from "./BranchAppointmentForm";
import OtherBranches from "./OtherBranches";
import FaqList from "./FaqList";
import { dt } from "./demoText";
import BranchSliderHero from "./BranchSliderHero";
import { BranchIntro, BranchServices, BranchProcess, BranchHighlights } from "./BranchHome";
import TechnologySection from "@/components/TechnologySection";
import BlogSection from "@/components/BlogSection";
import BranchGuide from "./BranchGuide";
import VideoSection from "@/components/VideoSection";

// Dört branş (Göz dahil) aynı şablonu kullanır: aynı site, farklı hizmet.
// Göz tedavi kartları mevcut /tedaviler/... adreslerine gider (URL'ler korunur).

export function branchMetadata(id: BranchId, locale: string): Metadata {
  const b = getBranch(id, locale);
  if (!b) return {};
  if (b.id === "goz") {
    // Eski ana sayfanın göz başlığı ve açıklaması bu sayfaya taşındı (arama görünürlüğü için)
    return locale === "en"
      ? {
          title: "Megagöz | Eye Health Centre, Ümraniye - Istanbul",
          description: "Megagöz in Ümraniye, Istanbul: cataract and smart lens surgery, laser eye treatments and all eye diseases with our expert ophthalmologists.",
        }
      : {
          title: "Megagöz | Göz Sağlığı Merkezi, Ümraniye - İstanbul",
          description: "İstanbul Ümraniye'deki güvenilir adresiniz Megagöz. Gelişmiş teknoloji lazer tedavileri, katarakt ve akıllı lens ameliyatları için tam donanımlı polikliniğimizde uzman hekim kadromuzla yanınızdayız.",
        };
  }
  return { title: `${b.name} | ${dt(locale).centreName}, Ümraniye - İstanbul`, description: b.heroText };
}

export default function BranchLanding({ id, locale }: { id: BranchId; locale: string }) {
  const T = dt(locale);
  const b = getBranch(id, locale);
  if (!b) notFound();
  const eye = b.id === "goz";

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <DemoHeader activeBranch={b.id} />
      <BranchSliderHero branch={b} />
      <BranchIntro branch={b} />
      <BranchServices branch={b} />
      <BranchProcess branch={b} />
      <BranchHighlights branch={b} />
      <BranchGuide id={b.id} locale={locale} accent={b.accent} />
      {/* Göz: mevcut ana sayfadaki "Lazer Parkuru" teknoloji bölümü */}
      {eye && <TechnologySection />}
      <BranchAppointmentForm defaultBranch={b.id} source={`${getBranch(id, "tr")!.name} Branşı Randevu Formu`} />
      {eye && <VideoSection locale={locale} />}
      <BlogSection locale={locale} branch={b.id} tone={eye ? "light" : "white"} />
      <FaqList items={b.faqs} eyebrow={`${b.shortName} · ${T.faqShort}`} title={T.faqTitle} text={T.branchFaqText(b.name)} />
      <OtherBranches current={b.id} />
      <DemoFooter />
    </main>
  );
}
