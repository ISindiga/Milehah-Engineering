import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { Container } from '../ui/Container';
import { companyInfo, navItems } from '../../data/company';
import { cn } from '../../utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Smooth scroll to anchor on home page
  const scrollToSection = useCallback((anchor: string) => {
    if (!isHomePage) return;
    const element = document.getElementById(anchor);
    if (element) {
      const headerOffset = 80; // Account for fixed header
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  }, [isHomePage]);

  // Handle nav click - scroll to anchor on home page, navigate on other pages
  const handleNavClick = useCallback((item: typeof navItems[0], e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHomePage && item.anchor && item.anchor !== 'home') {
      e.preventDefault();
      scrollToSection(item.anchor);
      setIsMobileMenuOpen(false);
    }
    // For 'home' anchor or other pages, let default behavior handle it
  }, [isHomePage, scrollToSection]);

  // Scroll spy for active section highlighting (only on home page)
  useEffect(() => {
    if (!isHomePage) return;

    const sections = document.querySelectorAll('section[id]');
    const navLinks = navRef.current?.querySelectorAll('[data-nav-link]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks?.forEach((link) => {
              const href = link.getAttribute('href');
              if (href === `#${id}` || (id === 'home' && href === '/')) {
                link.classList.add('text-brand-orange');
                link.classList.remove('text-brand-navy');
              } else {
                link.classList.remove('text-brand-orange');
                link.classList.add('text-brand-navy');
              }
            });
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHomePage]);

  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}`;

  // Build href based on whether we're on home page (use anchors) or other pages (use full routes)
  const getNavHref = (item: typeof navItems[0]) => {
    if (isHomePage && item.anchor) {
      return `#${item.anchor}`;
    }
    return item.href;
  };

  // Check if nav item is active
  const isNavActive = (item: typeof navItems[0]) => {
    if (isHomePage && item.anchor) {
      // On home page, check scroll position via IntersectionObserver
      return false; // Handled by scroll spy
    }
    return location.pathname === item.href;
  };

  // Determine if we should use <a> tag (for anchors on home page) or <Link> (for routes)
  const shouldUseAnchor = (item: typeof navItems[0]) => {
    return isHomePage && item.anchor && item.anchor !== 'home';
  };

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-normal',
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm'
        : 'bg-transparent'
    )}>
      <nav ref={navRef} className="relative" aria-label="Main navigation">
        <Container>
          <div className="flex items-center justify-between h-16 md:h-18">
            <div className="flex items-center rounded-lg bg-white px-3 py-1.5 shadow-sm transition-all duration-normal">
              <img
                src="/images/logo-new.png"
                alt={companyInfo.name}
                className="h-10 md:h-12 w-auto"
              />
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const href = getNavHref(item);
                const isActive = isNavActive(item);
                const useAnchor = shouldUseAnchor(item);

                if (useAnchor) {
                  return (
                    <a
                      key={item.href}
                      href={href}
                      data-nav-link
                      onClick={(e) => handleNavClick(item, e)}
                      className={cn(
                        'font-heading font-medium text-body-sm transition-colors duration-fast relative',
                        'text-brand-navy hover:text-brand-orange'
                      )}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    to={href}
                    data-nav-link
                    className={cn(
                      'font-heading font-medium text-body-sm transition-colors duration-fast relative',
                      isActive || (isHomePage && item.anchor === 'home' && location.pathname === '/')
                        ? 'text-brand-orange'
                        : 'text-brand-navy hover:text-brand-orange'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-brand-orange rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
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
                  {navItems.map((item) => {
                    const href = getNavHref(item);
                    const useAnchor = shouldUseAnchor(item);

                    if (useAnchor) {
                      return (
                        <a
                          key={item.href}
                          href={href}
                          onClick={(e) => handleNavClick(item, e)}
                          className={cn(
                            'font-heading font-medium text-body-lg py-2 px-3 rounded-lg transition-colors',
                            'text-brand-navy hover:bg-brand-grey-50 hover:text-brand-orange'
                          )}
                        >
                          {item.label}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        to={href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          'font-heading font-medium text-body-lg py-2 px-3 rounded-lg transition-colors',
                          location.pathname === item.href
                            ? 'bg-brand-orange/10 text-brand-orange'
                            : 'text-brand-navy hover:bg-brand-grey-50 hover:text-brand-orange'
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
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