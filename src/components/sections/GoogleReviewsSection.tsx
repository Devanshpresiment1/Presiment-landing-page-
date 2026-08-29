import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';

interface Review {
  id: string;
  name: string;
  rating: number;
  age: string;
  source: string;
  text: string;
}

export const GoogleReviewsSection: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 'rev-1',
      name: 'PacificSoldier',
      rating: 5,
      age: '2 weeks ago',
      source: 'Google Review',
      text: '“Great experience with presiment. Blazers, wholesale collection kaafi premium hai. Fabric quality aur finishing bahut achchi lagi. Wholesale buyers ke liye time saving jagah hai.”',
    },
    {
      id: 'rev-2',
      name: 'Ramlakhan8449',
      rating: 5,
      age: '3 weeks ago',
      source: 'Google Review',
      text: '“Very professional manufacturer of men\'s ethnic wear. We ordered multiple designs including Indo Western and Jodhpuri suits. Product quality, finishing and packaging were excellent. Looking forward to a long-term business relationship.”',
    },
    {
      id: 'rev-3',
      name: 'Vikas Jain',
      rating: 5,
      age: '3 weeks ago',
      source: 'Google Review',
      text: '“Sherwani aur Jodhpuri collection bahut unique mila. Har design latest trend ke hisaab se tha. Quality aur stitching dekhkar kaafi impress hua. Price bhi quality ke hisaab se genuine hai.”',
    },
    {
      id: 'rev-4',
      name: 'Vivek Jaiswal',
      rating: 5,
      age: '3 weeks ago',
      source: 'Google Review',
      text: '“Indo Western aur 5 Pc Suit liya tha. Collection bahut premium tha aur fitting bhi perfect mili. Fabric aur finishing dono top class the. Staff ne achhe se guide kiya. Men\'s ethnic wear ke liye definitely recommend karunga.”',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  
  const minSwipeDistance = 40;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = reviews.length;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  };

  // Autoplay Effect (4 seconds)
  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 4000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentIndex]);

  // Touch Swipe Handlers for Mobile
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <section id="testimonials" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-8 md:space-y-10">
        
        {/* Section Header */}
        <SectionHeader
          segments={[
            { text: 'What Our' },
            { text: 'Buyers Say.', isSerifItalic: true },
          ]}
          description="Real Google reviews from buyers and customers who experienced PRESIMENT’s quality, finishing and service."
        />

        {/* Carousel Container (Centered 1 Card View) */}
        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Main Slide Window */}
          <div className="overflow-hidden rounded-3xl p-1">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="w-full shrink-0 px-2"
                >
                  <div className="glass-card rounded-3xl p-6 sm:p-10 bg-white/95 border border-black/10 shadow-lg flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-xl hover:border-[#8C733E]/30 min-h-[260px]">
                    
                    {/* Card Header: Reviewer Name, Stars, Google Badge */}
                    <div className="space-y-3 border-b border-black/10 pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {/* Google Icon Badge */}
                          <div className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center shadow-2xs font-bold text-sm text-[#4285F4]">
                            G
                          </div>
                          <div>
                            <h4 className="font-bold text-base sm:text-lg text-[#1A181C] leading-none">
                              {rev.name}
                            </h4>
                            <span className="text-[11px] font-mono text-gray-500 block mt-1">
                              {rev.source} • {rev.age}
                            </span>
                          </div>
                        </div>

                        {/* Verified Google Badge Pill */}
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A0026] font-bold bg-[#7A0026]/5 px-3 py-1 rounded-full border border-[#7A0026]/15">
                          Verified Buyer
                        </span>
                      </div>

                      {/* 5 Gold Stars Rating */}
                      <div className="flex items-center gap-1 pt-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C4A759] text-[#C4A759]" />
                        ))}
                      </div>
                    </div>

                    {/* Review Body Text */}
                    <p className="text-sm sm:text-base text-[#38343C] font-normal leading-relaxed italic flex-1">
                      {rev.text}
                    </p>

                    {/* Bottom Accent */}
                    <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#8C733E] border-t border-black/5">
                      <span>PRESIMENT Verified Google Review</span>
                      <span className="font-bold">5.0 / 5.0 ★</span>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Minimal Previous / Next Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 -left-4 sm:-left-6 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-black/15 text-[#1A181C] hover:text-[#7A0026] flex items-center justify-center shadow-lg transition-all focus:outline-none hover:scale-105 active:scale-95"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-black/15 text-[#1A181C] hover:text-[#7A0026] flex items-center justify-center shadow-lg transition-all focus:outline-none hover:scale-105 active:scale-95"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 pt-6">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full focus:outline-none ${
                  currentIndex === idx
                    ? 'w-7 h-2.5 bg-[#7A0026]'
                    : 'w-2.5 h-2.5 bg-black/20 hover:bg-black/40'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* CTA Button Below Carousel */}
        <FadeInView delay={0.2}>
          <div className="text-center pt-2">
            <a
              href="https://www.google.com/search?q=PRESIMENT+Gandhi+Nagar+Delhi+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-white/90 text-[#1A181C] hover:text-[#7A0026] px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider border border-black/15 shadow-md hover:shadow-xl transition-all duration-300 active:scale-95"
            >
              <span>Read More Reviews on Google</span>
              <ExternalLink className="w-4 h-4 text-[#8C733E]" />
            </a>
          </div>
        </FadeInView>

      </div>
    </section>
  );
};
