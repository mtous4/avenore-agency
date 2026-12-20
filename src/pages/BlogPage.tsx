import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS, lp, type Lang } from '../data/avenoreData';
import { usePageSeo } from '../hooks/usePageSeo';

export const BlogPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [cat, setCat] = useState<string>('all');

  usePageSeo({
    lang,
    titleEn: 'Blog & Marketing Insights | Avenore Agency',
    titleAr: 'المدونة ومقالات التسويق | وكالة أفينور',
    descEn: 'Practical guides on marketing strategy, Google & Meta Ads, AI automation, and visual production across MENA.',
    descAr: 'مقالات وأدلة عملية حول استراتيجيات التسويق، إعلانات Google وMeta، أتمتة الذكاء الاصطناعي، والإنتاج المرئي.',
  });

  const categories = ['all', 'Strategy', 'Paid Media', 'AI & Tech', 'Production'];

  const filtered = useMemo(() => {
    if (cat === 'all') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category.en === cat);
  }, [cat]);

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Avenore Blog' : 'مدونة أفينور'}</span>
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase max-w-4xl">
            {lang === 'en' ? (
              <>
                INSIGHTS BUILT FOR{' '}
                <span className="text-[#00F6FF]">MEASURABLE GROWTH.</span>
              </>
            ) : (
              <>
                مقالات ورؤى تصنع{' '}
                <span className="text-[#00F6FF]">نموّاً حقيقياً.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {lang === 'en'
              ? 'Deep dives into brand strategy, Google & Meta Ads, AI lead workflows, and visual storytelling.'
              : 'مقالات تطبيقية في التخطيط التسويقي، إعلانات Google وMeta، أتمتة الذكاء الاصطناعي، وصناعة المحتوى.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-wrap gap-2.5 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-5 h-11 rounded-full text-sm font-medium cursor-pointer transition-all ${
                  cat === c
                    ? 'avenore-card-gradient text-white shadow-md'
                    : 'bg-[#F7F4FF] text-[#140836] hover:bg-[#430DFF]/10'
                }`}
              >
                {c === 'all' ? (lang === 'en' ? 'All Articles' : 'جميع المقالات') : c}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                to={lp(`/blog/${post.slug}`, lang)}
                className="group rounded-[30px] bg-[#F7F4FF] border border-[#430DFF]/12 p-8 flex flex-col justify-between hover:bg-white hover:border-[#430DFF]/45 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono-label text-[#430DFF] mb-4">
                    <span className="px-3 py-1 rounded-full bg-white border border-[#430DFF]/15 font-semibold">
                      {post.category[lang]}
                    </span>
                    <span className="text-[#140836]/55">
                      {post.date} • {post.readTime[lang]}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#140836] group-hover:text-[#430DFF] transition-colors">
                    {post.title[lang]}
                  </h2>
                  <p className="text-sm sm:text-base text-[#140836]/72 mt-3 leading-relaxed">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#430DFF]/10 flex items-center justify-between text-sm font-semibold text-[#430DFF]">
                  <span>{lang === 'en' ? 'Read Full Article' : 'اقرأ المقال كاملاً'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
