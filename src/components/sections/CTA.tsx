import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { companyInfo } from '../../data/company';
import { Link } from 'react-router-dom';

export function CTA() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}`;

  return (
    <section className="section-sm bg-brand-navy relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal/50 to-brand-navy" />

      <Container className="relative py-10 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-body-sm font-medium mb-3">
            Ready to Start Your Project?
          </span>

          <motion.h2
            id="cta-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-display-sm md:text-display-md lg:text-display-lg text-white mb-4 text-balance"
          >
            Let&apos;s Build Something Exceptional Together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-brand-navy-200 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            From electrical installations to smart building automation, our expert team delivers reliable, innovative engineering solutions tailored to your unique requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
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
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-white/70 text-body-sm"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
              <MessageSquare className="h-4 w-4 text-green-400" />
              <span>WhatsApp Us</span>
            </a>
            <a href={companyInfo.socialLinks.phone} className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
              <span>Call: {companyInfo.phone}</span>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}