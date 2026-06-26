import { Star, Quote } from 'lucide-react';
import { reviewsData } from '@/data/reviews';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Patient Reviews',
  description: 'Read what our patients have to say about their experience at Krishna Dental Clinic.',
};

export default function ReviewsPage() {
  const { summary, reviews } = reviewsData;

  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeading 
          title="Patient Reviews" 
          subtitle="Don't just take our word for it. Here's what our patients have to say." 
        />

        <div className="mt-16 bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700 mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left flex-1">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Excellent</h3>
              <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-8 h-8 ${i < Math.floor(summary.averageRating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`} 
                  />
                ))}
              </div>
              <p className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
                {summary.averageRating} <span className="text-xl font-normal text-slate-500">/ 5</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Based on <strong>{summary.totalReviews}</strong> reviews on {summary.platform}
              </p>
            </div>
            
            <div className="flex-1 w-full max-w-sm">
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = summary.distribution[stars];
                  const percentage = (count / summary.totalReviews) * 100;
                  
                  return (
                    <div key={stars} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-12 text-sm text-slate-600 dark:text-slate-400">
                        {stars} <Star className="w-3 h-3 fill-current" />
                      </div>
                      <div className="flex-grow h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="w-10 text-right text-sm text-slate-500">
                        {count}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <AnimatedSection key={review.id} delay={index * 0.1}>
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 h-full flex flex-col border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                <Quote className="w-8 h-8 text-cyan-100 dark:text-cyan-900/30 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`} />
                  ))}
                </div>
                
                <p className="text-slate-700 dark:text-slate-300 italic mb-6 flex-grow">
                  "{review.text}"
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{review.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{review.date}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400 rounded-full">
                    {review.service}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
