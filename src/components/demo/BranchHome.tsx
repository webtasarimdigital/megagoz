"use client";

import { motion, type Variants } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, MessageCircle, CalendarCheck, MapPin } from "lucide-react";
import type { Branch } from "@/data/branches";
import BranchIcon from "./BranchIcon";
import { TREATMENTS_DATA } from "@/data/treatments";
import { useLocale } from "next-intl";
import { dt } from "./demoText";
import { serviceHref, type ServiceBranchId } from "@/data/branches";

const useT = () => dt(useLocale());

const container: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item: Variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

/* ─────────── Branş hero'su: solda tipografi, sağda büyük görsel ─────────── */
export function BranchHero({ branch: b }: { branch: Branch }) {
  const T = useT();
  return (
    <section className="relative bg-[#0a111a] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#162f5d] via-[#0f2245] to-[#0a111a]" />
      <div className="absolute -right-40 top-0 w-[60%] h-full blur-[160px] rounded-full opacity-20 pointer-events-none" style={{ backgroundColor: b.accent }} />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border backdrop-blur-sm mb-6 text-[12px] sm:text-sm font-bold tracking-widest uppercase" style={{ color: b.accent, borderColor: `${b.accent}55`, backgroundColor: `${b.accent}1f` }}>
            <BranchIcon icon={b.icon} size={15} /> MegaGöz {b.shortName}
          </div>
          <h1 className="text-[40px] leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight mb-6">
            {b.heroTitle[0]}
            <br />
            <span className="text-[#ecbb3f]">{b.heroTitle[1]}</span>
          </h1>
          <p className="text-gray-300 text-[16px] md:text-lg leading-relaxed font-light max-w-xl mb-9">{b.heroText}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#randevu" className="flex items-center justify-center gap-2.5 bg-[#ecbb3f] hover:bg-[#d6a529] text-[#162f5d] font-black text-[13px] tracking-widest uppercase h-[54px] px-7 rounded-lg shadow-lg shadow-[#ecbb3f]/20 transition-colors">
              <CalendarCheck size={18} /> {T.freeConsultation}
            </a>
            <a href="https://wa.me/905057710320" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2.5 border border-white/20 hover:border-white/50 text-white font-bold text-[13px] tracking-widest uppercase h-[54px] px-7 rounded-lg transition-colors">
              <MessageCircle size={18} /> {T.askOnWhatsapp}
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="relative h-[320px] sm:h-[440px] lg:h-[560px] rounded-[28px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.45)] border border-white/10">
            <img src={b.image} alt={b.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a]/50 via-transparent to-transparent" />
          </div>
          {/* Yüzen bilgi kartı */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="absolute -bottom-6 left-4 sm:-left-6 bg-white rounded-2xl shadow-[0_25px_50px_rgba(0,0,0,0.25)] px-5 py-4 flex items-center gap-4 max-w-[300px]">
            <span className="w-12 h-12 rounded-xl bg-[#162f5d] text-[#ecbb3f] flex items-center justify-center shrink-0">
              <CheckCircle2 size={24} />
            </span>
            <div>
              <p className="text-[#162f5d] font-black text-[15px] leading-tight">{T.startsWithExam}</p>
              <p className="text-gray-500 text-[12px] font-medium mt-0.5">{T.personalPlan}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────── Branş tanıtımı ─────────── */
export function BranchIntro({ branch: b }: { branch: Branch }) {
  const T = useT();
  return (
    <section className="bg-white pt-24 lg:pt-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1300px] grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-24 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-[2px] w-8 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-widest text-sm uppercase">MegaGöz {b.shortName}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight leading-[1.1] mb-8">
            {b.intro.title[0]}
            <br />
            <span className="text-[#ecbb3f]">{b.intro.title[1]}</span>
          </h2>
          {b.intro.text.map((t) => (
            <p key={t} className="text-gray-500 text-[17px] leading-[1.8] font-medium mb-5">{t}</p>
          ))}
          <blockquote className="border-l-4 border-[#ecbb3f] pl-6 mt-8">
            <p className="text-[#162f5d] font-bold italic text-[19px] leading-relaxed">{b.id === "goz" ? T.introQuoteEye : T.introQuote(b.shortName.toLocaleLowerCase(T === dt("en") ? "en-US" : "tr-TR"))}</p>
          </blockquote>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }} className="relative">
          <div className="relative h-[380px] sm:h-[480px] rounded-[28px] overflow-hidden shadow-2xl">
            <img src={b.introImage} alt={b.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#162f5d]/40 to-transparent" />
          </div>
          {/* Hızlı bilgiler */}
          <div className="relative -mt-20 mx-4 sm:mx-8 grid grid-cols-2 bg-white rounded-2xl shadow-[0_25px_60px_rgba(22,47,93,0.15)] border border-gray-100 overflow-hidden">
            {b.intro.facts.map(([label, value], i) => (
              <div key={label} className={`p-5 sm:p-6 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""} border-gray-100`}>
                <p className="text-[11px] font-black tracking-[0.15em] text-gray-400 uppercase mb-1.5">{label}</p>
                <p className="text-[16px] sm:text-[18px] font-black text-[#162f5d]">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────── Hizmetler ─────────── */
type Card = { key: string; title: string; excerpt: string; href: any; chips: string[] };

/** Göz branşında öne çıkan 6 tedavi alanı (mevcut /tedaviler sayfalarına gider) */
const EYE_CARDS: { id: string; tr: string; en: string }[] = [
  { id: "katarakt", tr: "Zamanla matlaşan göz merceğinin temizlenmesi ve şeffaf, akıllı lens ile değiştirilmesi.", en: "Removing the clouded natural lens and replacing it with a clear smart lens." },
  { id: "lazer-tedavisi", tr: "Miyop, hipermetrop ve astigmatizmanın lazer yöntemleriyle düzeltilmesi.", en: "Correction of myopia, hyperopia and astigmatism with laser methods." },
  { id: "kontak-lens", tr: "Kişiye özel lens uyumu ve göz içi akıllı lens seçenekleri.", en: "Personalised lens fitting and intraocular smart lens options." },
  { id: "glokom-tedavisi", tr: "Göz tansiyonuna bağlı sinir hasarının erken teşhisi ve tedavisi.", en: "Early diagnosis and treatment of pressure-related optic nerve damage." },
  { id: "cocuk-goz-sagligi", tr: "Çocukluk çağı görme kusurları ve göz tembelliğinin erken tedavisi.", en: "Early treatment of childhood vision problems and lazy eye." },
  { id: "goz-kapagi-estetigi", tr: "Düşük veya torbalanmış göz kapaklarının estetik ve fonksiyonel düzeltilmesi.", en: "Aesthetic and functional correction of drooping or puffy eyelids." },
];

function useCards(b: Branch): Card[] {
  const locale = useLocale() as "tr" | "en";
  const T = dt(locale);
  if (b.id === "goz") {
    return EYE_CARDS.map((c) => {
      const cat = TREATMENTS_DATA.find((x) => x.id === c.id)!;
      return {
        key: c.id,
        title: cat.title[locale],
        excerpt: c[locale],
        href: { pathname: "/tedaviler/[category]", params: { category: cat.slug[locale] } },
        chips: [T.treatmentOptions(cat.items.length)],
      };
    });
  }
  return b.services.map((s) => ({
    key: s.slug,
    title: s.title,
    excerpt: s.excerpt,
    href: serviceHref(b.id as ServiceBranchId, s.slug),
    chips: [s.duration, `${T.recovery}: ${s.recovery}`],
  }));
}

export function BranchServices({ branch: b }: { branch: Branch }) {
  const T = useT();
  const cards = useCards(b);
  const [first, ...rest] = cards;
  return (
    <section className="bg-white pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="container mx-auto px-6 max-w-[1300px]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-8 bg-[#ecbb3f]" />
              <span className="text-[#ecbb3f] font-bold tracking-widest text-sm uppercase">{b.id === "goz" ? T.eyeTreatments : T.branchServices(b.shortName)}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight leading-[1.1]">
              {T.servicesHeading[0]} <span className="text-[#ecbb3f]">{T.servicesHeading[1]}</span>
              <br className="hidden md:block" /> {T.servicesHeading[2]}
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-500 font-medium leading-relaxed">{b.tagline}. {T.servicesNote}</p>
            {b.id === "goz" && (
              <Link href="/tedaviler" className="inline-flex items-center gap-2 mt-4 text-[13px] font-black tracking-widest uppercase text-[#162f5d] hover:text-[#ecbb3f] transition-colors">
                {T.allEyeTreatments} <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>

        <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* Öne çıkan hizmet — görselli büyük kart */}
          <motion.div variants={item} className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <Link href={first.href} className="group relative h-[380px] lg:h-full min-h-[380px] flex flex-col justify-end rounded-[24px] overflow-hidden bg-[#162f5d] shadow-2xl">
              <img src={b.servicesImage} alt={first.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a] via-[#0a111a]/60 to-transparent" />
              <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[#ecbb3f] text-[#162f5d] text-[10px] font-black tracking-widest uppercase">{T.mostPreferred}</span>
              <div className="relative p-7">
                <h3 className="text-3xl font-black text-white tracking-tight mb-2 group-hover:text-[#ecbb3f] transition-colors">{first.title}</h3>
                <p className="text-gray-300 text-[15px] leading-relaxed mb-5">{first.excerpt}</p>
                <div className="flex items-center gap-5 text-[12px] font-bold text-white/70 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#ecbb3f]" /> {first.chips[0]}</span>
                  <span className="flex items-center gap-1.5 text-[#ecbb3f]">{T.review} <ArrowRight size={14} /></span>
                </div>
              </div>
            </Link>
          </motion.div>

          {rest.map((s, i) => {
            // Tek kalan son kart boşluk bırakmasın diye tam genişlikte, yatay gösterilir
            const wide = rest.length % 2 === 1 && i === rest.length - 1;
            if (wide)
              return (
                <motion.div key={s.key} variants={item} className="md:col-span-2 lg:col-span-3">
                  <Link href={s.href} className="group relative overflow-hidden flex flex-col md:flex-row md:items-center gap-6 md:gap-10 rounded-[24px] bg-[#162f5d] p-7 md:p-9 hover:shadow-[0_20px_50px_rgba(22,47,93,0.25)] transition-all duration-300">
                    <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#ecbb3f]/10 blur-3xl" />
                    <span className="relative text-[56px] font-black leading-none text-transparent shrink-0" style={{ WebkitTextStroke: "1.5px #ecbb3f" }}>0{i + 2}</span>
                    <div className="relative flex-1">
                      <h3 className="text-2xl font-black text-white tracking-tight mb-2 group-hover:text-[#ecbb3f] transition-colors">{s.title}</h3>
                      <p className="text-gray-300 text-[15px] leading-relaxed max-w-2xl">{s.excerpt}</p>
                    </div>
                    <div className="relative flex flex-wrap items-center gap-2 text-[11px] font-bold text-white/80 uppercase tracking-wider">
                      {s.chips.map((c, ci) => (
                        <span key={c} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15">
                          {ci === 0 && <Clock size={12} className="text-[#ecbb3f]" />} {c}
                        </span>
                      ))}
                    </div>
                    <span className="relative w-12 h-12 rounded-full bg-[#ecbb3f] text-[#162f5d] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform" />
                    </span>
                  </Link>
                </motion.div>
              );
            return (
              <motion.div key={s.key} variants={item}>
                <Link href={s.href} className="group h-full min-h-[200px] flex flex-col justify-between rounded-[24px] bg-[#f8fafc] border border-gray-100 p-7 hover:bg-white hover:border-[#ecbb3f]/50 hover:shadow-[0_20px_50px_rgba(22,47,93,0.08)] transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-[13px] font-black tracking-[0.2em] text-gray-300">0{i + 2}</span>
                    <span className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#162f5d] flex items-center justify-center group-hover:bg-[#ecbb3f] group-hover:border-[#ecbb3f] transition-all">
                      <ArrowUpRight size={17} className="group-hover:rotate-45 transition-transform" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#162f5d] tracking-tight mb-2">{s.title}</h3>
                    <p className="text-gray-500 text-[14px] leading-relaxed mb-4">{s.excerpt}</p>
                    <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#162f5d]/70 uppercase tracking-wider">
                      {s.chips.map((c, ci) => (
                        <span key={c} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200">
                          {ci === 0 && <Clock size={12} className="text-[#ecbb3f]" />} {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────── Süreç + neden biz ─────────── */
export function BranchProcess({ branch: b }: { branch: Branch }) {
  const T = useT();
  return (
    <section className="relative bg-[#162f5d] py-20 lg:py-28 overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-[#ecbb3f]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="relative container mx-auto px-6 max-w-[1300px]">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-[2px] w-12 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-black tracking-widest uppercase text-sm">{T.treatmentProcess}</span>
            <div className="h-[2px] w-12 bg-[#ecbb3f]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">{T.processTitle[0]} <span className="text-[#ecbb3f]">{T.processTitle[1]}</span></h2>
        </div>
        <motion.ol variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {b.process.map((p, i) => (
            <motion.li key={p.title} variants={item} className="relative rounded-[24px] bg-white/[0.05] border border-white/10 p-7">
              <span className="block text-[56px] font-black leading-none text-transparent mb-5" style={{ WebkitTextStroke: "1.5px #ecbb3f" }}>0{i + 1}</span>
              <h3 className="text-xl font-black text-white mb-2">{p.title}</h3>
              <p className="text-gray-400 text-[14px] leading-relaxed">{p.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

export function BranchHighlights({ branch: b }: { branch: Branch }) {
  const T = useT();
  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1300px] grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        {/* Sol: gerçek bina fotoğrafı + branş görseli */}
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
          <div className="absolute -left-8 top-10 w-40 h-40 bg-[#ecbb3f]/20 rounded-full blur-3xl -z-10" />
          <div className="grid grid-cols-[0.82fr_1fr] gap-4 sm:gap-5 items-start">
            {/* Bina (dikey, orijinal oranında — küçük kaynak dosya bulanıklaşmasın diye geniş tutulmaz) */}
            <a
              href="https://maps.app.goo.gl/zCtCCuRQEpGYmEwx6"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[287/510] max-w-[290px] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5"
            >
              <img src="/images/megagoz-bina.webp" alt={T.buildingPhotoAlt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a111a]/90 via-[#0a111a]/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <p className="text-[10px] sm:text-[11px] font-black tracking-[0.2em] text-[#ecbb3f] uppercase mb-1">{T.ourCentre}</p>
                <p className="text-[13px] sm:text-[14px] font-bold leading-snug flex items-start gap-1.5">
                  <MapPin size={14} className="text-[#ecbb3f] shrink-0 mt-0.5" /> Gamsız Sk. No:3, Ümraniye
                </p>
              </div>
            </a>

            {/* Branş görseli (aşağı kaydırılmış, katmanlı görünüm) */}
            <div className="relative mt-14 sm:mt-20 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <img src={b.highlightsImage} alt={b.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162f5d]/60 via-transparent to-transparent" />
              <span className="absolute left-4 bottom-4 inline-flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-xl shadow-lg text-[12px] sm:text-[13px] font-black text-[#162f5d]">
                <span className="w-7 h-7 rounded-lg bg-[#162f5d] flex items-center justify-center" style={{ color: b.accent }}>
                  <BranchIcon icon={b.icon} size={15} />
                </span>
                {b.name}
              </span>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-[2px] w-8 bg-[#ecbb3f]" />
            <span className="text-[#ecbb3f] font-bold tracking-widest text-sm uppercase">{T.whyBranch(b.shortName)}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight leading-[1.1] mb-8">
            {T.assuranceTitle[0]} <br />
            <span className="text-[#ecbb3f]">{T.assuranceTitle[1]}</span>
          </h2>
          <ul className="space-y-4 mb-10">
            {b.highlights.map((h) => (
              <li key={h} className="flex items-start gap-4 text-[16px] text-gray-600 font-medium leading-relaxed">
                <CheckCircle2 size={22} className="text-[#ecbb3f] shrink-0 mt-0.5" /> {h}
              </li>
            ))}
          </ul>
          <a href="#randevu" className="group inline-flex items-center gap-4">
            <span className="w-14 h-14 bg-[#162f5d] rounded-full flex items-center justify-center text-[#ecbb3f] group-hover:scale-110 transition-transform shadow-lg">
              <ArrowRight size={24} />
            </span>
            <span className="text-[#162f5d] font-black tracking-widest text-[15px] uppercase">{T.freeConsultation}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
