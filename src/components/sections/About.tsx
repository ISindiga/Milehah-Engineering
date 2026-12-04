import { motion } from 'framer-motion';
import { CheckCircle, Target, Lightbulb, Users, Award, TrendingUp } from 'lucide-react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { companyInfo } from '../../data/company';
import { cn } from '../../utils';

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

export function About() {
  return (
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
              ].map((stat, i) => (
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
  );
}
