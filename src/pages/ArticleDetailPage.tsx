import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import { lp, type Lang } from '../data/avenoreData';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export const ArticleDetailPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { slug } = useParams();
  const { content } = useSiteContent();
  const post = content.articles.find((p) => p.slug === slug && p.status === 'published');
  const service = post ? content.services.find((s) => s.slug === post.relatedServiceSlug) : undefined;
  const caseStudy = post ? content.workCases.find((c) => c.id === post.relatedCaseId) : undefined;

  usePageSeo({
    lang,
    titleEn: post ? `${post.title.en} | Avenore Agency` : 'Our Articles | Avenore Agency',
    titleAr: post ? `${post.title.ar} | مقالاتنا — أفينور` : 'مقالاتنا | وكالة أفينور',
    descEn: post ? post.excerpt.en : 'Our Articles section by Avenore Agency.',
    descAr: post ? post.excerpt.ar : 'قسم مقالاتنا في وكالة أفينور.',
  });

  if (!post) {
    return (
      <div className="bg-white py-24 px-4 text-center">
        <div className="mx-auto max-w-xl rounded-[32px] border border-dashed border-[#430DFF]/25 bg-[#F7F4FF] p-12 space-y-4">
          <BookOpen className="w-10 h-10 text-[#430DFF] mx-auto" />
          <h1 className="font-display text-2xl font-bold text-[#140836]">
            {lang === 'en' ? 'Article Not Found' : 'المقال غير موجود'}
          </h1>
          <Link
            to={lp('/articles', lang)}
            className="inline-flex items-center gap-2 px-6 h-11 rounded-full avenore-card-gradient text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Our Articles' : 'العودة إلى مقالاتنا'}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <Link
            to={lp('/articles', lang)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-[0.14em] text-[#00F6FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Our Articles' : 'العودة إلى مقالاتنا'}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-label text-[#00F6FF] mb-4">
            <span className="px-3 py-1 rounded-full bg-white/10">{post.category[lang]}</span>
            <span className="text-white/70">
              {post.date} • {post.readTime[lang]}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold">
            {post.title[lang]}
          </h1>
          {post.excerpt[lang] && (
            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
              {post.excerpt[lang]}
            </p>
          )}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-6">
          {post.coverImage && (
            <div className="rounded-[28px] overflow-hidden border border-[#430DFF]/12 shadow-lg mb-8">
              <img src={post.coverImage} alt={post.title[lang]} className="w-full max-h-[480px] object-cover" />
            </div>
          )}

          {post.content[lang].filter(Boolean).map((para, i) => (
            <p key={i} className="text-base sm:text-lg text-[#140836]/85 leading-relaxed">
              {para}
            </p>
          ))}

          {(service || caseStudy) && (
            <div className="mt-12 pt-8 border-t border-[#430DFF]/12 grid sm:grid-cols-2 gap-4">
              {service && (
                <Link
                  to={lp(`/services/${service.slug}`, lang)}
                  className="rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/15 p-6 hover:border-[#430DFF] transition-colors"
                >
                  <span className="font-mono-label text-[11px] uppercase text-[#430DFF]">
                    {lang === 'en' ? 'Related Service' : 'الخدمة المرتبطة'}
                  </span>
                  <div className="font-display text-lg font-bold text-[#140836] mt-1 flex items-center justify-between">
                    <span>{service.title[lang]}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#430DFF]" />
                  </div>
                </Link>
              )}

              {caseStudy && (
                <Link
                  to={lp(`/work/${caseStudy.id}`, lang)}
                  className="rounded-2xl bg-[#F7F4FF] border border-[#430DFF]/15 p-6 hover:border-[#430DFF] transition-colors"
                >
                  <span className="font-mono-label text-[11px] uppercase text-[#430DFF]">
                    {lang === 'en' ? 'Related Case Study' : 'دراسة الحالة المرتبطة'}
                  </span>
                  <div className="font-display text-lg font-bold text-[#140836] mt-1 flex items-center justify-between">
                    <span>{caseStudy.client}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#430DFF]" />
                  </div>
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
