import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const ArticlesPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { content } = useSiteContent();
  const [cat, setCat] = useState<string>('all');
  const sec = content.articlesSection;

  const publishedArticles = useMemo(
    () => content.articles.filter((a) => a.status === 'published'),
    [content.articles]
  );

  const categories = useMemo(() => {
    const unique = new Set<string>();
    publishedArticles.forEach((p) => {
      if (p.category[lang]) unique.add(p.category[lang]);
    });
    return ['all', ...Array.from(unique)];
  }, [publishedArticles, lang]);

  const filtered = useMemo(() => {
    if (cat === 'all') return publishedArticles;
    return publishedArticles.filter((p) => p.category[lang] === cat);
  }, [cat, publishedArticles, lang]);

  usePageSeo({
    lang,
    titleEn: 'Our Articles | Avenore Agency',
    titleAr: 'مقالاتنا | وكالة أفينور',
    descEn: 'Our Articles section by Avenore Agency.',
    descAr: 'قسم مقالاتنا في وكالة أفينور.',
  });

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00F6FF]/12 border border-[#00F6FF]/25 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#00F6FF]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{sec.eyebrow[lang]}</span>
          </span>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.8rem)] font-bold uppercase max-w-4xl">
            {sec.title[lang]}
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          {publishedArticles.length === 0 ? (
            <div className="rounded-[36px] border border-dashed border-[#430DFF]/25 bg-[#F7F4FF]/70 px-6 py-20 text-center">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-white text-[#430DFF] border border-[#430DFF]/12 flex items-center justify-center mb-5 shadow-sm">
                <BookOpen className="w-7 h-7" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#140836]">
                {sec.emptyTitle[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#140836]/65 mt-2 max-w-md mx-auto">
                {sec.emptyDesc[lang]}
              </p>
            </div>
          ) : (
            <>
              {categories.length > 2 && (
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
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post) => (
                  <Link
                    key={post.id}
                    to={lp(`/articles/${post.slug}`, lang)}
                    className="group rounded-[30px] bg-[#F7F4FF] border border-[#430DFF]/12 overflow-hidden flex flex-col justify-between hover:bg-white hover:border-[#430DFF]/45 hover:shadow-xl transition-all"
                  >
                    <div>
                      {post.coverImage && (
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#140542]/5">
                          <img
                            src={post.coverImage}
                            alt={post.title[lang]}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-7">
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
                    </div>

                    <div className="px-7 pb-6 pt-4 border-t border-[#430DFF]/10 flex items-center justify-between text-sm font-semibold text-[#430DFF]">
                      <span>{lang === 'en' ? 'Read Full Article' : 'اقرأ المقال كاملاً'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
