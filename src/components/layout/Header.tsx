import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { companyInfo, navItems } from '../../data/company';
import { cn } from '../../utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}`;
  
  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-normal',
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
    )}>
      <nav className="relative" aria-label="Main navigation">
        <Container>
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2 z-10" aria-label="Milehah Engineering Home">
              <img src="/images/logo.png" alt="" className="h-10 w-auto" width="120" height="40" />
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'font-heading font-medium text-body-sm transition-colors duration-fast relative',
                    location.pathname === item.href
                      ? 'text-brand-orange'
                      : 'text-brand-navy hover:text-brand-orange'
                  )}
                >
                  {item.label}
                  {location.pathname === item.href && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-brand-orange rounded-full"
                    />
                  )}
                </Link>
              ))}
            </div>
            
            <div className="hidden lg:flex items-center gap-4">
              <a href={companyInfo.socialLinks.phone} className="flex items-center gap-1.5 text-body-sm text-brand-grey-600 hover:text-brand-orange transition-colors">
                <Phone className="h-4 w-4" />
                <span>{companyInfo.phone}</span>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex" aria-label="Contact us on WhatsApp">
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            
            <button
              className="md:hidden p-2 rounded-lg text-brand-navy hover:bg-brand-grey-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>
        
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-brand-grey-100 overflow-hidden"
            >
              <Container className="py-6">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={cn(
                        'font-heading font-medium text-body-lg py-2 px-3 rounded-lg transition-colors',
                        location.pathname === item.href
                          ? 'bg-brand-orange/10 text-brand-orange'
                          : 'text-brand-navy hover:bg-brand-grey-50 hover:text-brand-orange'
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-brand-grey-100 flex flex-col gap-3">
                    <a href={companyInfo.socialLinks.phone} className="flex items-center gap-3 text-body text-brand-navy hover:text-brand-orange transition-colors px-3 py-2 rounded-lg">
                      <Phone className="h-5 w-5 text-brand-orange" />
                      <span>{companyInfo.phone}</span>
                    </a>
                    <a href={companyInfo.socialLinks.email} className="flex items-center gap-3 text-body text-brand-navy hover:text-brand-orange transition-colors px-3 py-2 rounded-lg">
                      <Mail className="h-5 w-5 text-brand-orange" />
                      <span>{companyInfo.email}</span>
                    </a>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center" aria-label="Contact us on WhatsApp">
                      <MessageSquare className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
