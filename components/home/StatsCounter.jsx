'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { clinicData } from '@/data/clinic';
import { Award, Users, Plus, Star } from 'lucide-react';

function Counter({ end, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else if (progress >= 1 && end % 1 !== 0) { // For floating point like 4.7
           setCount(end);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  const stats = [
    { label: 'Years Experience', value: clinicData.stats.yearsExperience, suffix: '+', icon: Award },
    { label: 'Happy Patients', value: clinicData.stats.happyPatients, suffix: '+', icon: Users },
    { label: 'Treatments', value: clinicData.stats.treatments, suffix: '+', icon: Plus },
    { label: 'Google Rating', value: clinicData.stats.rating, suffix: '', icon: Star },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-cyan-700 to-teal-600 relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white opacity-5 blur-2xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-white opacity-5 blur-2xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-white/20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white mb-4 backdrop-blur-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-md">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </h4>
                <p className="text-cyan-100 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
