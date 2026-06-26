import Image from 'next/image';
import { clinicData } from '@/data/clinic';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';

export const metadata = {
  title: 'About Us',
  description: 'Learn about Krishna Dental Clinic, our expert doctors, and our commitment to providing the best dental care in Kandivali East, Mumbai.',
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="About Us" subtitle="Get to know our clinic and our experienced team." />

        <div className="mt-16 flex flex-col lg:flex-row gap-12 items-center">
          <AnimatedSection direction="left" className="w-full lg:w-1/2">
            <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/clinic-interior.png" 
                alt="Krishna Dental Clinic Interior"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          
          <AnimatedSection direction="right" className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Welcome to <span className="text-cyan-600">{clinicData.name}</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              At Krishna Dental Clinic, we believe that a healthy smile is the foundation of overall well-being. Located in the heart of Kandivali East, our modern clinic is equipped with state-of-the-art technology to provide you with the highest standard of dental care.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Led by {clinicData.doctor.name}, our team of experienced professionals is dedicated to ensuring your visit is comfortable, pain-free, and effective. Whether you need a routine check-up, advanced cosmetic dentistry, or emergency care, we are here for you.
            </p>
            
            <div className="bg-cyan-50 dark:bg-slate-800 p-6 rounded-2xl border border-cyan-100 dark:border-slate-700 mt-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Meet {clinicData.doctor.name}</h3>
              <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mb-4">{clinicData.doctor.qualification}</p>
              <p className="text-slate-600 dark:text-slate-300">
                {clinicData.doctor.bio} With over {clinicData.stats.yearsExperience} years of experience, Dr. Sharma has successfully treated thousands of patients, bringing healthy and beautiful smiles to the community.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
      
      <div className="mt-20">
        <WhyChooseUs />
      </div>
    </div>
  );
}
