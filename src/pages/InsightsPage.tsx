import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowUpRight, Clock, Calendar, Search } from 'lucide-react';
import { articles } from '../data/articles';
import { SectionHeader } from '../components/common/SectionHeader';
import { FadeInView } from '../components/animations/FadeInView';
import { B2BCtaSection } from '../components/sections/B2BCtaSection';

export const InsightsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="pt-28 pb-20 min-h-screen bg-black text-[#E1E0CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <SectionHeader
          label="B2B Industry Journal"
          segments={[
            { text: 'Insights &' },
            { text: 'market intelligence', isSerifItalic: true },
            { text: 'for buyers.' },
          ]}
          description="In-depth analysis on ethnic wear commercial trends, supply chain planning, and garment construction quality."
        />

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-16 relative">
          <input
            type="text"
            placeholder="Search articles by trend, fabric, or topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#101010] border border-[#2A2A2A] rounded-full pl-12 pr-6 py-3.5 text-sm text-white focus:outline-none focus:border-[#DEDBC8] transition-colors"
          />
          <Search className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {filteredArticles.map((article, index) => (
            <FadeInView key={article.id} delay={index * 0.1}>
              <RouterLink
                to={`/insights/${article.slug}`}
                className="group flex flex-col bg-[#101010] rounded-2xl overflow-hidden border border-[#1A1A1A] hover:border-[#2A2A2A] transition-all duration-500 h-full"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md border border-[#2A2A2A] px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-[#B9A77A]">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-[11px] text-gray-500 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.publishedDate}
                      </span>
                      {article.readingTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {article.readingTime}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#DEDBC8] transition-colors leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-xs text-gray-400 font-light line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1A1A1A] flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#DEDBC8] group-hover:text-white transition-colors">
                    <span>Read Full Article</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </RouterLink>
            </FadeInView>
          ))}
        </div>
      </div>

      <B2BCtaSection />
    </main>
  );
};
