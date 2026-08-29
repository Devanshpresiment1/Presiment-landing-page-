import React, { useEffect } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { articles } from '../data/articles';
import { WhatsAppButton } from '../components/common/WhatsAppButton';
import { FadeInView } from '../components/animations/FadeInView';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <main className="pt-32 pb-24 min-h-screen bg-black text-[#E1E0CC] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md px-6">
          <span className="text-xs uppercase tracking-widest font-mono text-[#B9A77A]">404 Journal Entry</span>
          <h1 className="text-3xl font-bold text-white">Article Not Found</h1>
          <p className="text-sm text-gray-400">The requested B2B insight article could not be located.</p>
          <button
            onClick={() => navigate('/insights')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#DEDBC8] text-black"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 pb-24 min-h-screen bg-black text-[#E1E0CC]">
      <article className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Back Link */}
        <div className="mb-8">
          <RouterLink
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to B2B Articles</span>
          </RouterLink>
        </div>

        {/* Header Block */}
        <FadeInView>
          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest font-mono text-[#B9A77A] bg-[#1A1A1A] px-3.5 py-1.5 rounded-full border border-[#2A2A2A]">
                {article.category}
              </span>
              <span className="text-xs font-mono text-gray-500">
                {article.publishedDate}
              </span>
              {article.readingTime && (
                <span className="text-xs font-mono text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readingTime}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.15]">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed border-l-2 border-[#B9A77A] pl-4 italic">
              {article.excerpt}
            </p>
          </div>
        </FadeInView>

        {/* Cover Image */}
        <FadeInView delay={0.1}>
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-[#101010] border border-[#1A1A1A] mb-12">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </FadeInView>

        {/* Article Body Content */}
        <FadeInView delay={0.2}>
          <div className="prose prose-invert max-w-none text-gray-300 space-y-6 font-light leading-relaxed text-sm md:text-base border-b border-[#1A1A1A] pb-16 mb-16">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-2xl font-bold text-white tracking-tight pt-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('#### ')) {
                return (
                  <h4 key={index} className="text-lg font-semibold text-[#DEDBC8] pt-2">
                    {paragraph.replace('#### ', '')}
                  </h4>
                );
              }
              if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
                return (
                  <p key={index} className="bg-[#101010] p-6 rounded-2xl border border-[#2A2A2A] text-sm text-[#DEDBC8] italic">
                    {paragraph.replace(/\*/g, '')}
                  </p>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </FadeInView>

        {/* WhatsApp Callout Card */}
        <FadeInView delay={0.3}>
          <div className="bg-[#101010] rounded-3xl p-8 md:p-10 border border-[#2A2A2A] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest font-mono text-[#B9A77A]">
                COMMERCIAL INQUIRIES
              </span>
              <h3 className="text-xl font-bold text-white">
                Discuss market requirements with our desk
              </h3>
              <p className="text-xs text-gray-400">
                Have questions about sourcing this trend or custom fabric options?
              </p>
            </div>

            <WhatsAppButton
              variant="primary"
              size="md"
              message={`Hi, I read your article "${article.title}" and would like to discuss B2B requirements.`}
            >
              Discuss on WhatsApp
            </WhatsAppButton>
          </div>
        </FadeInView>
      </article>
    </main>
  );
};
