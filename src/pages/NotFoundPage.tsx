import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-brand-grey-50 px-4">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
            className="mb-8"
          >
            <span className="font-heading font-bold text-[12rem] md:text-[16rem] text-brand-grey-200">404</span>
          </motion.div>
          
          <h1 className="font-heading font-bold text-display-md text-brand-navy mb-4">Page Not Found</h1>
          
          <p className="text-body-lg text-brand-grey-600 mb-10">
            Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/">
                <Home className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/contact">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Contact Us
              </Link>
            </Button>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 grid grid-cols-3 gap-6 text-center"
          >
            <a href="/services" className="p-4 rounded-xl bg-white border border-brand-grey-200 hover:border-brand-teal transition-colors">
              <p className="font-heading font-semibold text-heading-sm text-brand-navy">Our Services</p>
              <p className="text-body-sm text-brand-grey-500 mt-1">Explore what we do</p>
            </a>
            <a href="/projects" className="p-4 rounded-xl bg-white border border-brand-grey-200 hover:border-brand-teal transition-colors">
              <p className="font-heading font-semibold text-heading-sm text-brand-navy">Our Projects</p>
              <p className="text-body-sm text-brand-grey-500 mt-1">See our work</p>
            </a>
            <a href="/about" className="p-4 rounded-xl bg-white border border-brand-grey-200 hover:border-brand-teal transition-colors">
              <p className="font-heading font-semibold text-heading-sm text-brand-navy">About Us</p>
              <p className="text-body-sm text-brand-grey-500 mt-1">Learn more</p>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}
