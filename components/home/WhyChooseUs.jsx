'use client';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { clinicData } from '@/data/clinic';
import SectionHeading from '@/components/ui/SectionHeading';

export default function WhyChooseUs() {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-cyan-50 dark:bg-slate-800/50">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Why Choose Us" 
          subtitle="Experience world-class dental care with a personalized touch."
        />

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {clinicData.features.map((feature, index) => {
            const IconComponent = LucideIcons[feature.icon] || LucideIcons.CheckCircle;
            
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-transparent hover:border-cyan-100 dark:hover:border-cyan-900/30 hover:shadow-md transition-all group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900/40 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white dark:group-hover:bg-cyan-500 transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
