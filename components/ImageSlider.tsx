'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface ImageSliderProps {
  images: string[];
  title: string;
}

export function ImageSlider({ images, title }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = index * container.clientWidth;
      container.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setCurrentIndex(index);
    }
  };

  const nextSlide = () => {
    if (currentIndex < images.length - 1) {
      scrollToIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      scrollToIndex(currentIndex - 1);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden bg-[#111] group shadow-inner">
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden" 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full h-full snap-center flex-shrink-0 relative">
             <Image 
               src={img} 
               alt={`${title} preview ${i + 1}`} 
               fill
               sizes="(max-width: 768px) 100vw, 50vw"
               priority={i === 0}
               quality={80}
               style={{ objectFit: 'cover' }}
               className="opacity-95 transition-opacity duration-500 hover:opacity-100"
               referrerPolicy="no-referrer"
             />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button 
            suppressHydrationWarning
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 ${currentIndex === 0 ? 'cursor-not-allowed text-white/30' : 'hover:bg-black/80 hover:scale-110'}`}
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            suppressHydrationWarning
            onClick={nextSlide}
            disabled={currentIndex === images.length - 1}
            className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 ${currentIndex === images.length - 1 ? 'cursor-not-allowed text-white/30' : 'hover:bg-black/80 hover:scale-110'}`}
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
            {images.map((_, i) => (
              <button 
                suppressHydrationWarning
                key={i} 
                onClick={() => scrollToIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? 'bg-white scale-125 w-3' : 'bg-white/30 hover:bg-white/60'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
