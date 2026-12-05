import { Link } from 'react-router-dom';
import { Phone, Mail, Globe, MapPin, MessageSquare, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { Container } from '../ui/Container';
import { companyInfo, footerLinks } from '../../data/company';

export function Footer() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}`;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white" role="contentinfo">
      <Container className="py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="block mb-5" aria-label="Milehah Engineering Home">
              <img
                src="/images/logo-new.png"
                alt={companyInfo.name}
                className="h-12 w-auto filter brightness-0 invert"
              />
            </Link>
            <p className="text-brand-navy-300 text-body mb-5 max-w-xs">
              {companyInfo.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={companyInfo.socialLinks.phone} className="text-brand-navy-300 hover:text-brand-orange transition-colors" aria-label="Call us">
                <Phone className="h-5 w-5" />
              </a>
              <a href={companyInfo.socialLinks.email} className="text-brand-navy-300 hover:text-brand-orange transition-colors" aria-label="Email us">
                <Mail className="h-5 w-5" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-navy-300 hover:text-brand-orange transition-colors" aria-label="WhatsApp">
                <MessageSquare className="h-5 w-5" />
              </a>
              <a href={companyInfo.website} className="text-brand-navy-300 hover:text-brand-orange transition-colors" aria-label="Visit website">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-heading-sm mb-4">Quick Links</h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-brand-navy-300 hover:text-brand-orange transition-colors text-body">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-heading-sm mb-4">Our Services</h3>
            <nav aria-label="Services">
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-brand-navy-300 hover:text-brand-orange transition-colors text-body-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-heading-sm mb-4">Contact Us</h3>
            <address className="not-italic space-y-3 text-brand-navy-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-brand-orange" />
                <span className="text-body">{footerLinks.contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-brand-orange" />
                <a href={companyInfo.socialLinks.phone} className="text-body hover:text-brand-orange transition-colors">{footerLinks.contact.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-brand-orange" />
                <a href={companyInfo.socialLinks.email} className="text-body hover:text-brand-orange transition-colors">{footerLinks.contact.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 flex-shrink-0 text-brand-orange" />
                <a href={`https://${footerLinks.contact.website}`} className="text-body hover:text-brand-orange transition-colors">{footerLinks.contact.website}</a>
              </div>
            </address>
          </div>
        </div>
        
        <div className="mt-12 md:mt-16 pt-8 border-t border-brand-navy-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-brand-navy-400 text-body-sm">
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="Privacy Policy">
                Privacy Policy
              </a>
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="Terms of Service">
                Terms of Service
              </a>
            </div>
            <div className="flex items-center gap-3" aria-label="Social media links">
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-brand-navy-400 hover:text-brand-orange transition-colors" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
