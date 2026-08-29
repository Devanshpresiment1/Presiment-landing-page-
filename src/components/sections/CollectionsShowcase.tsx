import React, { useState } from 'react';
import { Eye, Sparkles, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';
import { Product } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { ProductModal } from '../common/ProductModal';
import { FadeInView } from '../animations/FadeInView';

export const CollectionsShowcase: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="collections" className="relative pt-16 pb-12 md:pt-24 md:pb-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#8C733E]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-[#7A0026]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          label="Commercial Lineup"
          segments={[
            { text: 'Curated' },
            { text: 'suiting & ethnic range', isSerifItalic: true },
            { text: 'for discerning buyers.' },
          ]}
          description="Designed around current commercial market demand. Explore our master silhouettes crafted for luxury boutiques, multi-brand outlets, and volume distributors across India."
        />

        {/* Mobile Swipe Hint Indicator */}
        <div className="flex items-center justify-between mb-4 sm:hidden text-xs font-mono text-[#8C733E] font-bold">
          <span>Swipe Side-by-Side →</span>
          <span className="flex items-center gap-1">
            <span>{products.length} Products</span>
            <ChevronRight className="w-3.5 h-3.5 animate-pulse text-[#8C733E]" />
          </span>
        </div>

        {/* Product Cards: Side-by-Side Horizontal Row on Mobile, Grid on Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 lg:gap-10 sm:overflow-visible sm:pb-0">
          {products.map((product, index) => (
            <div key={product.id} className="w-[82vw] sm:w-auto shrink-0 snap-center">
              <FadeInView delay={index * 0.04}>
                <div className="group relative glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col h-full bg-white/90 border border-black/10">
                  {/* Image Aspect Box */}
                  <div
                    onClick={() => setSelectedProduct(product)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {product.featured && (
                      <div className="absolute top-4 right-4 bg-[#8C733E] text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg border border-white/20">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured</span>
                      </div>
                    )}

                    {/* View Details Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye className="w-4 h-4 text-[#8C733E]" />
                        Inspect Silhouette
                      </span>
                    </div>
                  </div>

                  {/* Card Content (Crisp Dark Text) */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2">
                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="text-base sm:text-lg font-bold text-[#1A181C] tracking-tight cursor-pointer hover:text-[#8C733E] transition-colors leading-snug line-clamp-1"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#38343C] font-normal line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* WhatsApp Direct Action */}
                    <div className="pt-2">
                      <WhatsAppButton
                        productName={product.name}
                        variant="secondary"
                        size="sm"
                        fullWidth
                      >
                        Enquire on WhatsApp
                      </WhatsAppButton>
                    </div>
                  </div>
                </div>
              </FadeInView>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
