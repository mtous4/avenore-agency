import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';

export const ArticlesPreviewSection: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { content } = useSiteContent();
  const publishedArticles = content.articles.filter((a) => a.status === 'published');
  const sec = content.articlesSection;

  return (
    <section id="articles" className="py-20 sm:py-24 bg-[#F7F4FF]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#430DFF]/10 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#430DFF]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{sec.eyebrow[lang]}</span>
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-bold uppercase leading-[1] tracking-[-0.03em] text-[#140836]">
              {sec.title[lang]}
            </h2>
          </div>

          <Link
            to={lp('/articles', lang)}
            className="inline-flex items-center gap-2 px-5 h-11 rounded-full border border-[#430DFF]/20 bg-white text-sm font-semibold text-[#430DFF] hover:bg-[#430DFF] hover:text-white transition-colors"
          >
            <span>{lang === 'en' ? 'View All Articles' : 'صفحة مقالاتنا'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {publishedArticles.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-[#430DFF]/25 bg-white/75 px-6 py-14 text-center">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-[#430DFF]/8 text-[#430DFF] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <p className="font-display text-lg font-bold text-[#140836]">
              {sec.emptyTitle[lang]}
            </p>
            <p className="text-sm text-[#140836]/60 mt-1.5 max-w-md mx-auto">
              {sec.emptyDesc[lang]}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedArticles.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to={lp(`/articles/${post.slug}`, lang)}
                className="group rounded-[30px] bg-white border border-[#430DFF]/12 overflow-hidden flex flex-col justify-between hover:border-[#430DFF]/45 hover:shadow-xl transition-all"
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
                    <div className="flex items-center justify-between text-xs font-mono-label text-[#430DFF] mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#F7F4FF] border border-[#430DFF]/15 font-semibold">
                        {post.category[lang]}
                      </span>
                      <span className="text-[#140836]/55">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#140836] group-hover:text-[#430DFF] transition-colors">
                      {post.title[lang]}
                    </h3>
                    <p className="text-sm text-[#140836]/70 mt-2.5 line-clamp-3 leading-relaxed">
                      {post.excerpt[lang]}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-6 pt-3 flex items-center justify-between text-sm font-semibold text-[#430DFF]">
                  <span>{lang === 'en' ? 'Read Article' : 'اقرأ المقال'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
