'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { reviewsData } from '@/data/reviews';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  
  const reviews = reviewsData.reviews;
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex + itemsPerView >= reviews.length ? 0 : prevIndex + 1
    );
  }, [itemsPerView, reviews.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? Math.max(0, reviews.length - itemsPerView) : prevIndex - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="What Our Patients Say" 
          subtitle="Real reviews from our happy patients on Google."
        />

        <div className="relative mt-16 max-w-6xl mx-auto">
          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-6 z-10 hidden md:block">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:scale-110 transition-all border border-slate-100 dark:border-slate-700"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-6 z-10 hidden md:block">
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:scale-110 transition-all border border-slate-100 dark:border-slate-700"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="overflow-hidden px-2 py-4">
            <motion.div 
              className="flex gap-6"
              animate={{ x: `calc(-${currentIndex * (100 / itemsPerView)}% - ${currentIndex * (1.5 / itemsPerView)}rem)` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {reviews.map((review) => (
                <div 
                  key={review.id} 
                  className={`flex-shrink-0 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]`}
                >
                  <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-8 h-full flex flex-col border border-slate-100 dark:border-slate-700 relative">
                    <Quote className="absolute top-6 right-6 w-10 h-10 text-cyan-100 dark:text-cyan-900/30" />
                    
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`} />
                      ))}
                    </div>
                    
                    <p className="text-slate-700 dark:text-slate-300 italic mb-6 flex-grow relative z-10">
                      "{review.text}"
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-sm">
                          {review.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white text-sm">{review.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{review.date}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 rounded-full">
                        {review.service}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Mobile dots */}
          <div className="flex justify-center gap-2 mt-8 md:hidden">
            {[...Array(Math.ceil(reviews.length / itemsPerView))].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i * itemsPerView)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  Math.floor(currentIndex / itemsPerView) === i 
                    ? 'bg-cyan-600 w-6' 
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
