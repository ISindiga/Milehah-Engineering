import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { CTA } from '../components/sections/CTA';
import { companyInfo } from '../data/company';
import { CheckCircle, Target, Lightbulb, Users, Award, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Commitment to Excellence',
    description: 'We hold ourselves to the highest standards in every project, ensuring quality workmanship that exceeds expectations.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Driven',
    description: 'Continuously adopting new technologies and methodologies to deliver cutting-edge engineering solutions.',
  },
  {
    icon: Users,
    title: 'Customer Satisfaction',
    description: 'Building lasting relationships through transparent communication, reliability, and exceptional service delivery.',
  },
  {
    icon: Award,
    title: 'Technical Expertise',
    description: 'Our team comprises certified professionals with extensive experience across diverse engineering disciplines.',
  },
  {
    icon: CheckCircle,
    title: 'Quality Workmanship',
    description: 'Meticulous attention to detail and adherence to industry best practices in every installation and service.',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Improvement',
    description: 'Constantly refining our processes and expanding our capabilities to better serve our clients\' evolving needs.',
  },
];

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us | {companyInfo.name}</title>
        <meta name="description" content="Learn about Milehah Engineering - a professional engineering solutions company dedicated to delivering innovative, reliable, and high-quality services for residential, commercial, and industrial clients in Kenya." />
        <meta name="keywords" content="about Milehah Engineering, engineering company Kenya, electrical engineering company, security solutions Kenya" />
        <meta property="og:title" content={`About Us | ${companyInfo.name}`} />
        <meta property="og:description" content="Learn about Milehah Engineering - professional engineering solutions for modern homes, businesses and industries in Kenya." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://milehah.com/about" />
        <meta property="og:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`About Us | ${companyInfo.name}`} />
        <meta name="twitter:description" content="Learn about Milehah Engineering - professional engineering solutions for modern homes, businesses and industries in Kenya." />
        <meta name="twitter:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <link rel="canonical" href="https://milehah.com/about" />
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
              About Milehah Engineering
            </span>
            <h1 className="font-heading font-bold text-display-xl md:text-display-lg text-white mb-6">
              Professional Engineering Solutions for Modern Needs
            </h1>
            <p className="text-lg md:text-xl text-brand-navy-300 leading-relaxed">
              Delivering reliable electrical, security, automation and engineering solutions designed for modern homes, businesses and industries.
            </p>
          </motion.div>
        </Container>
      </section>

      <section id="about" className="section bg-white" aria-labelledby="about-title">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="section-header text-left mb-8"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-body-sm font-medium mb-4">
                  About Milehah Engineering
                </span>
                <h2 id="about-title" className="section-title">Professional Engineering Solutions for Modern Needs</h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="prose prose-brand max-w-none"
              >
                <p className="text-body-lg text-brand-grey-600 mb-6 leading-relaxed">
                  {companyInfo.aboutDescription.split('\n\n')[0]}
                </p>
                <p className="text-body text-brand-grey-600 mb-6 leading-relaxed">
                  {companyInfo.aboutDescription.split('\n\n')[1]}
                </p>
                <p className="text-body text-brand-grey-600 leading-relaxed">
                  {companyInfo.aboutDescription.split('\n\n')[2]}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-10 grid sm:grid-cols-2 gap-4"
              >
                {[
                  { label: 'Residential Projects', value: '50+' },
                  { label: 'Commercial Installations', value: '30+' },
                  { label: 'Industrial Systems', value: '15+' },
                  { label: 'Satisfied Clients', value: '100+' },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 bg-brand-navy-50 rounded-xl border border-brand-navy-100">
                    <p className="font-heading font-bold text-display-sm text-brand-navy">{stat.value}</p>
                    <p className="text-body-sm text-brand-grey-600 mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid gap-4"
            >
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <Card variant="outlined" padding="md" className="hover:border-brand-teal/50">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center">
                        <value.icon className="h-6 w-6 text-brand-teal" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-heading-sm text-brand-navy">{value.title}</h3>
                        <p className="mt-1 text-body text-brand-grey-600">{value.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="section bg-brand-grey-50" aria-labelledby="mission-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-body-sm font-medium mb-4">
              Our Approach
            </span>
            <h2 id="mission-title" className="section-title">How We Work</h2>
            <p className="section-subtitle">
              A structured, transparent process that ensures every project meets our exacting standards.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Consultation', description: 'We listen to your needs, assess your site, and understand your goals to propose the best solution.' },
              { step: '02', title: 'Design & Planning', description: 'Our engineers create detailed designs, select optimal equipment, and plan the implementation timeline.' },
              { step: '03', title: 'Installation', description: 'Certified technicians execute the installation with precision, following safety and quality standards.' },
              { step: '04', title: 'Testing & Handover', description: 'We thoroughly test all systems, provide documentation, and train your team on operation and maintenance.' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card padding="lg" className="h-full">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-heading font-bold text-display-sm text-brand-orange/50">{item.step}</span>
                    <h3 className="font-heading font-bold text-heading-md text-brand-navy">{item.title}</h3>
                  </div>
                  <p className="text-body text-brand-grey-600">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}