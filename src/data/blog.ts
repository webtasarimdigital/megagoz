// ─────────────────────────────────────────────────────────────
// Blog yazıları — tek kaynak.
// Blog listesi, blog detay, ana sayfa ve branş sayfalarındaki blog
// bölümleri buradan beslenir. Her yazı bir branşa (kategoriye) bağlıdır.
// TR ve EN yazılar aynı "id" ile eşleşir (dil değiştirirken adres çevirisi).
// Tıbbi içerikler genel bilgilendirme amaçlıdır; hekim onayından geçmelidir.
// ─────────────────────────────────────────────────────────────

import type { BranchId } from "./branches";
import { BLOG_SLUGS } from "./blogSlugs";

type RawPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
};

export type BlogPost = RawPost & {
  branch: BranchId;
  /** Sıralama için ISO tarih */
  isoDate: string;
};

export type BlogLocale = "tr" | "en";

/* ═════════════════════════════ GÖZ ═════════════════════════════ */
const EYE_TR: RawPost[] = [
    {
      id: 1,
      title: "Lazer Göz Ameliyatı (Göz Çizdirme) Nedir?",
      slug: "lazer-goz-ameliyati-nedir",
      excerpt: "Miyop, hipermetrop ve astigmatizmanın saniyeler içinde tedavi edildiği modern lazer operasyonları hakkında tüm detaylar.",
      content: `
        <p>Lazer göz ameliyatı, halk arasındaki yaygın adıyla "göz çizdirme" operasyonu, tıp dünyasındaki adıyla refraktif cerrahi, miyop, hipermetrop ve astigmat gibi kırma kusurlarını kalıcı olarak düzeltmek amacıyla uygulanan son derece güvenli ve teknolojik bir işlemdir.</p>
        <br/>
        <h3>Lazer Göz Ameliyatı Nasıl Uygulanır?</h3>
        <p>Gelişen tıp teknolojisi sayesinde lazer işlemleri artık saniyeler içinde, tamamen ağrısız ve bıçaksız yöntemlerle tamamlanmaktadır. Korneanın (gözün en önündeki saydam tabaka) yeniden şekillendirilmesi esasına dayanan bu tedaviler, hastanın göz yapısına, kornea kalınlığına ve göz numarasına göre özel olarak seçilir. En yaygın kullanılan teknikler şunlardır:</p>
        <ul>
          <li><strong>No-Touch (Göze Dokunulmadan):</strong> Göze herhangi bir cihaz teması olmadan, lazer ışınlarının uzaktan korneayı şekillendirmesi prensibine dayanır. İnce kornealı hastalarda oldukça güvenlidir.</li>
          <li><strong>Femto-LASIK:</strong> Bıçaksız lazer olarak da bilinir. Kapakçık (flep) oluşturma işlemi tamamen bilgisayar kontrollü femtosaniye lazer ile yapılır ve ardından kırma kusuru excimer lazer ile düzeltilir. İyileşme süreci birkaç saat ile sınırlıdır.</li>
          <li><strong>SMILE Lazer:</strong> Lens extraksiyonu tekniğiyle, kapakçık oluşturulmadan kornea içinden mercek şeklinde bir doku parçasının lazerle ayrılıp küçük bir kesiden çıkarılmasıdır. Sporcular ve darbe riski taşıyan meslek grupları için idealdir.</li>
        </ul>
        <br/>
        <h3>Avantajları Nelerdir? Neden Lazer Olmalıyım?</h3>
        <ul>
          <li><strong>Hızlı İyileşme:</strong> İşlemden hemen sonra görüşte belirgin bir netleşme başlar. LASIK ve SMILE tekniklerinde hastalar ertesi gün işlerine ve günlük yaşamlarına dönebilir.</li>
          <li><strong>Ağrısız Süreç:</strong> Sadece anestezik (uyuşturucu) göz damlası kullanılarak yapıldığından herhangi bir ağrı, sızı veya iğne hissi yaşanmaz.</li>
          <li><strong>Kalıcı Çözüm:</strong> Gözlük ve kontakt lens bağımlılığından ömür boyu kurtulma imkanı sunar. Kontakt lens kullanımından doğabilecek enfeksiyon risklerini ortadan kaldırır.</li>
          <li><strong>Uzun Vadeli Ekonomik Katkı:</strong> Her yıl değişen gözlük camları, çerçeveler ve lens solüsyonlarına harcanan ömür boyu maliyetler düşünüldüğünde, lazer tedavisi tek seferlik ve çok daha mantıklı bir yatırımdır.</li>
        </ul>
        <br/>
        <p>Uzman hekimlerimiz tarafından 3 boyutlu topografi cihazlarıyla yapılacak detaylı bir göz taraması sonrasında, gözünüzün lazer cerrahisine uygun olup olmadığı kesin olarak belirlenmektedir. Gözlüklerinizden kurtulmak ve özgürce spora, denize girmek, sabah uyandığınızda dünyayı net görmek için kliniğimizden detaylı randevu alabilirsiniz.</p>
      `,
      date: "14 Nisan 2026",
      image: "/images/blog_laser_eye.webp"
    },
    {
      id: 2,
      title: "Göz Rengi Değiştirmek Mümkün Mü?",
      slug: "goz-rengi-degistirme",
      excerpt: "Keratopigmentasyon ve lazer gibi yöntemlerle göz rengi değişimi tıp dünyasında nasıl uygulanıyor?",
      content: "<p>Göz rengi estetiği, son yıllarda tıp dünyasının en çok merak edilen konularından biridir. Kliniğimizde, hastalarımızın güvenliğini ön planda tutan en yenilikçi yöntemler özenle değerlendirilmektedir.</p><br/><h3>Uygulanan Teknolojiler</h3><p>Keratopigmentasyon (korneaya mikroskobik kanallar açılarak biyo-uyumlu biyolojik renk pigmenti enjeksiyonu) ve lazerle melanin pigmenti silme gibi yöntemlerin her birinin kendi içinde avantajları ve riskleri bulunmaktadır. Örneğin keratopigmentasyon ameliyatında korneanın içine femtosaniye lazer ile bir tünel açılır ve bu tünele seçilen renkte boya verilir.</p><br/><p>Bu operasyonların mutlaka deneyimli kornea cerrahları tarafından, steril ameliyathane şartlarında ve çok detaylı bir topografi ile göz tansiyonu muayenesi sonrasında uygulanması şarttır. Her hastanın göz anatomisi estetik cerrahiye uygunluk göstermeyebilir.</p>",
      date: "10 Nisan 2026",
      image: "/images/megagoz-katarakt-tedavisi.webp"
    },
    {
      id: 3,
      title: "Çocuklarda Göz Sağlığının Önemi ve Miyopi Salgını",
      slug: "cocuklarda-goz-sagligi",
      excerpt: "Göz tembelliği ve şaşılık gibi problemlerin erken teşhisi, çocuğunuzun gelecekteki eğitim hayatını ve görüş kalitesini belirler.",
      content: `
        <p>Çocukluk çağındaki görme gelişimi büyük oranda 0-7 yaş arasında tamamlanmaktadır. Beyin bu yaşlarda görmeyi öğrenir. Bu kritik dönemde tespit edilemeyen minik göz bozuklukları (hipermetrop, miyop, astigmat) veya odaklanma sorunları kalıcı <strong>göz tembelliğine (ambliyopi)</strong> yol açabilir. Göz tembelliği 10 yaşından sonra tedavisi neredeyse imkansız hale gelen ciddi bir sendromdur.</p>
        <br/>
        <h3>Tablet ve Telefon Bağımlılığı: Dijital Miyopi Salgını</h3>
        <p>Günümüzde çocukların zamanlarının büyük bir çoğunluğunu tablet, telefon ve bilgisayar ekranlarına çok yakından bakarak geçirmesi, tıp dünyasında "Miyopi Salgını" (Pseudomyopia) olarak adlandırılan yalancı miyopu tetiklemektedir. Göz içi kaslarının sürekli yakına odaklanmaktan kaynaklı spazm geçirmesi, ilerleyen yaşlarda kalıcı miyop hastalıklarına dönüşmektedir.</p>
        <br/>
        <h3>20-20-20 Kuralını Unutmayın</h3>
        <p>Çocukların ekran başında geçirdiği vakitleri sınırlandırmak ve gözleri dinlendirmek için 20-20-20 kuralı altın değerindedir: Her 20 dakikada bir, 20 saniye boyunca, 20 fit (yaklaşık 6 metre) uzağa odaklanmak göz kaslarını rahatlatır.</p>
        <br/>
        <h3>Ne Zaman Muayene Olunmalı?</h3>
        <ul>
          <li>Doğumdan hemen sonra (Özellikle prematüre bebeklerde ROP muayenesi)</li>
          <li>1 yaşında tam kapsamlı ilk tarama</li>
          <li>3 ve 5 yaşlarında görme keskinliği muayenesi</li>
          <li>İlkokula başlamadan hemen önce</li>
        </ul>
        <p>Hiçbir şikayeti olmasa bile çocukların düzenli olarak uzman bir pediatrik göz hekimi tarafından muayene edilmesi ebeveynlerin en temel görevlerinden biridir.</p>
      `,
      date: "05 Nisan 2026",
      image: "/images/blog_child_eye.webp"
    },
    {
      id: 4,
      title: "Katarakt Belirtileri ve Modern Tedavisi",
      slug: "katarakt-belirtileri-ve-tedavisi",
      excerpt: "Yaşa bağlı görme kayıplarının en sık nedeni olan kataraktın dikişsiz fako cerrahisi ile çok kısa sürede tedavisi.",
      content: "<p>Katarakt, gözün içinde bulunan ve görmemizi sağlayan doğal merceğin zamanla saydamlığını kaybederek buzlu cam arkasından bakıyormuş hissiyatı yaratmasıdır. Yaşlılık en sık görülen neden olsa da, travma, yoğun ultraviyole ışık ve diyabetik rahatsızlıklar da süreci hızlandırabilir.</p><br/><p>Kataraktın ilaçla veya gözlükle geçici bir tedavisi yoktur, tek ve kesin çözüm cerrahidir. Kliniğimizde uyguladığımız yüksek teknoloji FAKO (Fakoemülsifikasyon) yöntemi ile iğnesiz, dikişsiz ve ağrısız bir cerrahi sunulmaktadır. Operasyon ortalama 10 dakika sürer. Hastaların göz içine yerleştirilen <strong>premium göz içi mercekler</strong> sayesinde katarakttan kurtulmakla kalınmaz, aynı zamanda astigmat, miyop gibi diğer göz kırma problemleri de sıfırlanabilmektedir.</p>",
      date: "28 Mart 2026",
      image: "/images/megagoz-tedavi-sonrasi.webp"
    },
    {
      id: 5,
      title: "Kuru Göz Sendromu Nasıl Geçer?",
      slug: "kuru-goz-sendromu",
      excerpt: "Bilgisayar başında uzun saatler harcayanların kabusu kuru göz için alınabilecek pratik önlemler ve damla tedavileri.",
      content: "<p>Kuru göz hastalığı, gözyaşının yeterli miktarda üretilmemesi veya içeriğinin buharlaşmayı engelleyemeyecek kadar bozulması sonucunda batma, yanma, kum kaçmış hissi ve ani bulanıklaşmalar ile kendini gösterir.</p><br/><p>Özellikle klimalı ortamlar, ofis çalışanları ve ekran karşısında odaklanarak saatlerini geçirenler büyük risk altındadır. Suni gözyaşı damlaları geçici rahatlama sağlasa da kliniğimizde özel tetkik cihazlarıyla gözyaşı kaliteniz ve Meibomius bezlerinizin çalışma kapasitesi ölçülmekte, tıkalı kanalları açmaya yönelik <strong>IPL Lazer Tedavisi</strong> veya punktum tıkaçları gibi en yeni medikal protokoller uygulanarak kök çözümler sağlanmaktadır.</p>",
      date: "20 Mart 2026",
      image: "/images/slide2.webp"
    },
    {
      id: 6,
      title: "Akıllı Lens (Göz İçi Mercek) Kimlere Uygulanır?",
      slug: "akilli-lens-tedavisi",
      excerpt: "Yakından uzağa tüm mesafelerde pırıl pırıl bir görüş sağlayan trifokal (akıllı) mercek cerrahisinin avantajları ve uygunluk şartları.",
      content: `
        <p>Halk arasında Akıllı Lens olarak bilinen Trifokal (Üç Odaklı) Mercekler, genellikle katarakt ameliyatı sırasında matlaşmış göz merceğinin yerine yerleştirilen yapay teknolojik lenslerdir. Günümüzde sadece katarakt hastalarına değil, yüksek miyop, hipermetrop ve presbiyopi (yaşa bağlı yakını görememe) sorunu olan 40 yaş üstü bireylere de "Saydam Lens Değişimi" adıyla uygulanmaktadır.</p>
        <br/>
        <h3>Gözlüksüz Bir Hayatın Kapıları Açılıyor</h3>
        <p>Akıllı lenslerin en büyük özelliği tek bir odak noktasına değil; aynı anda uzağa (araba kullanırken, sinemada), orta mesafeye (bilgisayar kullanırken, mutfakta çalışırken) ve yakına (kitap okurken, telefona bakarken) odaklanma sağlayabilmeleridir. Bu sayede hasta, günlük yaşantısındaki işlemlerin %90'ından fazlasını hiçbir gözlük desteği olmadan rahatça tamamlar.</p>
        <br/>
        <h3>Kimler İçin Uygun Değildir?</h3>
        <p>Akıllı lens her göz için uygun bir tedavi değildir. Aşağıdaki durumlara sahip hastalarımızda farklı tek odaklı veya EDOF (uzatılmış odaklı) lens alternatifleri değerlendirilmelidir:</p>
        <ul>
          <li>İleri derece sarı nokta hastalığı (Makula dejenerasyonu) bulunanlar.</li>
          <li>Göz tansiyonu (Glokom) ve buna bağlı optik sinir hasarı yaşayanlar.</li>
          <li>Çok düzensiz ve asimetrik kornea yapısına sahip olan keratokonus hastaları.</li>
          <li>Sürekli karanlık ortamlarda ve gece uzun yol şoförlüğü yapan meslek grupları (Işık yansımaları ihtimaline karşı).</li>
        </ul>
        <br/>
        <p>Hayat kalitenizi baştan aşağı değiştirecek olan bu operasyondan önce, kliniğimizde dünyanın en gelişmiş ölçüm cihazlarıyla göz topografiniz, endotel sayımınız ve optik biyometrileriniz detaylı bir şekilde analiz edilir. Uzman cerrahlarımız size göz yapınız için en kusursuz lens türünü önerecektir.</p>
      `,
      date: "15 Mart 2026",
      image: "/images/blog_smart_lens.webp"
    }
  ];

const EYE_EN: RawPost[] = [
    {
       id: 1,
       title: "What is Laser Eye Surgery?",
       slug: "what-is-laser-eye-surgery",
       excerpt: "All the details about modern laser operations treating myopia, hypermetropia, and astigmatism in seconds.",
       content: `
         <p>Laser eye surgery, widely known as "eye scratching" among the public and refractive surgery in the medical world, is a highly safe and technological procedure applied to permanently correct refractive errors such as myopia, hypermetropia, and astigmatism.</p>
         <br/>
         <h3>How is Laser Eye Surgery Applied?</h3>
         <p>Thanks to developing medical technology, laser procedures are now completed in seconds using entirely painless and bladeless methods. These treatments, which are based on reshaping the cornea (the transparent layer at the very front of the eye), are specifically chosen according to the patient's eye structure, corneal thickness, and eye prescription. The most commonly used techniques are:</p>
         <ul>
           <li><strong>No-Touch:</strong> Based on the principle of reshaping the cornea remotely with laser beams without any device contact touching the eye. It is very safe for patients with thin corneas.</li>
           <li><strong>Femto-LASIK:</strong> Also known as bladeless laser. The flap creation process is entirely computer-controlled with a femtosecond laser, and then the refractive error is corrected with an excimer laser. The healing process is limited to a few hours.</li>
           <li><strong>SMILE Laser:</strong> With the lens extraction technique, a lens-shaped piece of tissue is separated from the cornea with a laser and removed through a tiny incision without creating a flap. Ideal for athletes and occupational groups at risk of impact.</li>
         </ul>
         <br/>
         <h3>What are the Advantages? Why Should I Have Laser?</h3>
         <ul>
           <li><strong>Quick Recovery:</strong> A significant clearing in vision begins immediately after the procedure. In LASIK and SMILE techniques, patients can return to their daily lives the very next day.</li>
           <li><strong>Painless Process:</strong> Since it is performed using only anesthetic eye drops, no pain, ache, or needle sensation is experienced.</li>
           <li><strong>Permanent Solution:</strong> Offers the opportunity to get rid of glasses and contact lens dependence for a lifetime. It eliminates infection risks that may arise from contact lens use.</li>
           <li><strong>Long-Term Economic Contribution:</strong> Considering the lifetime costs spent on changing eyeglass lenses, frames, and lens solutions every year, laser treatment is a one-time and much more logical investment.</li>
         </ul>
         <br/>
         <p>After a detailed eye scan to be performed by our expert physicians with 3D topography devices, whether your eye is suitable for laser surgery is definitively determined. You can book a detailed appointment at our clinic to get rid of your glasses, engage in sports freely, swim, and see the world clearly when you wake up in the morning.</p>
       `,
       date: "April 14, 2026",
       image: "/images/blog_laser_eye.webp"
    },
    {
      id: 2,
      title: "Is It Possible to Change Eye Color?",
      slug: "eye-color-change",
      excerpt: "How eye color change with methods like keratopigmentation and lasers is strictly applied in the medical world.",
      content: "<p>Eye color aesthetics is one of the most curious topics in the medical world recently. At our clinic, the most innovative methods prioritizing patient safety are carefully evaluated.</p><br/><h3>Applied Technologies</h3><p>Each method, such as keratopigmentation (injecting bio-compatible biological color pigment by opening microscopic channels in the cornea) and wiping melanin pigment with laser, has its own advantages and risks. For example, in keratopigmentation surgery, a tunnel is opened into the cornea with a femtosecond laser, and dye in the selected color is given into this tunnel.</p><br/><p>These procedures must absolutely be performed by experienced corneal surgeons, under sterile operating room conditions, and after a highly detailed topography and intraocular pressure examination. Not every patient's eye anatomy may be suitable for aesthetic surgery.</p>",
      date: "April 10, 2026",
      image: "/images/megagoz-katarakt-tedavisi.webp"
    },
    {
      id: 3,
      title: "Importance of Eye Health in Children",
      slug: "eye-health-in-children",
      excerpt: "Early diagnosis of problems like lazy eye and strabismus determines your child's future educational life.",
      content: `
        <p>Vision development in childhood is largely completed between the ages of 0-7. The brain learns to see at these ages. Minor refractive errors (hypermetropia, myopia, astigmatism) or focusing problems that cannot be detected during this critical period can lead to permanent <strong>lazy eye (amblyopia)</strong>. Lazy eye is a serious syndrome that becomes almost impossible to treat after the age of 10.</p>
        <br/>
        <h3>Tablet and Phone Addiction: The Digital Myopia Epidemic</h3>
        <p>Today, the fact that children spend a large majority of their time looking very closely at tablet, phone, and computer screens triggers pseudo-myopia, termed the "Myopia Epidemic" in the medical world. Spasms of intraocular muscles caused by constantly focusing near convert into permanent myopia diseases in advanced ages.</p>
        <br/>
        <h3>Don't Forget the 20-20-20 Rule</h3>
        <p>To limit the time children spend looking at screens and rest their eyes, the 20-20-20 rule is golden: Every 20 minutes, for 20 seconds, focusing on an object 20 feet (about 6 meters) away relaxes the eye muscles.</p>
        <br/>
        <h3>When Should an Examination Be Done?</h3>
        <ul>
          <li>Immediately after birth (ROP examination especially for premature babies)</li>
          <li>First comprehensive screening at age 1</li>
          <li>Visual acuity examination at ages 3 and 5</li>
          <li>Just before starting primary school</li>
        </ul>
        <p>Even if there are no complaints, regular examination of children by an expert pediatric ophthalmologist is one of the most fundamental duties of parents.</p>
      `,
      date: "April 05, 2026",
      image: "/images/blog_child_eye.webp"
    },
    {
      id: 4,
      title: "Cataract Symptoms and Modern Treatment",
      slug: "cataract-symptoms-and-treatment",
      excerpt: "The most frequent cause of age-related vision loss, treated in a very short time with seamless phaco surgery.",
      content: "<p>Cataract is the condition where the natural lens inside the eye, which allows us to see, loses its transparency over time, creating a feeling of looking through frosted glass. Although aging is the most common cause, trauma, intense ultraviolet light, and diabetic disorders can also accelerate the process.</p><br/><p>There is no temporary treatment for cataract with medication or glasses; the only and definitive solution is surgery. With the high-tech PHACO (Phacoemulsification) method applied in our clinic, a needle-free, seamless, and painless surgery is offered. The operation takes an average of 10 minutes. Thanks to the <strong>premium intraocular lenses</strong> placed inside the patient's eyes, not only is the cataract cured, but other refractive errors such as astigmatism and myopia can also be reduced to zero.</p>",
      date: "March 28, 2026",
      image: "/images/megagoz-tedavi-sonrasi.webp"
    },
    {
      id: 5,
      title: "How to Cure Dry Eye Syndrome?",
      slug: "how-to-cure-dry-eye",
      excerpt: "Practical measures and drop treatments that can be taken for dry eye, the persistent nightmare of heavy computer users.",
      content: "<p>Dry eye disease manifests itself with stinging, burning, a feeling of sand in the eye, and sudden blurring as a result of insufficient tear production or the deterioration of its content to the point where it cannot prevent evaporation.</p><br/><p>Especially air-conditioned environments, office workers, and those who spend their hours focusing in front of screens are under great risk. Artificial tear drops provide temporary relief, but in our clinic, your tear quality and the working capacity of your Meibomian glands are measured with special diagnostic devices. Radical solutions are provided by applying the newest medical protocols such as <strong>IPL Laser Treatment</strong> or punctal plugs aimed at unblocking obstructed ducts.</p>",
      date: "March 20, 2026",
      image: "/images/slide2.webp"
    },
    {
      id: 6,
      title: "Who Is Eligible for Smart Lenses?",
      slug: "who-is-eligible-for-smart-lenses",
      excerpt: "Advantages and eligibility conditions of trifocal (smart) intraocular lens surgery providing sparkling vision at all distances.",
      content: `
        <p>Trifocal Lenses, publicly known as Smart Lenses, are typically artificial technological lenses placed in lieu of the opaque eye lens during cataract surgery. Today, they are applied not only to cataract patients but also to individuals over the age of 40 experiencing high myopia, hypermetropia, and presbyopia (age-related inability to see near) under the name of "Clear Lens Exchange".</p>
        <br/>
        <h3>Opening the Doors to a Glasses-Free Life</h3>
        <p>The greatest feature of smart lenses is that they provide focus not just at a single focal point, but simultaneously far (while driving, at the cinema), intermediate (while using a computer, working in the kitchen), and near (while reading a book, looking at a phone). Through this, the patient can easily complete over 90% of the tasks in their daily life without any glasses support.</p>
        <br/>
        <h3>Who Is It Not Suitable For?</h3>
        <p>A smart lens is not a suitable treatment for every eye. Different monofocal or EDOF (extended depth of focus) lens alternatives should be evaluated in our patients under the following conditions:</p>
        <ul>
          <li>Those with advanced macular degeneration.</li>
          <li>Those experiencing glaucoma (eye pressure) and associated optic nerve damage.</li>
          <li>Keratoconus patients possessing a very irregular and asymmetric corneal structure.</li>
          <li>Occupational groups such as long-haul truck drivers who constantly work in dark environments and at night (against the possibility of light reflections).</li>
        </ul>
        <br/>
        <p>Prior to this operation, which will radically transform your quality of life from top to bottom, your eye topography, endothelial cell count, and optical biometrics are scrutinized in detail with the world's most advanced measurement devices in our clinic. Our expert surgeons will recommend the most flawless lens type for your eye structure.</p>
      `,
      date: "March 15, 2026",
      image: "/images/blog_smart_lens.webp"
    }
  ];

const EYE_DATES: Record<number, string> = {
  1: "2026-04-14",
  2: "2026-04-10",
  3: "2026-04-05",
  4: "2026-03-28",
  5: "2026-03-20",
  6: "2026-03-15",
};

/* ═════════════════════ MEDİKAL ESTETİK · SAÇ EKİMİ · DİŞ ═════════════════════ */
type NewPost = {
  id: number;
  branch: Exclude<BranchId, "goz">;
  isoDate: string;
  image: string;
  tr: Omit<RawPost, "id" | "image">;
  en: Omit<RawPost, "id" | "image">;
};

const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const NEW_POSTS: NewPost[] = [
  {
    id: 101,
    branch: "medikal-estetik",
    isoDate: "2026-12-02",
    image: u("photo-1512290923902-8a9f81dc236c"),
    tr: {
      title: "Botoks Hakkında En Çok Merak Edilenler",
      slug: "botoks-hakkinda-merak-edilenler",
      date: "2 Aralık 2026",
      excerpt: "Botoks nasıl etki eder, ne kadar sürer, kimlere uygulanmaz? Uygulama öncesinde bilmeniz gerekenleri derledik.",
      content: `
        <p>Botoks (botulinum toksini), mimik kaslarının kasılmasını geçici olarak azaltarak alın, kaş arası ve göz çevresindeki dinamik çizgileri yumuşatan, cerrahi olmayan bir medikal estetik uygulamasıdır. Doğru dozda ve doğru noktalara yapıldığında amaç “donuk” bir yüz değil, dinlenmiş ve doğal bir ifadedir.</p>
        <h3>Uygulama nasıl yapılır?</h3>
        <p>İşlem öncesinde hekiminiz yüz hatlarınızı ve mimiklerinizi değerlendirir, uygulama noktalarını ve dozu kişiye özel belirler. Çok ince iğnelerle yapılan uygulama genellikle 15–20 dakika sürer ve çoğu kişi aynı gün günlük hayatına döner.</p>
        <h3>Etkisi ne zaman başlar, ne kadar sürer?</h3>
        <p>Etki genellikle 3–5 gün içinde başlar, yaklaşık 2. haftada belirginleşir. Kalıcılık kişiden kişiye değişmekle birlikte çoğunlukla 4–6 ay arasındadır. İkinci haftadaki kontrol muayenesinde gerekirse küçük düzeltmeler yapılır.</p>
        <h3>Uygulama sonrası nelere dikkat edilmeli?</h3>
        <ul>
          <li>İlk 4 saat boyunca yüzüstü yatılmamalı ve uygulama bölgesine masaj yapılmamalıdır.</li>
          <li>İlk 24 saat yoğun spor, sauna ve hamamdan kaçınılmalıdır.</li>
          <li>Hafif kızarıklık veya küçük morluklar olabilir; genellikle birkaç gün içinde geçer.</li>
        </ul>
        <h3>Kimlere uygulanmaz?</h3>
        <p>Hamilelik ve emzirme döneminde, bazı kas-sinir hastalıklarında ve uygulama bölgesinde aktif enfeksiyon varlığında botoks uygulanmaz. Kullandığınız ilaçları ve sağlık geçmişinizi muayenede mutlaka paylaşmalısınız.</p>
        <p>MegaGöz Medikal Estetik biriminde her uygulama, hekim muayenesi ve kişiye özel planlama ile başlar.</p>
      `,
    },
    en: {
      title: "Botox: Your Most Common Questions Answered",
      slug: "botox-frequently-asked-questions",
      date: "December 2, 2026",
      excerpt: "How does Botox work, how long does it last and who should avoid it? Everything to know before your appointment.",
      content: `
        <p>Botox (botulinum toxin) is a non-surgical medical aesthetic treatment that temporarily relaxes the muscles of facial expression, softening dynamic lines on the forehead, between the brows and around the eyes. Applied in the right dose and at the right points, the goal is not a “frozen” look but a rested, natural expression.</p>
        <h3>How is it done?</h3>
        <p>Your doctor first assesses your facial features and expressions, then plans the injection points and dose individually. Performed with very fine needles, the treatment usually takes 15–20 minutes and most people return to daily life the same day.</p>
        <h3>When does it work and how long does it last?</h3>
        <p>The effect usually starts within 3–5 days and becomes clear around the second week. Duration varies from person to person but is typically 4–6 months. Minor touch-ups can be made at the two-week follow-up if needed.</p>
        <h3>Aftercare</h3>
        <ul>
          <li>Do not lie face down or massage the treated area for the first 4 hours.</li>
          <li>Avoid intense exercise, sauna and Turkish bath for the first 24 hours.</li>
          <li>Mild redness or small bruises may occur and usually fade within a few days.</li>
        </ul>
        <h3>Who should not have Botox?</h3>
        <p>Botox is not applied during pregnancy and breastfeeding, in certain neuromuscular conditions, or when there is an active infection in the treatment area. Please share your medications and medical history at your consultation.</p>
        <p>At MegaGöz Medical Aesthetics, every treatment starts with a doctor’s consultation and a personal plan.</p>
      `,
    },
  },
  {
    id: 102,
    branch: "dis",
    isoDate: "2026-11-27",
    image: u("photo-1593022356769-11f762e25ed9"),
    tr: {
      title: "İmplant Tedavisi Adım Adım: Muayeneden Kalıcı Dişe",
      slug: "implant-tedavisi-adim-adim",
      date: "27 Kasım 2026",
      excerpt: "Eksik dişlerin yerine konan implant tedavisi hangi aşamalardan oluşur, süreç ne kadar sürer? Merak edilenleri anlattık.",
      content: `
        <p>Dental implant, eksik dişin kökünün yerine çene kemiğine yerleştirilen titanyum bir vidadır. Kemikle kaynaştıktan sonra üzerine yapılan kron (diş) ile hem çiğneme fonksiyonu hem de estetik görünüm yeniden kazanılır. Komşu dişlere dokunulmadan yapılabilmesi implantın en önemli avantajlarındandır.</p>
        <h3>1. Muayene ve planlama</h3>
        <p>Ağız içi muayene, panoramik röntgen ve gerektiğinde 3 boyutlu tomografi ile kemik hacmi ve yoğunluğu değerlendirilir. Implantın konumu, boyutu ve sayısı dijital olarak planlanır.</p>
        <h3>2. İmplantın yerleştirilmesi</h3>
        <p>İşlem lokal anestezi altında yapılır; tek bir implant için genellikle 30–60 dakika sürer. Uygulama sırasında ağrı hissedilmez, sonrasındaki hassasiyet çoğunlukla basit ağrı kesicilerle kontrol altına alınır.</p>
        <h3>3. İyileşme (osseointegrasyon)</h3>
        <p>İmplantın kemikle kaynaşması alt çenede ortalama 2–3 ay, üst çenede 3–4 ay sürer. Bu dönemde geçici protezlerle estetik ve konfor korunabilir. Kemik yetersizliği varsa öncesinde kemik tozu veya sinüs kaldırma işlemleri planlanabilir.</p>
        <h3>4. Kalıcı dişin takılması</h3>
        <p>Kaynaşma tamamlandıktan sonra ölçü alınır ve zirkonyum ya da porselen kron hazırlanarak implant üzerine sabitlenir.</p>
        <h3>Uzun ömür için</h3>
        <ul>
          <li>Günde iki kez fırçalama ve diş ipi / ara yüz fırçası kullanımı</li>
          <li>6 ayda bir diş hekimi kontrolü</li>
          <li>Sigara kullanımının azaltılması veya bırakılması</li>
        </ul>
        <p>İmplanta uygunluk ve tedavi planı, diş hekiminizin muayenesi sonucunda kişiye özel olarak belirlenir.</p>
      `,
    },
    en: {
      title: "Dental Implants Step by Step: From Exam to Permanent Tooth",
      slug: "dental-implant-step-by-step",
      date: "November 27, 2026",
      excerpt: "What are the stages of dental implant treatment and how long does it take? We walk you through the process.",
      content: `
        <p>A dental implant is a titanium post placed in the jawbone to replace the root of a missing tooth. Once it has fused with the bone, a crown is fitted on top, restoring both chewing function and appearance. A key advantage is that neighbouring teeth do not need to be prepared.</p>
        <h3>1. Examination and planning</h3>
        <p>Bone volume and density are assessed with an oral exam, a panoramic X-ray and, where needed, a 3D CT scan. The implant position, size and number are planned digitally.</p>
        <h3>2. Placing the implant</h3>
        <p>The procedure is done under local anaesthesia and usually takes 30–60 minutes for a single implant. You feel no pain during treatment, and any tenderness afterwards is usually managed with simple painkillers.</p>
        <h3>3. Healing (osseointegration)</h3>
        <p>Fusion with the bone takes on average 2–3 months in the lower jaw and 3–4 months in the upper jaw. Temporary restorations can maintain appearance and comfort during this time. If bone is insufficient, bone grafting or a sinus lift may be planned beforehand.</p>
        <h3>4. Fitting the permanent tooth</h3>
        <p>After healing, impressions are taken and a zirconia or porcelain crown is made and fixed onto the implant.</p>
        <h3>For a long-lasting result</h3>
        <ul>
          <li>Brush twice a day and use floss or interdental brushes</li>
          <li>See your dentist every 6 months</li>
          <li>Reduce or stop smoking</li>
        </ul>
        <p>Suitability and the treatment plan are determined individually after your dentist’s examination.</p>
      `,
    },
  },
  {
    id: 103,
    branch: "sac-ekimi",
    isoDate: "2026-11-20",
    image: u("photo-1761819921384-819b969a6dfc"),
    tr: {
      title: "Saç Dökülmesi Neden Olur? Ne Zaman Hekime Başvurmalı?",
      slug: "sac-dokulmesi-nedenleri",
      date: "20 Kasım 2026",
      excerpt: "Günde 50–100 tel saç dökülmesi normal kabul edilir. Peki dökülme ne zaman bir sorunun işaretidir ve hangi tedaviler mümkündür?",
      content: `
        <p>Saç telleri belirli bir yaşam döngüsüne sahiptir; bu nedenle günde 50–100 tel saç dökülmesi normal kabul edilir. Dökülmenin belirgin şekilde artması, saç çizgisinin geriye çekilmesi veya tepe bölgesinde seyrelme fark edildiğinde ise nedenin araştırılması gerekir.</p>
        <h3>En sık nedenler</h3>
        <ul>
          <li><strong>Genetik (androgenetik) dökülme:</strong> Erkeklerde alın çizgisinde ve tepede, kadınlarda daha çok orta hatta seyrelme ile kendini gösterir.</li>
          <li><strong>Hormonal değişiklikler:</strong> Doğum sonrası dönem, tiroid hastalıkları ve hormon dengesizlikleri.</li>
          <li><strong>Eksiklikler:</strong> Demir, D vitamini, B12 ve çinko eksiklikleri.</li>
          <li><strong>Stres ve ani kilo kaybı:</strong> Birkaç ay sonra başlayan yaygın dökülmeye (telogen effluvium) yol açabilir.</li>
        </ul>
        <h3>Ne zaman hekime başvurmalı?</h3>
        <p>Dökülme üç aydan uzun sürüyorsa, saçlı deride kızarıklık, kaşıntı veya pullanma varsa ya da bölgesel kelleşme alanları oluştuysa hekim değerlendirmesi önerilir. Muayenede saçlı deri incelenir ve gerekirse kan tahlilleri istenir.</p>
        <h3>Tedavi seçenekleri</h3>
        <p>Nedene yönelik tedavinin yanında saç mezoterapisi ve PRP gibi uygulamalar mevcut saç köklerini desteklemeye yardımcı olabilir. Kalıcı açıklık oluşmuş bölgelerde ise uygun donör alanı bulunan kişilerde saç ekimi değerlendirilir.</p>
        <p>MegaGöz Saç Ekimi biriminde tedavi planı, saçlı deri analizi ve hekim muayenesi sonrasında oluşturulur.</p>
      `,
    },
    en: {
      title: "What Causes Hair Loss and When Should You See a Doctor?",
      slug: "causes-of-hair-loss",
      date: "November 20, 2026",
      excerpt: "Losing 50–100 hairs a day is considered normal. So when is shedding a sign of a problem, and what treatments are available?",
      content: `
        <p>Every hair follows a growth cycle, so losing 50–100 hairs a day is considered normal. When shedding clearly increases, the hairline recedes or the crown starts to thin, the cause should be investigated.</p>
        <h3>The most common causes</h3>
        <ul>
          <li><strong>Genetic (androgenetic) hair loss:</strong> In men it shows at the hairline and crown; in women it is more often thinning along the parting.</li>
          <li><strong>Hormonal changes:</strong> The postpartum period, thyroid disease and hormonal imbalances.</li>
          <li><strong>Deficiencies:</strong> Iron, vitamin D, B12 and zinc deficiencies.</li>
          <li><strong>Stress and sudden weight loss:</strong> Can trigger diffuse shedding (telogen effluvium) a few months later.</li>
        </ul>
        <h3>When to see a doctor</h3>
        <p>A medical assessment is recommended if shedding lasts longer than three months, if the scalp is red, itchy or flaky, or if patchy bald areas appear. The scalp is examined and blood tests are requested if needed.</p>
        <h3>Treatment options</h3>
        <p>Alongside treating the cause, hair mesotherapy and PRP can help support existing follicles. Where permanent thinning has developed, hair transplantation is considered for people with a suitable donor area.</p>
        <p>At MegaGöz Hair Transplant, your treatment plan is created after a scalp analysis and a doctor’s consultation.</p>
      `,
    },
  },
  {
    id: 104,
    branch: "medikal-estetik",
    isoDate: "2026-11-13",
    image: u("photo-1761718210089-ba3bb5ccb54f"),
    tr: {
      title: "Dolgu mu, Mezoterapi mi? Cildinize Uygun Uygulamayı Seçmek",
      slug: "dolgu-mu-mezoterapi-mi",
      date: "13 Kasım 2026",
      excerpt: "Hacim kaybı ile cilt kalitesi sorunları farklı çözümler gerektirir. Dolgu ve mezoterapinin farkını sade bir dille anlattık.",
      content: `
        <p>Medikal estetikte “gençleşme” tek bir uygulamayla sağlanmaz; önce sorunun ne olduğu belirlenmelidir. Yaşla birlikte yüzde hem hacim kaybı hem de cilt kalitesinde azalma görülür ve bu iki durum farklı yöntemlerle ele alınır.</p>
        <h3>Dolgu: hacim ve kontur için</h3>
        <p>Hyaluronik asit bazlı dolgular; dudak, elmacık kemiği, çene hattı ve göz altı gibi bölgelerde kaybolan hacmi yerine koymak ve yüz hatlarını belirginleştirmek için kullanılır. Etki hemen görülür ve kullanılan ürüne göre genellikle 6–18 ay sürer.</p>
        <h3>Mezoterapi: cilt kalitesi için</h3>
        <p>Mezoterapi, vitamin, mineral ve hyaluronik asit gibi aktiflerin cildin orta tabakasına mikro enjeksiyonlarla verilmesidir. Amaç hacim vermek değil; cildin nemini, parlaklığını ve dokusunu iyileştirmektir. Genellikle 2–3 hafta arayla birkaç seans halinde uygulanır.</p>
        <h3>Hangisi size uygun?</h3>
        <ul>
          <li>Çökmüş görünen bölgeler, belirginliğini kaybetmiş yüz hatları → <strong>dolgu</strong></li>
          <li>Mat, yorgun, nemini kaybetmiş cilt → <strong>mezoterapi</strong></li>
          <li>İkisinin bir arada görüldüğü durumlar → hekim değerlendirmesiyle <strong>birleşik plan</strong></li>
        </ul>
        <p>Doğru seçim; yüz analizi, cilt tipi ve beklentileriniz birlikte değerlendirilerek hekiminizle yapılır.</p>
      `,
    },
    en: {
      title: "Fillers or Mesotherapy? Choosing the Right Treatment for Your Skin",
      slug: "fillers-or-mesotherapy",
      date: "November 13, 2026",
      excerpt: "Volume loss and skin quality problems need different solutions. We explain the difference between fillers and mesotherapy.",
      content: `
        <p>In medical aesthetics, rejuvenation is not achieved with a single treatment; the first step is identifying the problem. With age the face loses both volume and skin quality, and these are addressed with different methods.</p>
        <h3>Fillers: for volume and contour</h3>
        <p>Hyaluronic acid fillers are used to restore lost volume and define facial contours in areas such as the lips, cheekbones, jawline and under-eyes. Results are immediate and usually last 6–18 months depending on the product.</p>
        <h3>Mesotherapy: for skin quality</h3>
        <p>Mesotherapy delivers actives such as vitamins, minerals and hyaluronic acid into the middle layer of the skin through micro-injections. The aim is not volume but better hydration, radiance and texture. It is usually done in several sessions 2–3 weeks apart.</p>
        <h3>Which one suits you?</h3>
        <ul>
          <li>Hollow-looking areas or less defined contours → <strong>fillers</strong></li>
          <li>Dull, tired, dehydrated skin → <strong>mesotherapy</strong></li>
          <li>Both together → a <strong>combined plan</strong> after a doctor’s assessment</li>
        </ul>
        <p>The right choice is made with your doctor, considering facial analysis, skin type and your expectations together.</p>
      `,
    },
  },
  {
    id: 105,
    branch: "sac-ekimi",
    isoDate: "2026-11-06",
    image: u("photo-1620122830785-a18b43585b44"),
    tr: {
      title: "FUE ve DHI Saç Ekimi: Farkları ve Sonrasında Dikkat Edilecekler",
      slug: "fue-ve-dhi-sac-ekimi-farki",
      date: "6 Kasım 2026",
      excerpt: "İki yöntem de kişinin kendi saç köklerini kullanır; fark, köklerin ekim alanına yerleştirilme biçimindedir. İyileşme sürecini de anlattık.",
      content: `
        <p>Saç ekimi, genetik olarak dökülmeye dirençli ense ve yan bölgelerdeki saç köklerinin (greftlerin) seyrelmiş alanlara taşınmasıdır. FUE ve DHI, bugün en sık kullanılan iki tekniktir ve her ikisinde de lokal anestezi uygulanır.</p>
        <h3>FUE (Folliküler Ünite Ekstraksiyonu)</h3>
        <p>Greftler mikro uçlarla tek tek alınır, ekim alanında önceden açılan kanallara yerleştirilir. Geniş alanların kapatılmasında sık tercih edilir.</p>
        <h3>DHI (Direkt Saç Ekimi)</h3>
        <p>Greftler, “implanter” adı verilen kalem benzeri araçlarla kanal açma ve yerleştirme tek adımda yapılarak ekilir. Ekim açısı ve yönü üzerinde yüksek kontrol sağladığı için saç çizgisi tasarımında ve mevcut saçların arasına sıklaştırmada avantajlıdır.</p>
        <h3>Hangi yöntem seçilmeli?</h3>
        <p>Yöntem; açıklık alanının genişliği, donör bölgenin yoğunluğu ve saç yapısına göre hekim tarafından belirlenir. Bazı durumlarda iki teknik birlikte kullanılabilir.</p>
        <h3>İlk günlerde dikkat edilecekler</h3>
        <ul>
          <li>İlk 3 gün ekim alanına dokunulmamalı, yüzüstü yatılmamalıdır.</li>
          <li>İlk yıkama merkezde veya hekimin tarif ettiği şekilde yapılmalıdır.</li>
          <li>İlk 2 hafta yoğun spor, havuz, deniz ve doğrudan güneşten kaçınılmalıdır.</li>
          <li>Ekilen saçların 2–6. haftalarda dökülmesi (şok dökülme) normaldir; yeni saçlar 3. aydan itibaren çıkmaya başlar ve nihai sonuç 12–18 ayda görülür.</li>
        </ul>
      `,
    },
    en: {
      title: "FUE vs DHI Hair Transplant: Differences and Aftercare",
      slug: "fue-vs-dhi-hair-transplant",
      date: "November 6, 2026",
      excerpt: "Both methods use your own hair follicles; the difference is how they are implanted. We also cover the recovery period.",
      content: `
        <p>Hair transplantation moves genetically resistant follicles (grafts) from the back and sides of the head to thinning areas. FUE and DHI are the two most commonly used techniques, and both are performed under local anaesthesia.</p>
        <h3>FUE (Follicular Unit Extraction)</h3>
        <p>Grafts are harvested one by one with micro punches and placed into channels opened in the recipient area beforehand. It is often preferred for covering larger areas.</p>
        <h3>DHI (Direct Hair Implantation)</h3>
        <p>Grafts are implanted with pen-like “implanters” that open the channel and place the graft in a single step. Because it offers high control over angle and direction, it is advantageous for hairline design and for adding density between existing hair.</p>
        <h3>Which method is right?</h3>
        <p>Your doctor decides based on the size of the thinning area, donor density and hair characteristics. In some cases both techniques are combined.</p>
        <h3>The first days after surgery</h3>
        <ul>
          <li>Do not touch the transplanted area or sleep face down for the first 3 days.</li>
          <li>The first wash is done at the clinic or exactly as your doctor describes.</li>
          <li>Avoid intense exercise, pools, the sea and direct sun for the first 2 weeks.</li>
          <li>Shedding of transplanted hair in weeks 2–6 (shock loss) is normal; new hair starts growing from month 3 and the final result is seen at 12–18 months.</li>
        </ul>
      `,
    },
  },
  {
    id: 106,
    branch: "dis",
    isoDate: "2026-10-30",
    image: u("photo-1564420228450-d9a5bc8d6565"),
    tr: {
      title: "Şeffaf Plak mı, Braket mi? Ortodontide Doğru Seçim",
      slug: "seffaf-plak-mi-braket-mi",
      date: "30 Ekim 2026",
      excerpt: "Çapraşık dişlerin düzeltilmesinde iki yaygın yöntemin avantajlarını, sınırlarını ve tedavi sürecini karşılaştırdık.",
      content: `
        <p>Ortodontik tedavi; çapraşık, aralıklı veya yanlış kapanan dişleri düzelterek hem estetik hem de çiğneme fonksiyonunu iyileştirir. Günümüzde en sık kullanılan iki yöntem sabit braketler ve şeffaf plaklardır.</p>
        <h3>Şeffaf plaklar</h3>
        <p>Kişiye özel üretilen, neredeyse görünmeyen plaklar belirli aralıklarla yenilenerek dişleri kademeli olarak hareket ettirir. Yemek ve fırçalama sırasında çıkarılabildikleri için ağız hijyeni kolaydır. Başarı için plakların günde 20–22 saat takılması gerekir.</p>
        <h3>Braketler</h3>
        <p>Dişlere yapıştırılan metal veya diş renginde seramik braketler, tel yardımıyla dişlere sürekli kuvvet uygular. Karmaşık vakalarda ve hasta uyumunun zor olabileceği durumlarda etkili bir seçenektir.</p>
        <h3>Karşılaştırma</h3>
        <ul>
          <li><strong>Görünürlük:</strong> Şeffaf plaklar daha az fark edilir.</li>
          <li><strong>Konfor ve hijyen:</strong> Plaklar çıkarılabildiği için yeme-içme ve temizlik daha kolaydır.</li>
          <li><strong>Endikasyon:</strong> Bazı ileri çapraşıklık ve çene uyumsuzluklarında braket daha uygun olabilir.</li>
          <li><strong>Sorumluluk:</strong> Plak tedavisinin başarısı büyük ölçüde düzenli kullanıma bağlıdır.</li>
        </ul>
        <p>Tedavi süresi genellikle 6 ay ile 2 yıl arasında değişir. Hangi yöntemin size uygun olduğuna ağız içi muayene, röntgen ve dijital tarama sonrasında diş hekiminizle birlikte karar verilir.</p>
      `,
    },
    en: {
      title: "Clear Aligners or Braces? Choosing the Right Orthodontic Treatment",
      slug: "clear-aligners-or-braces",
      date: "October 30, 2026",
      excerpt: "We compare the advantages, limits and treatment process of the two most common ways to straighten teeth.",
      content: `
        <p>Orthodontic treatment straightens crowded, gapped or misaligned teeth, improving both appearance and chewing function. Today the two most common options are fixed braces and clear aligners.</p>
        <h3>Clear aligners</h3>
        <p>Custom-made, almost invisible aligners are replaced at set intervals to move the teeth gradually. Because they are removed for eating and brushing, oral hygiene is easy. They must be worn 20–22 hours a day to work.</p>
        <h3>Braces</h3>
        <p>Metal or tooth-coloured ceramic brackets bonded to the teeth apply continuous force through a wire. They are effective in complex cases and when consistent wear may be difficult.</p>
        <h3>Comparison</h3>
        <ul>
          <li><strong>Visibility:</strong> Clear aligners are less noticeable.</li>
          <li><strong>Comfort and hygiene:</strong> Aligners are removable, so eating and cleaning are easier.</li>
          <li><strong>Indication:</strong> Braces may be more suitable for some severe crowding and bite problems.</li>
          <li><strong>Responsibility:</strong> Aligner success depends largely on regular wear.</li>
        </ul>
        <p>Treatment usually takes between 6 months and 2 years. The right method is decided with your dentist after an oral exam, X-rays and a digital scan.</p>
      `,
    },
  },
];

/* ═════════════════════════════ Erişim ═════════════════════════════ */
function build(locale: BlogLocale): BlogPost[] {
  const eye = (locale === "en" ? EYE_EN : EYE_TR).map((p) => ({ ...p, branch: "goz" as BranchId, isoDate: EYE_DATES[p.id] }));
  const others = NEW_POSTS.map((p) => ({ id: p.id, image: p.image, branch: p.branch as BranchId, isoDate: p.isoDate, ...p[locale] }));
  return [...others, ...eye].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

const CACHE: Record<BlogLocale, BlogPost[]> = { tr: build("tr"), en: build("en") };

const loc = (locale?: string): BlogLocale => (locale === "en" ? "en" : "tr");

/** Tarihe göre (yeniden eskiye) sıralı yazılar; branş verilirse yalnızca o branş */
export function getPosts(locale?: string, branch?: BranchId): BlogPost[] {
  const all = CACHE[loc(locale)];
  return branch ? all.filter((p) => p.branch === branch) : all;
}

export function getPost(slug: string, locale?: string): BlogPost | undefined {
  return CACHE[loc(locale)].find((p) => p.slug === slug);
}

// Adres eşleşme listesinin (blogSlugs.ts) yazılarla uyumlu olduğunu geliştirme sırasında kontrol et
if (process.env.NODE_ENV !== "production") {
  for (const p of CACHE.tr) {
    const pair = BLOG_SLUGS.find((x) => x.id === p.id);
    const en = CACHE.en.find((x) => x.id === p.id);
    if (!pair || pair.tr !== p.slug || pair.en !== en?.slug) console.warn(`[blog] blogSlugs.ts eşleşmesi eksik/yanlış: ${p.slug}`);
  }
}
