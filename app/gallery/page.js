'use client';
import { useState } from 'react';
import Image from 'next/image';
import { galleryData } from '@/data/reviews';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('all');
  
  const tabs = [
    { id: 'all', label: 'All Photos' },
    { id: 'clinic', label: 'Clinic Interior' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'results', label: 'Results' },
  ];

  const filteredImages = activeTab === 'all' 
    ? galleryData.clinic 
    : galleryData.clinic.filter(img => img.category === activeTab);

  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Our Gallery" 
          subtitle="Take a tour of our state-of-the-art clinic and see the beautiful smiles we've created." 
        />

        <div className="mt-12 mb-10 flex flex-wrap justify-center gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.id 
                  ? 'bg-cyan-600 text-white shadow-md' 
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-cyan-50 dark:hover:bg-cyan-900/30 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <AnimatedSection key={`${image.src}-${index}`} delay={index * 0.1}>
              <div className="relative group rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 dark:bg-slate-800 shadow-sm">
                <Image 
                  src={image.src} 
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6">
                    <p className="text-white font-semibold text-lg">{image.alt}</p>
                    <p className="text-cyan-300 text-sm capitalize">{image.category}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
