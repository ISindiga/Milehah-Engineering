import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import { companyInfo } from '../../data/company';
import { cn } from '../../utils';

export function FloatingWhatsApp() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setIsVisible(y < 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Hello Milehah Engineering, I would like to inquire about your services.')}`;
  
  if (!isVisible) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <div className="flex flex-col items-end gap-3">
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20 }}
              className="bg-white rounded-xl shadow-lg shadow-brand p-4 w-72 border border-brand-grey-100"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-heading font-medium text-brand-navy">Chat with us</p>
                  <p className="text-body-sm text-brand-grey-500">We typically reply within minutes</p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-brand-orange text-white font-medium py-2.5 rounded-lg hover:bg-brand-orange-600 transition-colors"
              >
                Start Chat on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className={cn(
            'w-14 h-14 rounded-full bg-green-500 text-white shadow-lg shadow-green-500/30 flex items-center justify-center transition-all duration-300',
            isExpanded && 'rotate-45 bg-brand-orange shadow-brand-orange/30'
          )}
          aria-label={isExpanded ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
          aria-expanded={isExpanded}
        >
          {isExpanded ? <X className="h-6 w-6" /> : <MessageSquare className="h-7 w-7" />}
        </motion.button>
      </div>
    </motion.div>
  );
}
