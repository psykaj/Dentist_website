'use client';

import { motion } from 'framer-motion';

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
    >
      {/* Animated gradient underline decoration */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        className={`mb-6 h-1 w-20 origin-left rounded-full bg-gradient-to-r from-cyan-600 to-cyan-400 ${
          centered ? 'mx-auto origin-center' : ''
        }`}
      />

      {/* Title */}
      <h2
        className={`text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl ${
          light
            ? 'text-white'
            : 'text-slate-900 dark:text-white'
        }`}
      >
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
            centered ? 'mx-auto' : ''
          } ${
            light
              ? 'text-gray-300'
              : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
