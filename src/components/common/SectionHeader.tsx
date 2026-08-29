import React from 'react';
import { WordsPullUpMultiStyle } from '../animations/WordsPullUpMultiStyle';
import { ScrollRevealText } from '../animations/ScrollRevealText';

interface Segment {
  text: string;
  isSerifItalic?: boolean;
}

interface SectionHeaderProps {
  label?: string;
  segments: Segment[];
  description?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  segments,
  description,
  centered = false,
}) => {
  return (
    <div className={`space-y-4 mb-12 sm:mb-16 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A181C] leading-[1.15]">
        <WordsPullUpMultiStyle segments={segments} />
      </h2>

      {description && (
        <ScrollRevealText delay={0.2}>
          <p className="text-sm sm:text-base md:text-lg text-[#38343C] font-normal leading-relaxed">
            {description}
          </p>
        </ScrollRevealText>
      )}
    </div>
  );
};
