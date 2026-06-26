import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { clinicData } from '@/data/clinic';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Krishna Dental Clinic. Find our location, phone number, and timings.',
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Contact Us" 
          subtitle="We're here to help you smile brighter. Get in touch with us today." 
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <AnimatedSection direction="left">
            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400 mt-1">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Our Location</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {clinicData.address.full}
                    </p>
                    <a 
                      href={clinicData.address.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 dark:text-cyan-400 font-semibold hover:underline"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400 mt-1">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Call Us</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      <a href={`tel:${clinicData.contact.phone}`} className="hover:text-cyan-600 transition-colors">
                        {clinicData.contact.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400 mt-1">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Email Us</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      <a href={`mailto:${clinicData.contact.email}`} className="hover:text-cyan-600 transition-colors">
                        {clinicData.contact.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-50 dark:bg-cyan-900/30 rounded-xl text-cyan-600 dark:text-cyan-400 mt-1">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Working Hours</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      {clinicData.timings.displayText}
                    </p>
                    <p className="text-red-500 font-medium text-sm mt-1">
                      {clinicData.timings.sunday}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
                <Link 
                  href="/appointment"
                  className="w-full inline-flex justify-center items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-500 text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  Book Appointment Now
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* Map Embed */}
          <AnimatedSection direction="right" className="h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800">
            <iframe 
              src={clinicData.address.mapEmbedUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '500px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Krishna Dental Clinic Location"
            ></iframe>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
