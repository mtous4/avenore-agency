import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS, lp, SERVICES, WORK_CASES, type Lang } from '../data/avenoreData';
import { usePageSeo } from '../hooks/usePageSeo';

export const BlogPostPage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const service = SERVICES.find((s) => s.slug === post.relatedServiceSlug);
  const caseStudy = WORK_CASES.find((c) => c.id === post.relatedCaseId);

  usePageSeo({
    lang,
    titleEn: `${post.title.en} | Avenore Blog`,
    titleAr: `${post.title.ar} | مدونة أفينور`,
    descEn: post.excerpt.en,
    descAr: post.excerpt.ar,
  });

  return (
    <div className="bg-white">
      <section className="py-16 sm:py-24 bg-[#140542] bg-avenore-grid-dark text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <Link
            to={lp('/blog', lang)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-[0.14em] text-[#00F6FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Blog' : 'العودة إلى المدونة'}</span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-mono-label text-[#00F6FF] mb-4">
            <span className="px-3 py-1 rounded-full bg-white/10">{post.category[lang]}</span>
            <span className="text-white/70">
              {post.date} • {post.readTime[lang]}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold">
            {post.title[lang]}
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 space-y-6">
          {post.content[lang].map((para, i) => (
            <p key={i} className="text-base sm:text-lg text-[#140836]/85 leading-relaxed">
              {para}
            </p>
          ))}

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
        </div>
      </section>
    </div>
  );
};
