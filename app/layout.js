import { Inter, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingButtons from '@/components/shared/FloatingButtons';
import BackToTop from '@/components/shared/BackToTop';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://krishnadentalclinic.com'),
  title: {
    default: 'Krishna Dental Clinic | Best Dentist in Kandivali East, Mumbai',
    template: '%s | Krishna Dental Clinic',
  },
  description:
    'Krishna Dental Clinic offers professional dental care in Kandivali East, Mumbai. Services include root canal, teeth cleaning, whitening, braces, implants & more. Rated 4.7/5 on Google. Book your appointment today!',
  keywords: [
    'dentist in Kandivali East',
    'best dental clinic in Kandivali',
    'root canal treatment Kandivali',
    'teeth cleaning Kandivali',
    'dental clinic near me',
    'Krishna Dental Clinic',
    'dentist Mumbai',
    'affordable dentist Kandivali',
    'teeth whitening Mumbai',
    'braces Kandivali East',
  ],
  authors: [{ name: 'Krishna Dental Clinic' }],
  creator: 'Krishna Dental Clinic',
  publisher: 'Krishna Dental Clinic',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://krishnadentalclinic.com',
    siteName: 'Krishna Dental Clinic',
    title: 'Krishna Dental Clinic | Best Dentist in Kandivali East, Mumbai',
    description:
      'Professional dental care for your entire family. Root canal, teeth cleaning, whitening, braces, implants & more. Rated 4.7/5. Book now!',
    images: [
      {
        url: '/images/hero-clinic.png',
        width: 1200,
        height: 630,
        alt: 'Krishna Dental Clinic - Modern Dental Care in Kandivali East',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krishna Dental Clinic | Best Dentist in Kandivali East',
    description:
      'Professional dental care for your entire family. Rated 4.7/5 on Google. Book your appointment today!',
    images: ['/images/hero-clinic.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://krishnadentalclinic.com',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'Krishna Dental Clinic',
    alternateName: 'कृष्ण डेंटल क्लिनिक',
    image: 'https://krishnadentalclinic.com/images/hero-clinic.png',
    url: 'https://krishnadentalclinic.com',
    telephone: '+919561862523',
    email: 'info@krishnadentalclinic.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'No-2, Shop No.2 Jay Bajrang Chawl, 2, Vadar Pada Road Number 2',
      addressLocality: 'Kandivali East',
      addressRegion: 'Maharashtra',
      postalCode: '400101',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '19.2094',
      longitude: '72.8537',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '13:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '17:00',
        closes: '21:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.7',
      bestRating: '5',
      ratingCount: '150',
    },
    priceRange: '₹₹',
    medicalSpecialty: 'Dentistry',
    availableService: [
      'Root Canal Treatment',
      'Teeth Cleaning',
      'Teeth Whitening',
      'Dental Implants',
      'Braces',
      'Crown and Bridge',
      'Kids Dentistry',
      'Emergency Dental Care',
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0891b2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${dmSans.variable} font-[family-name:var(--font-dm-sans)] antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingButtons />
        <BackToTop />
      </body>
    </html>
  );
}
