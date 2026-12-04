import { Helmet } from 'react-helmet-async';
import { companyInfo } from '../../data/company';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  structuredData?: Record<string, unknown>;
  noIndex?: boolean;
  noFollow?: boolean;
}

export function SEO({
  title = 'Milehah Engineering | Engineering Excellence. Building Smarter Futures.',
  description = 'Delivering reliable electrical, security, automation and engineering solutions for modern homes, businesses and industries in Kenya.',
  canonical,
  ogImage = '/images/hero/hero-main.jpg',
  ogType = 'website',
  structuredData,
  noIndex = false,
  noFollow = false,
}: SEOProps) {
  const siteUrl = 'https://milehah.com';
  const fullTitle = title.includes('Milehah Engineering') ? title : `${title} | Milehah Engineering`;
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;
  const fullOgImage = `${siteUrl}${ogImage}`;
  
  const defaultStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyInfo.name,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: companyInfo.phone,
      contactType: 'customer service',
      email: companyInfo.email,
      availableLanguage: ['English', 'Swahili'],
      areaServed: 'KE',
    },
    sameAs: [
      `https://wa.me/${companyInfo.whatsapp}`,
    ],
  };
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#0a2239" />
      
      {noIndex && <meta name="robots" content="noindex" />}
      {noFollow && <meta name="robots" content="nofollow" />}
      {!noIndex && !noFollow && <meta name="robots" content="index, follow" />}
      
      <link rel="canonical" href={fullCanonical} />
      
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={companyInfo.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:url" content={fullCanonical} />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData || defaultStructuredData),
        }}
      />
    </Helmet>
  );
}
