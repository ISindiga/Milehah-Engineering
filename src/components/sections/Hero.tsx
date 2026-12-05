import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Zap, Shield, Cpu, Wifi, Award, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const heroIcons = [
  { icon: Zap, label: 'Electrical' },
  { icon: Shield, label: 'Security' },
  { icon: Cpu, label: 'Automation' },
  { icon: Wifi, label: 'Networking' },
];

const trustItems = [
  { icon: Award, label: 'Licensed & Insured' },
  { icon: Users, label: '10+ Years Experience' },
  { icon: Shield, label: '24/7 Emergency Support' },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-[70vh] md:min-h-[90vh] flex items-center overflow-hidden bg-brand-navy" aria-labelledby="hero-title">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23ffffff%27 fill-opacity=%270.03%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%27')] opacity-50" />

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 10 + Math.random() * 5, delay: Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute rounded-full bg-white/10"
            style={{
              width: 20 + Math.random() * 50,
              height: 20 + Math.random() * 50,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <Container className="relative py-6 md:py-10 lg:py-16 pt-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-5 flex flex-wrap gap-2"
            >
              {heroIcons.map((item, i) => (
                <motion.span
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.35 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-body-sm backdrop-blur-sm"
                >
                  <item.icon className="h-4 w-4 text-brand-orange" />
                  {item.label}
                </motion.span>
              ))}
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="font-heading font-bold text-display-md md:text-display-lg lg:text-display-xl text-white mb-5 text-balance leading-tight"
            >
              Engineering Excellence.<br />
              <span className="text-brand-orange">Building Smarter Futures.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="text-base md:text-lg text-brand-navy-200 mb-8 max-w-xl leading-relaxed"
            >
              Delivering reliable electrical, security, automation and engineering solutions designed for modern homes, businesses and industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link to="/contact">
                  <ArrowRight className="h-5 w-5" />
                  Request a Quote
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild className="w-full sm:w-auto">
                <Link to="/projects">
                  Explore Our Projects
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center gap-4 md:gap-6 text-white/70 text-body-sm"
            >
              {trustItems.map((item, i) => (
                <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-brand-orange" />
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/30 aspect-[4/3]">
              <img
                src="/images/hero/hero-main.jpg"
                alt="Milehah Engineering project showcase - modern electrical and security installation"
                className="w-full h-full object-cover"
                width="800"
                height="600"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-xl shadow-brand max-w-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-brand-orange" />
                </div>
                <div>
                  <p className="font-heading font-bold text-heading-sm text-brand-navy">Free Consultation</p>
                  <p className="text-body-sm text-brand-grey-600">No obligation site assessment</p>
                </div>
              </div>
              <Button className="mt-3 w-full" asChild>
                <Link to="/contact">Schedule Your Visit</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <motion.a
          href="#about"
          whileHover={{ y: 4 }}
          whileTap={{ y: -2 }}
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
          aria-label="Scroll to learn more"
        >
          <span className="text-body-sm font-medium">Discover More</span>
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </motion.a>
      </motion.div>
    </section>
  );
}
