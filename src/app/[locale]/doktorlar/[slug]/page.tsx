import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Stethoscope, FileText } from "lucide-react";
import Header from "@/components/demo/DemoHeader";
import Footer from "@/components/demo/DemoFooter";
import BranchIcon from "@/components/demo/BranchIcon";
import { Link } from "@/i18n/navigation";
import { getDoctor } from "@/data/doctors";
import { getBranches, branchHref } from "@/data/branches";
import { SOCIAL } from "@/data/social";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const d = getDoctor(slug);
  if (!d) return {};
  const l = locale === "en" ? "en" : "tr";
  return { title: `${d.name} | MegaGöz`, description: `${d.name} — ${d.title[l]}, MegaGöz ${locale === "en" ? "Medical Centre" : "Tıp Merkezi"}` };
}

export default async function DoctorDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();
  const en = locale === "en";
  const l = en ? "en" : "tr";
  const b = getBranches(locale).find((x) => x.id === doctor.branch)!;
  const specialties = doctor.specialties[l];

  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <section className="relative w-full bg-[#162f5d] pt-14 lg:pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#162f5d] via-[#0f2245] to-[#0a111a]" />
        <div className="relative container mx-auto px-4 sm:px-6 max-w-[1200px] flex flex-col lg:flex-row items-center lg:items-end gap-12">
          <div className="flex-1 order-2 lg:order-1 text-center lg:text-left">
            <Link href="/doktorlar" className="inline-flex items-center gap-2 text-[#ecbb3f] hover:text-white font-bold text-xs tracking-wider uppercase mb-8 transition-colors">
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <ArrowLeft size={16} />
              </span>
              {en ? "Back to Our Doctors" : "Doktorlarımıza Dön"}
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4 leading-tight">{doctor.name}</h1>
            <div className="text-[#ecbb3f] font-bold tracking-widest uppercase text-sm md:text-base mb-6">{doctor.title[l]}</div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link href={branchHref(b.id)} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-[#162f5d] text-sm font-black hover:bg-[#ecbb3f] transition-colors">
                <span style={{ color: b.accent }}><BranchIcon icon={b.icon} size={15} /></span> {b.name}
              </Link>
              {specialties.map((spec) => (
                <span key={spec} className="px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold">{spec}</span>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 relative w-60 md:w-72 aspect-[4/5] rounded-[28px] overflow-hidden border-[6px] border-white/10 shadow-2xl shrink-0 bg-[#0a111a]">
            <Image src={doctor.image} alt={doctor.name} fill priority sizes="300px" className="object-cover" style={{ objectPosition: doctor.focus }} />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 max-w-[1200px] py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          <div className="lg:w-2/3 space-y-8">
            {doctor.about && (
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#ecbb3f]/10 flex items-center justify-center text-[#ecbb3f]"><FileText size={24} /></div>
                  <h2 className="text-3xl font-black text-[#162f5d]">{en ? "About" : "Hakkında"}</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed font-medium">{doctor.about[l]}</p>
              </div>
            )}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#ecbb3f]/10 flex items-center justify-center text-[#ecbb3f]"><Stethoscope size={24} /></div>
                <h2 className="text-2xl md:text-3xl font-black text-[#162f5d]">{en ? "Department" : "Çalıştığı Birim"}</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed font-medium mb-6">
                {en
                  ? `${doctor.name} sees patients at the MegaGöz ${b.name} department. ${b.tagline}.`
                  : `${doctor.name}, MegaGöz ${b.name} biriminde hasta kabul etmektedir. ${b.tagline}.`}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={branchHref(b.id)} className="inline-flex items-center gap-2 text-[13px] font-black tracking-widest uppercase text-[#162f5d] hover:text-[#ecbb3f] transition-colors">
                  {en ? `${b.name} page` : `${b.name} sayfası`} <ArrowRight size={15} />
                </Link>
                {b.id === "goz" && (
                  <Link href="/tedaviler" className="inline-flex items-center gap-2 text-[13px] font-black tracking-widest uppercase text-[#162f5d] hover:text-[#ecbb3f] transition-colors">
                    {en ? "Eye treatments" : "Göz tedavileri"} <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="sticky top-40 space-y-6">
              <div className="bg-[#162f5d] rounded-3xl p-8 shadow-xl text-white">
                <h3 className="text-2xl font-black mb-4">{en ? "Book an Appointment" : "Randevu Alın"}</h3>
                <p className="text-gray-300 font-medium mb-8">
                  {en ? `Get in touch to book an examination with ${doctor.name}.` : `${doctor.name} ile muayene randevusu için hemen iletişime geçin.`}
                </p>
                <Link href={branchHref(b.id)} className="w-full bg-[#ecbb3f] text-[#162f5d] font-bold px-6 py-4 rounded-xl flex items-center justify-center uppercase tracking-wider text-sm hover:bg-white transition-all shadow-lg">
                  {en ? "Quick Appointment" : "Hızlı Randevu Al"}
                </Link>
                <a href="tel:4440320" className="mt-3 w-full border border-white/20 hover:border-white/50 text-white font-bold px-6 py-4 rounded-xl flex items-center justify-center tracking-wider text-sm transition-colors">
                  444 0 320
                </a>
              </div>
              <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-xl flex flex-col items-center">
                <h4 className="font-bold text-gray-500 mb-5 uppercase tracking-widest text-xs">{en ? "FOLLOW MEGAGÖZ" : "MEGAGÖZ'Ü TAKİP EDİN"}</h4>
                <div className="flex items-center gap-3">
                  <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 rounded-full bg-[#F1F5F9] text-[#162f5d] flex items-center justify-center hover:bg-[#ecbb3f] hover:text-white transition-colors">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                  </a>
                  <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-12 h-12 rounded-full bg-[#F1F5F9] text-[#162f5d] flex items-center justify-center hover:bg-[#ecbb3f] hover:text-white transition-colors">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></svg>
                  </a>
                  <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-12 h-12 rounded-full bg-[#F1F5F9] text-[#162f5d] flex items-center justify-center hover:bg-[#ecbb3f] hover:text-white transition-colors">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
