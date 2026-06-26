'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Globe,
  Stethoscope,
  Heart,
} from 'lucide-react';
import { clinicData, navigationLinks } from '@/data/clinic';
import { servicesData as services } from '@/data/services';

const topServices = services.slice(0, 6);

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: clinicData.social.instagram, hoverColor: 'hover:text-pink-400' },
  { name: 'Facebook', icon: Facebook, href: clinicData.social.facebook, hoverColor: 'hover:text-blue-400' },
  { name: 'Youtube', icon: Youtube, href: clinicData.social.youtube, hoverColor: 'hover:text-red-400' },
  { name: 'LinkedIn', icon: Linkedin, href: clinicData.social.linkedin, hoverColor: 'hover:text-blue-300' },
  { name: 'Google', icon: Globe, href: clinicData.social.google, hoverColor: 'hover:text-amber-400' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-900 dark:bg-slate-950">
      {/* Top gradient border */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-teal-500" />

      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-cyan-600/5 blur-3xl" />

      {/* ═══════════ Main Grid ═══════════ */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* ─── Column 1: Brand ─── */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link href="/" className="group mb-5 inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-700 shadow-lg shadow-cyan-600/25 transition-transform group-hover:scale-105">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight text-white">
                  Krishna
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-cyan-400">
                  Dental Clinic
                </span>
              </div>
            </Link>

            <p className="mb-6 max-w-xs text-sm leading-relaxed text-slate-400">
              {clinicData.description}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-700 hover:shadow-lg ${social.hoverColor}`}
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ─── Column 2: Quick Links ─── */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-400"
                  >
                    <span className="mr-2 h-1 w-1 rounded-full bg-cyan-600" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ─── Column 3: Services ─── */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="space-y-3">
              {topServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-400"
                  >
                    <span className="mr-2 h-1 w-1 rounded-full bg-cyan-600" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ─── Column 4: Contact Info ─── */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={clinicData.address.mapEmbedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-slate-400 transition-colors hover:text-cyan-400"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{clinicData.address.full}</span>
                </a>
              </li>

              <li>
                <a
                  href={`tel:${clinicData.contact.phone.replace(/\s/g, '')}`}
                  className="group flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-cyan-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{clinicData.contact.phoneDisplay}</span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${clinicData.contact.email}`}
                  className="group flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-cyan-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                  <span>{clinicData.contact.email}</span>
                </a>
              </li>

              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                <div className="space-y-1">
                  <p>{clinicData.timings.displayText}</p>
                  <p className="text-red-400">{clinicData.timings.sunday}</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* ═══════════ Bottom Bar ═══════════ */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-slate-500">
            © {currentYear} {clinicData.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-xs text-slate-500">
            Made with{' '}
            <Heart className="h-3 w-3 fill-red-500 text-red-500" /> in{' '}
            {clinicData.city}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-xs text-slate-500 transition-colors hover:text-cyan-400"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/terms"
              className="text-xs text-slate-500 transition-colors hover:text-cyan-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
