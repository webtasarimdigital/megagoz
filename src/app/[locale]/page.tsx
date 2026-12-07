import DemoHeader from "@/components/demo/DemoHeader";
import DemoFooter from "@/components/demo/DemoFooter";
import BranchAppointmentForm from "@/components/demo/BranchAppointmentForm";
import FaqList from "@/components/demo/FaqList";
import BranchHeroSlider from "@/components/demo/BranchHeroSlider";
import { CorporateHero, BrandStory, SharedStandards, BranchExplorer, CallBand } from "@/components/demo/CorporateHome";
import { dt } from "@/components/demo/demoText";
import BlogSection from "@/components/BlogSection";
import InstagramSection from "@/components/InstagramSection";

// Kurum ana sayfası: dört branşın kapısı.
// (Eski göz ana sayfasının içeriği /goz sayfasına taşındı.)
export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const T = dt(locale);
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <DemoHeader />
      <BranchHeroSlider />
      <CorporateHero />
      <BrandStory />
      <BranchAppointmentForm source="Kurum Ana Sayfası Randevu Formu" title={T.corporateFormTitle} text={T.corporateFormText} />
      <SharedStandards />
      <BranchExplorer />
      <CallBand />
      <BlogSection locale={locale} tone="white" />
      <InstagramSection locale={locale} />
      <FaqList items={T.corporateFaq} title={T.corporateFaqTitle} text={T.corporateFaqText} tone="dark" />
      <DemoFooter />
    </main>
  );
}
