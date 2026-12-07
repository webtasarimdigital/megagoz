import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import Header from "@/components/demo/DemoHeader";
import Footer from "@/components/demo/DemoFooter";
import BlogSection from "@/components/BlogSection";
import { getPost } from "@/data/blog";
import { getBranches, branchHref } from "@/data/branches";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, Calendar, User, ArrowRight } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { getPathname } from "@/i18n/navigation";
import { translateBlogSlug } from "@/data/blogSlugs";
import { use } from "react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) return {};
  return {
    title: `${post.title} | MegaGöz Blog`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image], type: "article" },
  };
}

export default function BlogDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const resolvedParams = use(params);
  const t = useTranslations("BlogInner");
  const post = getPost(resolvedParams.slug, resolvedParams.locale);
  const branch = post ? getBranches(resolvedParams.locale).find((b) => b.id === post.branch)! : null;

  if (!post || !branch) {
    // Diğer dildeki adresle gelindiyse (ör. tarayıcı dili İngilizce, link Türkçe) doğru adrese yönlendir
    const other = translateBlogSlug(resolvedParams.slug, resolvedParams.locale === "en" ? "en" : "tr");
    if (other && other !== resolvedParams.slug) {
      permanentRedirect(getPathname({ href: { pathname: "/blog/[slug]", params: { slug: other } }, locale: resolvedParams.locale }));
    }
    notFound();
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />
      
      {/* Detail Hero Section */}
      <div className="relative w-full min-h-[380px] md:min-h-[52vh] flex items-end pb-16 pt-14">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          priority
          className="object-cover object-center" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a111a] via-[#0a111a]/80 to-[#0a111a]/20 z-0" />
        
        <div className="container mx-auto px-4 sm:px-6 max-w-[1000px] relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#ecbb3f] hover:text-white font-bold text-sm tracking-wider uppercase mb-8 transition-colors">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
               <ArrowLeft size={16} />
            </div>
            {t("back_to_blog")}
          </Link>
          
          <br />
          <Link
            href={{ pathname: "/blog", query: { kategori: branch.id } }}
            className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-lg bg-[#162f5d]/90 text-[#ecbb3f] text-xs font-bold uppercase tracking-wider hover:bg-[#ecbb3f] hover:text-[#162f5d] transition-colors"
          >
            {branch.shortName}
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-400 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-[#ecbb3f]" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={18} className="text-[#ecbb3f]" />
              <span>{t("written_by")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 max-w-[1000px] -mt-8 relative z-20 pb-24 flex flex-col lg:flex-row gap-12">
         
         <div className="lg:w-[70%]">
           <article className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
             
             {/* Excerpt Lead */}
             <div className="text-xl md:text-2xl font-bold text-[#162f5d] leading-relaxed mb-10 border-l-4 border-[#ecbb3f] pl-6 py-2">
                {post.excerpt}
             </div>

             {/* İçerik */}
             <div
               className="blog-content"
               dangerouslySetInnerHTML={{ __html: post.content.replace(/<br\s*\/?>/g, "") }}
             />

             <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
               <span className="text-[13px] font-medium text-gray-400 max-w-md">
                 {resolvedParams.locale === "en"
                   ? "This article is for general information only and does not replace a medical examination."
                   : "Bu yazı genel bilgilendirme amaçlıdır; hekim muayenesinin yerini tutmaz."}
               </span>
               <Link href={branchHref(branch.id)} className="inline-flex items-center gap-2 text-[13px] font-black tracking-widest uppercase text-[#162f5d] hover:text-[#ecbb3f] transition-colors">
                 {resolvedParams.locale === "en" ? `${branch.name} page` : `${branch.name} sayfası`} <ArrowRight size={15} />
               </Link>
             </div>
           </article>
         </div>

         {/* Sidebar */}
         <div className="lg:w-[30%] space-y-8">
            <div className="bg-[#162f5d] rounded-3xl p-8 border border-white/5 shadow-xl text-center">
               <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6">
                 <User size={32} className="text-[#ecbb3f]" />
               </div>
               <h3 className="text-xl font-bold text-white mb-2">{resolvedParams.locale === "en" ? "MegaGöz Medical Team" : "MegaGöz Medikal Kadrosu"}</h3>
               <p className="text-gray-400 text-sm mb-6">
                 {resolvedParams.locale === "en" 
                   ? "Our medical content prepared by our expert doctors is carefully compiled to offer you the most accurate health information." 
                   : "Uzman doktorlarımız tarafından hazırlanan tıbbi içeriklerimiz, size en doğru sağlık bilgilerini sunmak için özenle derlenmektedir."}
               </p>
               <Link href={branchHref(branch.id)} className="inline-flex w-full items-center justify-center gap-2 bg-[#ecbb3f] text-[#162f5d] font-bold py-3 px-6 rounded-full hover:bg-white transition-colors text-sm uppercase tracking-wider">
                  {resolvedParams.locale === "en" ? "BOOK AN APPOINTMENT" : "RANDEVU ALIN"} <ArrowRight size={16} />
               </Link>
            </div>
         </div>

      </div>
      
      <BlogSection locale={resolvedParams.locale} branch={branch.id} tone="white" />
      <Footer />
    </main>
  );
}
