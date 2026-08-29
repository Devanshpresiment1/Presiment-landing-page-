import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight, Clock, Calendar, ChevronRight } from 'lucide-react';
import { articles } from '../../data/articles';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';

export const InsightsSection: React.FC = () => {
  const featuredArticles = articles.slice(0, 3);

  return (
    <section id="insights" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <SectionHeader
          label="B2B Knowledge & Market Intelligence"
          segments={[
            { text: 'Commercial' },
            { text: 'market insights', isSerifItalic: true },
            { text: 'for buyers.' },
          ]}
          description="Actionable intelligence on men's ethnic wear trends, fabric quality inspection, lead times, and retail inventory optimization."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 md:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe Insights Side-by-Side →</span>
          <ChevronRight className="w-3.5 h-3.5 animate-pulse" />
        </div>

        {/* Articles Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0">
          {featuredArticles.map((article, index) => (
            <div key={article.id} className="w-[85vw] md:w-auto shrink-0 snap-center">
              <FadeInView delay={index * 0.1}>
                <RouterLink
                  to={`/insights/${article.slug}`}
                  className="group flex flex-col glass-card glass-card-hover rounded-3xl overflow-hidden h-full shadow-lg bg-white/90 border border-black/10"
                >
                  {/* Image Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-black/10 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-[#8C733E] font-bold shadow-xs">
                      {article.category}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-[11px] text-[#524E58] font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#8C733E]" />
                          {article.publishedDate}
                        </span>
                        {article.readingTime && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#8C733E]" />
                            {article.readingTime}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-[#1A181C] tracking-tight group-hover:text-[#8C733E] transition-colors leading-snug line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-xs text-[#38343C] font-normal line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>

                    {/* Read Link */}
                    <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#1A181C] group-hover:text-[#8C733E] font-bold transition-colors">
                      <span>Read Article</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </RouterLink>
              </FadeInView>
            </div>
          ))}
        </div>

        {/* View All Insights Button */}
        <div className="text-center pt-4">
          <RouterLink
            to="/insights"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest glass-pill text-[#1A181C] hover:text-[#8C733E] hover:border-[#8C733E] transition-all shadow-md bg-white"
          >
            <span>Browse All B2B Articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </RouterLink>
        </div>
      </div>
    </section>
  );
};
