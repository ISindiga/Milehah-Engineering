import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Services } from '../components/sections/Services';
import { Projects } from '../components/sections/Projects';
import { CTA } from '../components/sections/CTA';
import { ContactSection } from '../components/sections/Contact';
import { companyInfo } from '../data/company';

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>{companyInfo.name} | {companyInfo.tagline}</title>
        <meta name="description" content={companyInfo.description} />
        <meta name="keywords" content="engineering company Kenya, electrical installations, CCTV surveillance, gate automation, access control, electric fence, smart home automation, networking structured cabling" />
        <meta property="og:title" content={`${companyInfo.name} | ${companyInfo.tagline}`} />
        <meta property="og:description" content={companyInfo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://milehah.com" />
        <meta property="og:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${companyInfo.name} | ${companyInfo.tagline}`} />
        <meta name="twitter:description" content={companyInfo.description} />
        <meta name="twitter:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <link rel="canonical" href="https://milehah.com" />
      </Helmet>
      <Hero />
      <About />
      <Services />
      <Projects />
      <CTA />
      <ContactSection />
    </>
  );
}