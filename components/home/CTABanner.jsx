'use client';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function CTABanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 via-teal-500 to-cyan-700 z-0"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 z-0"></div>
      
      {/* Abstract Teeth Shapes (subtle) */}
      <svg className="absolute left-[10%] top-[20%] w-24 h-24 text-white opacity-5 rotate-12 z-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.43 2 5.23 3.54 3 6v4a6 6 0 0 0 4.14 5.68A4.98 4.98 0 0 0 12 22a4.98 4.98 0 0 0 4.86-6.32A6 6 0 0 0 21 10V6c-2.23-2.46-5.43-4-9-4zm0 2c2.97 0 5.61 1.25 7.5 3.25V10c0 2.21-1.79 4-4 4a3.99 3.99 0 0 0-3.5 5h-4A3.99 3.99 0 0 0 4.5 14c-2.21 0-4-1.79-4-4V7.25C2.39 5.25 5.03 4 8 4h4z" />
      </svg>
      <svg className="absolute right-[15%] bottom-[15%] w-32 h-32 text-white opacity-5 -rotate-12 z-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.43 2 5.23 3.54 3 6v4a6 6 0 0 0 4.14 5.68A4.98 4.98 0 0 0 12 22a4.98 4.98 0 0 0 4.86-6.32A6 6 0 0 0 21 10V6c-2.23-2.46-5.43-4-9-4zm0 2c2.97 0 5.61 1.25 7.5 3.25V10c0 2.21-1.79 4-4 4a3.99 3.99 0 0 0-3.5 5h-4A3.99 3.99 0 0 0 4.5 14c-2.21 0-4-1.79-4-4V7.25C2.39 5.25 5.03 4 8 4h4z" />
      </svg>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection direction="up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-sm">
              Ready For Your Best Smile?
            </h2>
            <p className="text-xl md:text-2xl text-cyan-50 mb-10 max-w-2xl mx-auto">
              Book your free dental consultation today and take the first step towards perfect oral health.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link 
                href="/appointment"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-teal-700 bg-white rounded-full hover:bg-cyan-50 hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                Book Appointment
              </Link>
              <a 
                href={`tel:${clinicData.contact.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold text-white border-2 border-white rounded-full hover:bg-white/10 hover:scale-105 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
            
            <p className="mt-8 text-cyan-100/80 text-sm">
              *Free consultation available for new patients. Terms apply.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
