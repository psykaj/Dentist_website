'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { servicesData } from '@/data/services';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function ServicesPreview() {
  // Only show first 6 services for preview
  const previewServices = servicesData.slice(0, 6);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Our Dental Services" 
          subtitle="Comprehensive dental care for your entire family, using the latest technology and techniques."
        />

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {previewServices.map((service) => {
            const IconComponent = LucideIcons[service.icon] || LucideIcons.Smile;
            
            return (
              <motion.div key={service.id} variants={itemVariants}>
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700 h-full flex flex-col group">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-100 to-teal-50 dark:from-cyan-900/40 dark:to-teal-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {service.name}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow line-clamp-2">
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
              </motion.div>
            );
          })}
        </motion.div>

        <AnimatedSection direction="up" delay={0.4} className="mt-16 text-center">
          <Link 
            href="/services"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-slate-900 dark:text-white bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full hover:border-cyan-600 dark:hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all"
          >
            View All Services
            <LucideIcons.ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
