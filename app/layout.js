import { Heebo, Frank_Ruhl_Libre } from 'next/font/google';
import './styles/tokens.css';
import './styles/base.css';
import './styles/header.css';
import './styles/cards.css';
import './styles/show.css';
import './styles/pages.css';
import './styles/footer.css';
import './styles/carousel.css';
import './styles/accessibility.css';
import Header from '../components/Header.js';
import Footer from '../components/Footer.js';
import FloatingWhatsApp from '../components/FloatingWhatsApp.js';
import AccessibilityWidget from '../components/AccessibilityWidget.js';
import CookieBanner from '../components/CookieBanner.js';
import JsonLd from '../components/JsonLd.js';
import { getHomePageStructure, getAllShows, getAllCategories } from '../lib/data';
import {
  SITE_URL,
  SITE_NAME,
  SITE_BRAND,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  buildOrganizationJsonLd,
} from '../lib/seo';

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
  display: 'swap',
});

const frankRuhlLibre = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-frank',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'תיאטרונית | רונית לוז — תיאטרון בובות רגשי-חברתי ובובותרפיה',
    template: '%s | תיאטרונית — רונית לוז',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'תיאטרונית',
    'רונית לוז',
    'תיאטרון בובות',
    'בובותרפיה',
    'בובהתרפיה',
    'הצגות ילדים',
    'הצגות בובות לילדים',
    'הצגות לגיל השלישי',
    'הצגות לבני נוער',
    'סדנאות לגננות ומורות',
    'סדנאות הורים',
    'תיאטרון רגשי חברתי',
  ],
  authors: [{ name: 'רונית לוז', url: `${SITE_URL}/about` }],
  creator: 'רונית לוז',
  publisher: SITE_BRAND,
  icons: {
    icon: '/icon.jpg',
    apple: '/icon.jpg',
  },
  verification: {
    google: 'hbe7WTCRBWSeMHA68wKCQfUyPmqk6B7iMYFtnRpUWZg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'תיאטרונית | בובותרפיה ותיאטרון בובות רגשי-חברתי — רונית לוז',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 2048,
        height: 1548,
        alt: 'תיאטרונית — רונית לוז, תיאטרון בובות ובובותרפיה',
      },
    ],
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'תיאטרונית | רונית לוז — תיאטרון בובות רגשי-חברתי',
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function RootLayout({ children }) {
  const [homePageStructure, showData, categories] = await Promise.all([
    getHomePageStructure(),
    getAllShows(),
    getAllCategories(),
  ]);

  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${frankRuhlLibre.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          דלג לתוכן הראשי
        </a>
        <JsonLd data={buildOrganizationJsonLd()} />
        <Header
          homePageStructure={homePageStructure}
          showData={showData}
          categories={categories}
        />

        <div id="main-content" tabIndex={-1} className="main-focus-wrapper">
          {children}
        </div>

        <Footer />
        <FloatingWhatsApp />
        <AccessibilityWidget />
        <CookieBanner />
      </body>
    </html>
  );
}
