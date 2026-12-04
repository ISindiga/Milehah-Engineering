import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Cpu, Wifi } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { companyInfo } from '../../data/company';
import { Link } from 'react-router-dom';

const ctaIcons = [
  { icon: Zap, label: 'Electrical' },
  { icon: Shield, label: 'Security' },
  { icon: Cpu, label: 'Automation' },
  { icon: Wifi, label: 'Networking' },
];

export function CTA() {
  return (
    <section className="section bg-brand-navy relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal/50 to-brand-navy" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.02%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%27')] opacity-50" />

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 10 + Math.random() * 5, delay: Math.random() * 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full bg-white/10"
            style={{
              width: 30 + Math.random() * 80,
              height: 30 + Math.random() * 80,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <Container className="relative py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-body-sm font-medium mb-4">
            Ready to Start Your Project?
          </span>

          <motion.h2
            id="cta-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-display-md md:text-display-lg text-white mb-6 text-balance"
          >
            Let&apos;s Build Something Exceptional Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-navy-200 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            From electrical installations to smart building automation, our expert team delivers reliable,
            innovative engineering solutions tailored to your unique requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link to="/contact">
                <ArrowRight className="h-5 w-5" />
                Request a Quote
              </Link>
            </Button>
            <Button variant="secondary" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/projects">
                View Our Work
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/70 text-body-sm"
          >
            {ctaIcons.map((item, i) => (
              <motion.span
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.3 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
              >
                <item.icon className="h-4 w-4 text-brand-orange" />
                {item.label}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex items-center justify-center gap-6 text-white/60 text-body-sm"
          >
            <a href={companyInfo.socialLinks.phone} className="flex items-center gap-2 hover:text-white transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>24/7 Emergency: {companyInfo.phone}</span>
            </a>
            <a href={`https://wa.me/${companyInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}