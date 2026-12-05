import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CTA } from '../components/sections/CTA';
import { services, serviceCategories } from '../data/services';
import { companyInfo } from '../data/company';
import { ChevronDown, Check } from 'lucide-react';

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
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All Services', icon: null },
    ...serviceCategories,
  ];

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

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal to-brand-navy-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.03%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%27')] opacity-50" />
        <Container className="relative py-16 md:py-24">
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

      {/* Services Overview with Category Filter */}
      <section className="section-sm bg-white" aria-labelledby="services-overview-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 id="services-overview-title" className="section-title">Our Services</h2>
            <p className="section-subtitle mt-2">Filter by category or browse all our engineering solutions</p>
          </motion.div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Service categories">
            {categories.map((category, i) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.03 }}
                onClick={() => {
                  setActiveCategory(category.id);
                  setExpandedService(null);
                }}
                className={`
                  px-4 py-2.5 rounded-full text-body-sm font-medium transition-all duration-fast
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal
                  ${activeCategory === category.id
                    ? 'bg-brand-navy text-white shadow-md'
                    : 'bg-brand-grey-100 text-brand-grey-600 hover:bg-brand-grey-200 hover:text-brand-navy'
                  }
                `}
                role="tab"
                aria-selected={activeCategory === category.id}
              >
                {(() => {
                  const Icon = category.icon ? serviceIcons[category.icon] : null;
                  return Icon ? <Icon className="h-4 w-4 inline mr-1.5" /> : null;
                })()}
                {category.label}
              </motion.button>
            ))}
          </div>

          {/* Services Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label={`${activeCategory === 'all' ? 'All' : serviceCategories.find(c => c.id === activeCategory)?.label} services`}
            >
              {filteredServices.map((service, index) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group"
                  role="listitem"
                >
                  <Card variant="interactive" padding="none" className="h-full overflow-hidden">
                    {/* Service Image/Icon Area */}
                    <div className="relative h-48 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/80 via-brand-teal/60 to-brand-navy/80 flex items-center justify-center">
                        <div className="h-16 w-16 text-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          {serviceIcons[service.icon]?.({ className: 'h-16 w-16' })}
                        </div>
                      </div>
                      <Badge variant="primary" className="absolute top-4 left-4">
                        {serviceCategories.find(c => c.id === service.category)?.label}
                      </Badge>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-brand-navy/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-medium text-body">View Details</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-heading font-bold text-heading-md text-brand-navy mb-2 group-hover:text-brand-orange transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-body text-brand-grey-600 mb-5 line-clamp-2">{service.shortDescription}</p>

                      {/* Key Features Preview */}
                      <ul className="space-y-2 mb-5" aria-label="Key features">
                        {service.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-body-sm text-brand-grey-700">
                            <Check className="flex-shrink-0 h-4 w-4 text-brand-orange mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                        {service.features.length > 3 && (
                          <li className="flex items-center gap-2 text-body-sm text-brand-orange font-medium">
                            <span>+{service.features.length - 3} more features</span>
                          </li>
                        )}
                      </ul>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-3 pt-4 border-t border-brand-grey-100">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1"
                          onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                        >
                          {expandedService === service.id ? 'Hide Details' : 'View Details'}
                          <ChevronDown className={`h-4 w-4 ml-1 transition-transform ${expandedService === service.id ? 'rotate-180' : ''}`} />
                        </Button>
                        <Button variant="primary" size="sm" className="flex-1" asChild>
                          <a href={`/contact?service=${service.id}`}>Get Quote</a>
                        </Button>
                      </div>
                    </div>
                  </Card>

                  {/* Expandable Service Details */}
                  <AnimatePresence>
                    {expandedService === service.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4"
                      >
                        <Card padding="lg" className="bg-brand-grey-50 border-brand-grey-200">
                          <div className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                              {service.features.map((feature, i) => (
                                <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-xl">
                                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-brand-orange mt-2" />
                                  <span className="text-body text-brand-grey-700">{feature}</span>
                                </div>
                              ))}
                            </div>

                            <div className="pt-4 border-t border-brand-grey-200">
                              <h4 className="font-heading font-semibold text-heading-sm text-brand-navy mb-3">Benefits</h4>
                              <ul className="space-y-2">
                                {service.benefits.map((benefit, i) => (
                                  <li key={i} className="flex items-start gap-2 text-body-sm text-brand-grey-700">
                                    <Check className="flex-shrink-0 h-4 w-4 text-brand-teal mt-0.5" />
                                    <span>{benefit}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-4 border-t border-brand-grey-200 flex flex-col sm:flex-row gap-3">
                              <Button variant="primary" size="md" className="flex-1 sm:flex-none" asChild>
                                <a href={`/contact?service=${service.id}`}>Request Quote for {service.title}</a>
                              </Button>
                              <Button variant="secondary" size="md" className="flex-1 sm:flex-none" asChild>
                                <a href="/contact">Contact Us</a>
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredServices.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <p className="text-brand-grey-600">No services found in this category.</p>
            </motion.div>
          )}
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-brand-grey-50" aria-labelledby="why-choose-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12 text-center"
          >
            <h2 id="why-choose-title" className="section-title">Why Choose Milehah Engineering?</h2>
            <p className="section-subtitle">We combine technical expertise with customer-first service to deliver exceptional results.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'Shield', title: 'Licensed & Insured', desc: 'Fully certified and insured for your peace of mind' },
              { icon: 'Award', title: '10+ Years Experience', desc: 'Decade of delivering quality engineering solutions' },
              { icon: 'Users', title: 'Expert Team', desc: 'Certified engineers and technicians on every project' },
              { icon: 'Clock', title: 'Timely Delivery', desc: 'Projects completed on schedule and within budget' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-hover p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-brand-navy/10 flex items-center justify-center">
                  {serviceIcons[item.icon]
                    ? serviceIcons[item.icon]({ className: 'h-7 w-7 text-brand-navy' })
                    : (
                        <svg className="h-7 w-7 text-brand-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      )}
                </div>
                <h3 className="font-heading font-bold text-heading-sm text-brand-navy mb-2">{item.title}</h3>
                <p className="text-body text-brand-grey-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Service Areas */}
      <section className="section bg-white" aria-labelledby="areas-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12 text-center"
          >
            <h2 id="areas-title" className="section-title">We Serve All of Kenya</h2>
            <p className="section-subtitle">Our team operates nationwide with local expertise in every region.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Machakos', 'Nyeri', 'Meru', 'Kakamega', 'Kericho', 'Kitale'].map((area) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.3 }}
                className="px-4 py-3 rounded-xl bg-brand-grey-50 hover:bg-brand-navy-50 hover:text-white transition-colors cursor-default"
              >
                <span className="font-medium text-brand-navy">{area}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}