// ─────────────────────────────────────────────────────────────
// Branş sayfalarındaki "Tedavi Sürecinde Bilmeniz Gerekenler" bölümü.
// Sağlık reklamı mevzuatına uygun dil: sonuç vaadi, "garanti", "ağrısız",
// "en iyi" gibi ifadeler kullanılmaz; uygunluk her zaman hekim muayenesine bağlanır.
// ─────────────────────────────────────────────────────────────
import type { BranchId } from "./branches";

type Text = { eyebrow: string; title: [string, string]; lead: string; items: { title: string; text: string }[]; note: string; badge: string };
export type BranchGuide = { image: string; tr: Text; en: Text };

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const BRANCH_GUIDES: Partial<Record<BranchId, BranchGuide>> = {
  "medikal-estetik": {
    image: u("photo-1785860770539-fa13b6631cd5"),
    tr: {
      eyebrow: "Medikal Estetik · Süreç",
      title: ["Uygulamadan önce", "bilmeniz gerekenler"],
      lead: "Medikal estetik uygulamalar tıbbi işlemlerdir. Bu nedenle her süreç; sağlık geçmişinizin değerlendirilmesi, yüz ve cilt analizi ve beklentilerinizin konuşulduğu bir hekim görüşmesiyle başlar.",
      items: [
        { title: "Ön görüşme", text: "Kullandığınız ilaçlar, alerjiler ve daha önce yapılan uygulamalar sorgulanır; size uygun yöntem ve uygulama planı birlikte belirlenir." },
        { title: "Uygulama günü", text: "Uygulama bölgesi temizlenir, gerekirse anestezik krem kullanılır. Çoğu uygulama kısa sürer ve aynı gün günlük yaşama dönülebilir." },
        { title: "İlk günler", text: "Hafif kızarıklık, şişlik veya küçük morluklar görülebilir. Hekiminizin önerdiği bakım ve kaçınılması gereken aktiviteler yazılı olarak verilir." },
        { title: "Kontrol", text: "Etki ve ihtiyaç, kontrol muayenesinde birlikte değerlendirilir. Tekrarlanan uygulamaların zamanlaması kişiye göre planlanır." },
      ],
      note: "Hamilelik, emzirme, aktif cilt enfeksiyonu ve bazı kronik hastalıklarda uygulamalar ertelenebilir veya yapılmaz. Sonuçlar kişiden kişiye değişir.",
      badge: "Her uygulama hekim muayenesiyle başlar",
    },
    en: {
      eyebrow: "Medical Aesthetics · Process",
      title: ["What to know", "before your treatment"],
      lead: "Medical aesthetic treatments are medical procedures. That is why every process starts with a doctor's consultation covering your medical history, a facial and skin analysis, and your expectations.",
      items: [
        { title: "Consultation", text: "Your medications, allergies and previous treatments are reviewed, and the right method and plan are decided together." },
        { title: "Treatment day", text: "The area is cleansed and an anaesthetic cream is used where needed. Most treatments are short and you can return to daily life the same day." },
        { title: "First days", text: "Mild redness, swelling or small bruises may occur. Aftercare advice and activities to avoid are given to you in writing." },
        { title: "Follow-up", text: "The effect and any further needs are reviewed at your follow-up. Timing of repeat treatments is planned individually." },
      ],
      note: "Treatments may be postponed or not performed during pregnancy, breastfeeding, active skin infection and certain chronic conditions. Results vary from person to person.",
      badge: "Every treatment starts with a doctor's examination",
    },
  },
  "sac-ekimi": {
    image: u("photo-1747398690600-ffe8ecda9df1"),
    tr: {
      eyebrow: "Saç Ekimi · Süreç",
      title: ["Saç ekimi süreci", "adım adım"],
      lead: "Saç ekimi, lokal anestezi altında yapılan bir cerrahi işlemdir. Planlama; dökülmenin nedeni, donör bölgenin kapasitesi ve saç yapınız değerlendirildikten sonra hekiminiz tarafından yapılır.",
      items: [
        { title: "Saçlı deri analizi", text: "Dökülmenin tipi ve evresi belirlenir, gerekirse kan tahlilleri istenir. Donör bölgenin yoğunluğu ölçülür ve uygun greft sayısı planlanır." },
        { title: "Hazırlık", text: "Kullandığınız ilaçlar hekiminizle paylaşılır; kan sulandırıcılar, alkol ve sigara ile ilgili öneriler işlem öncesinde size iletilir." },
        { title: "Operasyon ve ilk hafta", text: "İşlem gün içinde tamamlanır. İlk yıkama merkezimizde yapılır; ilk günlerde ekim alanının korunması ve yatış pozisyonu önemlidir." },
        { title: "Gelişim ve kontroller", text: "Ekilen saçların ilk aylarda dökülmesi beklenen bir süreçtir. Yeni saçlar genellikle 3. aydan itibaren çıkar; gelişim 12–18 ay boyunca kontrollerle izlenir." },
      ],
      note: "Saç ekimine uygunluk; donör bölgenin yeterliliği, genel sağlık durumu ve dökülmenin nedeni değerlendirilerek belirlenir. Sonuçlar kişiden kişiye değişir.",
      badge: "Planlama hekim tarafından yapılır",
    },
    en: {
      eyebrow: "Hair Transplant · Process",
      title: ["The hair transplant", "journey, step by step"],
      lead: "Hair transplantation is a surgical procedure performed under local anaesthesia. Your doctor plans it after assessing the cause of hair loss, the capacity of the donor area and your hair characteristics.",
      items: [
        { title: "Scalp analysis", text: "The type and stage of hair loss are identified and blood tests are requested if needed. Donor density is measured and a suitable graft count is planned." },
        { title: "Preparation", text: "You share your medications with your doctor; advice on blood thinners, alcohol and smoking is given before the procedure." },
        { title: "Procedure and first week", text: "The procedure is completed within the day. The first wash is done at our centre; protecting the transplanted area and sleeping position matter in the first days." },
        { title: "Growth and follow-ups", text: "Shedding of transplanted hair in the first months is expected. New hair usually grows from month 3, and progress is followed for 12–18 months." },
      ],
      note: "Suitability depends on donor adequacy, general health and the cause of hair loss. Results vary from person to person.",
      badge: "Planned by a doctor",
    },
  },
  dis: {
    image: u("photo-1606811856475-5e6fcdc6e509"),
    tr: {
      eyebrow: "Diş · Süreç",
      title: ["Diş tedavisinde", "sizi neler bekler?"],
      lead: "Ağız ve diş sağlığında her tedavi, kapsamlı bir muayene ve görüntüleme ile başlar. Tedavi planı; sağlık geçmişiniz, ağız içi bulgular ve beklentileriniz birlikte değerlendirilerek oluşturulur.",
      items: [
        { title: "Muayene ve görüntüleme", text: "Ağız içi muayene, panoramik röntgen ve gerektiğinde 3 boyutlu tomografi ile dişler, diş etleri ve çene kemiği değerlendirilir." },
        { title: "Tedavi planı", text: "Seçenekler, seans sayısı ve süreç size açıkça anlatılır. Öncelikli tedaviler ve estetik uygulamalar birlikte planlanır." },
        { title: "Tedavi süreci", text: "İşlemler lokal anestezi ile yapılır. Hijyen ve sterilizasyon protokolleri her hasta için titizlikle uygulanır." },
        { title: "Koruyucu takip", text: "Tedavi sonrası düzenli kontroller, profesyonel temizlik ve evde bakım önerileriyle ağız sağlığınız uzun vadede korunur." },
      ],
      note: "Tedaviye uygunluk ve tedavi süresi kişiden kişiye değişir; kesin plan muayene ve görüntüleme sonrasında belirlenir.",
      badge: "Her tedavi muayeneyle başlar",
    },
    en: {
      eyebrow: "Dental · Process",
      title: ["What to expect", "in dental treatment"],
      lead: "In oral and dental health, every treatment starts with a thorough examination and imaging. Your plan is built around your medical history, clinical findings and expectations.",
      items: [
        { title: "Exam and imaging", text: "Teeth, gums and jawbone are assessed with an oral exam, panoramic X-ray and, when needed, a 3D CT scan." },
        { title: "Treatment plan", text: "Options, number of sessions and the process are clearly explained. Priority treatments and aesthetic work are planned together." },
        { title: "Treatment", text: "Procedures are performed under local anaesthesia. Hygiene and sterilisation protocols are carefully followed for every patient." },
        { title: "Preventive follow-up", text: "Regular check-ups, professional cleaning and home-care advice help protect your oral health in the long term." },
      ],
      note: "Suitability and treatment time vary from person to person; the final plan is made after examination and imaging.",
      badge: "Every treatment starts with an examination",
    },
  },
};
