'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, CalendarHeart } from 'lucide-react';
import { servicesData } from '@/data/services';
import { clinicData } from '@/data/clinic';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedSection from '@/components/ui/AnimatedSection';

function AppointmentForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get('service') || '';
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      service: defaultService
    }
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    // DEMO MODE: Simulate API call for 1.5 seconds
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
      {/* Decorative background for the form */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50 dark:bg-cyan-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request an Appointment</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">Fill out the form below and we will contact you to confirm your appointment.</p>
        
        <AnimatePresence>
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-800 rounded-2xl p-8 text-center py-16"
            >
              <div className="mx-auto w-16 h-16 bg-teal-100 dark:bg-teal-800 rounded-full flex items-center justify-center mb-4 text-teal-600 dark:text-teal-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Request Sent Successfully!</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Thank you for choosing Krishna Dental Clinic. Our team will contact you shortly to confirm your appointment time.
              </p>
            </motion.div>
          ) : (
            <motion.form 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onSubmit)} 
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name *</label>
                  <input 
                    id="name"
                    type="text" 
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Mobile Number *</label>
                  <input 
                    id="phone"
                    type="tel" 
                    {...register("phone", { 
                      required: "Phone number is required",
                      pattern: {
                        value: /^[0-9]{10,12}$/,
                        message: "Please enter a valid phone number"
                      }
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow"
                    placeholder="+91 9876543210"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                  <input 
                    id="email"
                    type="email" 
                    {...register("email", { 
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Service Required</label>
                  <select 
                    id="service"
                    {...register("service")}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow appearance-none"
                  >
                    <option value="">Select a service (Optional)</option>
                    {servicesData.map(service => (
                      <option key={service.id} value={service.slug}>{service.name}</option>
                    ))}
                    <option value="other">Other / Not Sure</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Date *</label>
                  <input 
                    id="date"
                    type="date" 
                    {...register("date", { required: "Date is required" })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow"
                  />
                  {errors.date && <p className="mt-1 text-sm text-red-500">{errors.date.message}</p>}
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Time</label>
                  <select 
                    id="time"
                    {...register("time")}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow appearance-none"
                  >
                    <option value="">Any Time</option>
                    <option value="Morning (10AM - 1PM)">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Evening (5PM - 9PM)">Evening (5:00 PM - 9:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message (Optional)</label>
                <textarea 
                  id="message"
                  {...register("message")}
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-slate-900 dark:text-white transition-shadow resize-none"
                  placeholder="Describe your dental issue or any specific requirements..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 px-6 text-lg font-bold text-white bg-gradient-to-r from-cyan-600 to-teal-500 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  'Book Appointment'
                )}
              </button>
              
              <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
                By submitting this form, you agree to be contacted by Krishna Dental Clinic regarding your appointment.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function AppointmentPage() {
  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Book an Appointment" 
          subtitle="Schedule your visit to Krishna Dental Clinic." 
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Info Sidebar */}
          <AnimatedSection direction="left" className="lg:col-span-1">
            <div className="bg-gradient-to-br from-cyan-600 to-teal-500 p-8 rounded-3xl text-white shadow-xl h-full flex flex-col">
              <CalendarHeart className="w-12 h-12 mb-6 opacity-80" />
              <h3 className="text-2xl font-bold mb-4">Fast & Easy Booking</h3>
              <p className="text-cyan-50 mb-8 leading-relaxed">
                We value your time. Request an appointment online and our team will get back to you within hours to confirm your slot.
              </p>
              
              <div className="mt-auto space-y-6 pt-8 border-t border-cyan-400/30">
                <div>
                  <h4 className="font-semibold text-cyan-100 mb-1">Emergency?</h4>
                  <p className="font-bold text-xl">{clinicData.contact.phoneDisplay}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-100 mb-1">Clinic Timings</h4>
                  <p>{clinicData.timings.displayText}</p>
                  <p className="text-amber-300 font-medium">{clinicData.timings.sunday}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
          
          {/* Form */}
          <AnimatedSection direction="right" className="lg:col-span-2">
            <Suspense fallback={<div className="bg-white p-12 rounded-3xl text-center">Loading form...</div>}>
              <AppointmentForm />
            </Suspense>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
