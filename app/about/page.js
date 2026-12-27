import Image from 'next/image';
import Link from 'next/link';
import { getAboutData } from '../../lib/data';
import { plainTextToHtml } from '../../lib/recommendationContent';
import ScrollReveal from '../../components/ScrollReveal';
import AboutTestimonials from '../../components/AboutTestimonials';
import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  stripHtmlAndClamp,
  buildBreadcrumbJsonLd,
} from '../../lib/seo';

export async function generateMetadata() {
  const aboutData = (await getAboutData()) || {};
  const title = aboutData.title || 'קצת עלי — רונית לוז';
  const description =
    stripHtmlAndClamp(aboutData.mainDescription, 158) ||
    'הכירו את רונית לוז, מייסדת תיאטרונית — תיאטרון בובות רגשי-חברתי ובובותרפיה לילדים, בני נוער, מבוגרים וגיל שלישי.';
  const image = aboutData.mainImage?.startsWith('http')
    ? aboutData.mainImage
    : DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: { canonical: '/about' },
    openGraph: {
      title: `${title} | תיאטרונית`,
      description,
      url: '/about',
      images: [image],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | תיאטרונית`,
      description,
      images: [image],
    },
  };
}

export default async function AboutPage() {
  const aboutData = (await getAboutData()) || {};
  const mainImageSrc = aboutData.mainImage
    ? aboutData.mainImage.startsWith('http')
      ? aboutData.mainImage
      : `/${aboutData.mainImage}`
    : '';

  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'קצת עלי', href: '/about' },
  ];

  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className="about-page-wrapper">
        <Breadcrumbs items={breadcrumbs} />

        <section className="about-top-section">
          {mainImageSrc && (
            <ScrollReveal immediate variant="slide-right" className="about-image-container">
              <Image
                src={mainImageSrc}
                alt="רונית לוז — מייסדת תיאטרונית ובובותרפיסטית"
                fill
                sizes="(max-width: 960px) 90vw, 440px"
                priority
              />
            </ScrollReveal>
          )}

          <ScrollReveal immediate variant="slide-left" className="about-text-content">
            <span className="cards-eyebrow" style={{ alignSelf: 'flex-start' }}>
              הסיפור מאחורי תיאטרונית
            </span>
            <h1 className="about-title">{aboutData.title || 'קצת עלי'}</h1>
            <div
              className="about-description"
              dangerouslySetInnerHTML={{ __html: plainTextToHtml(aboutData.mainDescription) }}
            />
            <div className="cta-container">
              <Link href="/contact" className="cta-button invitation-button">
                צרו קשר לתיאום מפגש
              </Link>
              <Link href="/puppets" className="cta-button">
                לימדו על הבובות
              </Link>
            </div>
          </ScrollReveal>
        </section>

        {aboutData.testimonials && aboutData.testimonials.length > 0 && (
          <section className="testimonials-section">
            <ScrollReveal variant="fade">
              <h2>מילים חמות מהשטח</h2>
            </ScrollReveal>
            <AboutTestimonials testimonials={aboutData.testimonials} defaultCount={5} />
          </section>
        )}
      </div>
    </main>
  );
}
