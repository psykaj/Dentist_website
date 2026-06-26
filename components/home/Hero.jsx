'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Star, Users, Calendar, Award } from 'lucide-react';
import { clinicData } from '@/data/clinic';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-cyan-900/20">
      <div className="container mx-auto px-4 lg:px-8 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Content */}
          <motion.div 
            className="w-full lg:w-[60%] flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 font-medium text-sm">
                <Star className="w-4 h-4 fill-current" />
                Rated {clinicData.rating.score}/{clinicData.rating.total} on Google
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-teal-500">Healthy Smiles</span>
              <br />
              Start Here
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl">
              {clinicData.subTagline}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Link 
                href="/appointment"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-cyan-600 to-teal-500 rounded-full hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:-translate-y-1"
              >
                Book Appointment
              </Link>
              <a 
                href={`tel:${clinicData.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-cyan-600 dark:text-cyan-400 border-2 border-cyan-600 dark:border-cyan-500 rounded-full hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href={`https://wa.me/${clinicData.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-[#25D366] rounded-full hover:bg-[#20bd5a] hover:shadow-lg hover:shadow-[#25D366]/30 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 pt-8 mt-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{clinicData.stats.yearsExperience}+ Years</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{clinicData.stats.happyPatients}+</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Happy Patients</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{clinicData.stats.rating} Rating</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Google Reviews</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            className="w-full lg:w-[40%] flex justify-center relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[450px] lg:h-[450px] xl:w-[550px] xl:h-[550px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-teal-300 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-blob opacity-70 blur-xl"></div>
              <div className="absolute inset-2 bg-white dark:bg-slate-800 rounded-full shadow-2xl overflow-hidden border-4 border-white dark:border-slate-700 z-10">
                <Image
                  src="/images/happy-smile.png"
                  alt="Healthy Smile"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Floating element */}
              <motion.div 
                className="absolute -right-4 top-1/4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-20 hidden md:flex items-center gap-3"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="p-2 bg-cyan-100 dark:bg-cyan-900/50 rounded-full text-cyan-600 dark:text-cyan-400">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Next Available</p>
                  <p className="font-bold text-slate-900 dark:text-white">Book Today</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-cyan-100/40 dark:bg-cyan-900/10 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
