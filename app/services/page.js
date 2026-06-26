import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { servicesData } from '@/data/services';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Our Services',
  description: 'Explore our wide range of dental services including root canals, teeth whitening, implants, braces, and more at Krishna Dental Clinic.',
};

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Our Dental Services" 
          subtitle="We offer comprehensive dental care using advanced technology to give you a healthy, confident smile." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {servicesData.map((service, index) => {
            const IconComponent = LucideIcons[service.icon] || LucideIcons.Smile;
            
            return (
              <AnimatedSection key={service.id} delay={index * 0.1}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 h-full flex flex-col group">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-100 to-teal-50 dark:from-cyan-900/40 dark:to-teal-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {service.name}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">
                    {service.shortDescription}
                  </p>
                  
                  <Link 
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-cyan-600 dark:text-cyan-400 font-semibold hover:text-teal-600 dark:hover:text-teal-400 mt-auto"
                  >
                    Learn More 
                    <LucideIcons.ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}
