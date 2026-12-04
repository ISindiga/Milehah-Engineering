import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CTA } from '../components/sections/CTA';
import { services, serviceCategories } from '../data/services';
import { companyInfo } from '../data/company';

const serviceIcons: Record<string, (props?: React.SVGProps<SVGSVGElement>) => React.ReactElement> = {
  'Zap': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  'Lightbulb': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  'Video': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
  'DoorOpen': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8v13a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-2-2h-4.5a.5.5 0 01-.354-.854l2-2A.5.5 0 0111.5 4H5a2 2 0 00-2 2z" /></svg>,
  'Fingerprint': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11l3 3L22 4" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>,
  'ShieldAlert': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  'Wifi': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 002-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
  'Cpu': (props) => <svg {...props} className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9h6M9 12h6M9 15h6" /></svg>,
};

export function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services | {companyInfo.name}</title>
        <meta name="description" content="Explore Milehah Engineering's comprehensive engineering services: electrical installations, lighting solutions, CCTV surveillance, gate automation, access control, electric fence & intruder alarms, networking & structured cabling, and smart home automation in Kenya." />
        <meta name="keywords" content="electrical installations Kenya, lighting solutions, CCTV surveillance systems, gate automation, access control systems, electric fence Kenya, networking structured cabling, smart home automation Kenya, engineering services" />
        <meta property="og:title" content={`Our Services | ${companyInfo.name}`} />
        <meta property="og:description" content="Comprehensive engineering services including electrical, security, automation, and networking solutions for residential, commercial, and industrial clients in Kenya." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://milehah.com/services" />
        <meta property="og:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Our Services | ${companyInfo.name}`} />
        <meta name="twitter:description" content="Comprehensive engineering services including electrical, security, automation, and networking solutions for residential, commercial, and industrial clients in Kenya." />
        <meta name="twitter:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <link rel="canonical" href="https://milehah.com/services" />
      </Helmet>
      <section className="relative min-h-[60vh] flex items-center bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal to-brand-navy-900" />
        <Container className="relative py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-body-sm font-medium mb-4">
              Our Expertise
            </span>
            <h1 className="font-heading font-bold text-display-xl md:text-display-lg text-white mb-6">
              Comprehensive Engineering Services
            </h1>
            <p className="text-lg md:text-xl text-brand-navy-300 leading-relaxed">
              From electrical installations to smart automation, we deliver integrated solutions tailored to your specific requirements.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="section bg-white" aria-labelledby="services-list-title">
        <Container>
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
            {serviceCategories.map((category, i) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-fast bg-brand-grey-100 text-brand-grey-600 hover:bg-brand-grey-200 hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                role="tab"
                aria-selected={false}
              >
                {(() => {
  const Icon = serviceIcons[category.icon];
  return Icon ? <Icon className="h-4 w-4 inline mr-1.5" /> : null;
})()}
                {category.label}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
                role="listitem"
              >
                <Card variant="interactive" padding="none" className="h-full overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/80 via-brand-teal/60 to-brand-navy/80 flex items-center justify-center">
                      <div className="h-16 w-16 text-white/90 flex items-center justify-center">
                        {serviceIcons[service.icon]?.({ className: 'h-16 w-16' })}
                      </div>
                    </div>
                    <Badge variant="primary" className="absolute top-4 left-4">
                      {serviceCategories.find(c => c.id === service.category)?.label}
                    </Badge>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading font-bold text-heading-md text-brand-navy mb-2 group-hover:text-brand-orange transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-body text-brand-grey-600 mb-4 line-clamp-3">{service.shortDescription}</p>

                    <ul className="space-y-2 mb-6" aria-label="Key features">
                      {service.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-sm text-brand-grey-700">
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {service.features.length > 4 && (
                        <li className="flex items-center gap-2 text-body-sm text-brand-orange font-medium">
                          <span>+{service.features.length - 4} more features</span>
                        </li>
                      )}
                    </ul>

                    <div className="flex items-center gap-3 pt-4 border-t border-brand-grey-100">
                      <Button variant="ghost" size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button variant="primary" size="sm" className="flex-1">
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section bg-brand-grey-50" aria-labelledby="service-details-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12"
          >
            <h2 id="service-details-title" className="section-title">Service Details</h2>
            <p className="section-subtitle">Click on any service to explore its full capabilities and benefits.</p>
          </motion.div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                id={service.id}
              >
                <Card padding="lg" className="overflow-hidden">
                  <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                    <div className="lg:col-span-1">
                      <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-brand-navy via-brand-teal to-brand-navy-900 flex items-center justify-center mb-6">
                        <div className="h-24 w-24 text-white/90 flex items-center justify-center">
                          {serviceIcons[service.icon]?.({ className: 'h-24 w-24' })}
                        </div>
                      </div>
                      <Badge variant="primary" className="mb-4 inline-block">
                        {serviceCategories.find(c => c.id === service.category)?.label}
                      </Badge>
                      <h3 className="font-heading font-bold text-heading-xl text-brand-navy mb-4">{service.title}</h3>
                      <p className="text-body-lg text-brand-grey-600 leading-relaxed">{service.fullDescription}</p>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                      <div>
                        <h4 className="font-heading font-semibold text-heading-md text-brand-navy mb-4">Key Capabilities</h4>
                        <ul className="grid sm:grid-cols-2 gap-3">
                          {service.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3 p-3 bg-brand-navy-50 rounded-xl hover:bg-brand-navy-100 transition-colors">
                              <span className="flex-shrink-0 w-2 h-2 rounded-full bg-brand-orange mt-2" />
                              <span className="text-body text-brand-grey-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-heading font-semibold text-heading-md text-brand-navy mb-4">Benefits to You</h4>
                        <ul className="space-y-3">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-brand-grey-200">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-teal/10 flex items-center justify-center">
                                <svg className="h-3.5 w-3.5 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                              </span>
                              <span className="text-body text-brand-grey-700 pt-0.5">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6 border-t border-brand-grey-200 flex flex-col sm:flex-row gap-4">
                        <Button variant="primary" size="lg">
                          Request Quote for {service.title}
                        </Button>
                        <Button variant="secondary" size="lg">
                          Contact Us
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
