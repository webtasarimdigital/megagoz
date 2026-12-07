import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/data/blog";
import { getBranches, type BranchId } from "@/data/branches";

type Props = {
  locale: string;
  /** Verilirse yalnızca o branşın yazıları gösterilir */
  branch?: BranchId;
  limit?: number;
  /** Zemin tonu: sayfadaki açık/koyu bölüm sırasını korumak için */
  tone?: "light" | "white";
};

/**
 * "Son Blog Yazılarımız" bölümü.
 * Ana sayfada tüm branşların, branş sayfalarında yalnızca ilgili branşın
 * en yeni yazılarını gösterir. Veriler src/data/blog.ts'ten gelir.
 */
export default function BlogSection({ locale, branch, limit = 3, tone = "light" }: Props) {
  const en = locale === "en";
  const posts = getPosts(locale, branch).slice(0, limit);
  if (posts.length === 0) return null;
  const branches = getBranches(locale);
  const b = branch ? branches.find((x) => x.id === branch) : undefined;
  const nameOf = (id: BranchId) => branches.find((x) => x.id === id)!.shortName;

  const eyebrow = b ? `${b.shortName} · Blog` : en ? "LATEST BLOG" : "GÜNCEL BLOG";
  const cols = posts.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : posts.length === 2 ? "md:grid-cols-2 lg:max-w-[880px]" : "max-w-[440px]";

  return (
    <section className={`py-20 lg:py-24 w-full overflow-hidden ${tone === "white" ? "bg-white" : "bg-[#f8fafc]"}`}>
      <div className="container mx-auto px-6 max-w-[1300px]">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-[#ecbb3f]" />
              <span className="text-[#ecbb3f] font-bold tracking-widest uppercase text-sm">{eyebrow}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#162f5d] tracking-tight">
              {b ? (
                en ? (
                  <>{b.shortName} <span className="text-[#ecbb3f]">Articles</span></>
                ) : (
                  <>{b.shortName} <span className="text-[#ecbb3f]">Yazılarımız</span></>
                )
              ) : en ? (
                <>Latest Blog <span className="text-[#ecbb3f]">Posts</span></>
              ) : (
                <>Son Blog <span className="text-[#ecbb3f]">Yazılarımız</span></>
              )}
            </h2>
          </div>
          <Link
            href={branch ? { pathname: "/blog", query: { kategori: branch } } : "/blog"}
            className="group self-start md:self-auto flex items-center gap-2 text-[#162f5d] font-bold tracking-wide uppercase text-sm border-b-2 border-[#ecbb3f] pb-1 hover:text-[#ecbb3f] transition-colors"
          >
            {b ? (en ? `All ${b.shortName} posts` : `Tüm ${b.shortName} yazıları`) : en ? "View All Posts" : "Tüm Blogları Gör"}
            <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-300 text-[#ecbb3f]" />
          </Link>
        </div>

        <div className={`grid grid-cols-1 gap-8 lg:gap-10 ${cols}`}>
          {posts.map((post) => (
            <Link
              key={post.id}
              href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgba(31,49,63,0.12)] transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative w-full h-[230px] overflow-hidden">
                <Image src={post.image} alt={post.title} fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110" />
                <span className="absolute top-4 left-4 bg-[#162f5d]/90 backdrop-blur-sm text-[#ecbb3f] font-bold text-xs uppercase px-3 py-1.5 rounded-lg">{nameOf(post.branch)}</span>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <Calendar size={14} className="text-[#ecbb3f]" />
                  <span className="font-medium">{post.date}</span>
                </div>
                <h3 className="text-[20px] font-black text-[#162f5d] leading-snug mb-3 line-clamp-2 group-hover:text-[#ecbb3f] transition-colors">{post.title}</h3>
                <p className="text-gray-500 font-medium text-sm leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
                <span className="mt-auto flex items-center gap-2 text-[#ecbb3f] font-bold text-sm tracking-wider uppercase">
                  {en ? "Read More" : "Devamını Oku"}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
