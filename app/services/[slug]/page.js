import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import * as LucideIcons from 'lucide-react';
import { servicesData } from '@/data/services';
import AnimatedSection from '@/components/ui/AnimatedSection';

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  
  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const IconComponent = LucideIcons[service.icon] || LucideIcons.Smile;

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <Link href="/services" className="inline-flex items-center text-cyan-600 hover:text-cyan-700 mb-8 font-medium">
          <LucideIcons.ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">
                  {service.name}
                </h1>
              </div>
              
              <div className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden mb-8 shadow-lg">
                <Image 
                  src={service.image || "/images/hero-clinic.png"} 
                  alt={service.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
                <p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Benefits of {service.name}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                    <LucideIcons.CheckCircle2 className="w-6 h-6 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">{benefit}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Our Procedure</h2>
              <div className="space-y-6 mb-12">
                {service.procedure.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center text-cyan-700 dark:text-cyan-400 font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="pt-2 text-slate-700 dark:text-slate-300">
                      {step}
                    </div>
                  </div>
                ))}
              </div>
              
              {service.faqs && service.faqs.length > 0 && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4 mb-12">
                    {service.faqs.map((faq, index) => (
                      <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{faq.question}</h3>
                        <p className="text-slate-600 dark:text-slate-400">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </AnimatedSection>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <AnimatedSection delay={0.2} className="sticky top-24">
              <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Service Details</h3>
                
                <div className="space-y-4 mb-8">
                  {service.duration && (
                    <div className="flex items-center gap-3">
                      <LucideIcons.Clock className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                      <span className="text-slate-700 dark:text-slate-300">Duration: <strong>{service.duration}</strong></span>
                    </div>
                  )}
                  {service.priceRange && (
                    <div className="flex items-center gap-3">
                      <LucideIcons.CreditCard className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                      <span className="text-slate-700 dark:text-slate-300">Price: <strong>{service.priceRange}</strong></span>
                    </div>
                  )}
                </div>
                
                <hr className="border-slate-200 dark:border-slate-700 mb-8" />
                
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Book This Service</h4>
                <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm">
                  Schedule an appointment for your {service.name.toLowerCase()} consultation.
                </p>
                
                <Link 
                  href={`/appointment?service=${service.slug}`}
                  className="w-full inline-flex justify-center items-center px-6 py-4 bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  Book Appointment
                </Link>
                <div className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  Or call us at <a href="tel:+919561862523" className="text-cyan-600 font-semibold hover:underline">+91 95618 62523</a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  );
}
