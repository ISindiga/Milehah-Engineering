import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Lightbulb, Video, DoorOpen, Fingerprint, ShieldAlert, Wifi, Cpu, Shield } from 'lucide-react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { services, serviceCategories } from '../../data/services';

const serviceIcons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  'Zap': Zap,
  'Lightbulb': Lightbulb,
  'Video': Video,
  'DoorOpen': DoorOpen,
  'Fingerprint': Fingerprint,
  'ShieldAlert': ShieldAlert,
  'Wifi': Wifi,
  'Cpu': Cpu,
  'Shield': Shield,
};

export function Services() {
  return (
    <section id="services" className="section bg-brand-grey-50" aria-labelledby="services-title">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-body-sm font-medium mb-4">
            Our Expertise
          </span>
          <h2 id="services-title" className="section-title">Comprehensive Engineering Services</h2>
          <p className="section-subtitle">
            From electrical installations to smart automation, we deliver integrated solutions tailored to your specific requirements.
          </p>
        </motion.div>
        
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
          {serviceCategories.map((category, i) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-fast bg-white border border-brand-grey-200 text-brand-grey-600 hover:border-brand-teal hover:text-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              role="tab"
              aria-selected={false}
            >
              {(() => {
  const Icon = serviceIcons[category.icon];
  return Icon ? <Icon className="h-4 w-4 inline mr-1.5" /> : null;
})()}
              {category.label}
            </motion.button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {services.map((service, index) => {
            const IconComponent = serviceIcons[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
                role="listitem"
              >
                <Card variant="interactive" padding="none" className="h-full overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/80 via-brand-teal/60 to-brand-navy/80 flex items-center justify-center">
                      <IconComponent className="h-16 w-16 text-white/90" />
                    </div>
                    <Badge variant="primary" className="absolute top-4 left-4">
                      {serviceCategories.find(c => c.id === service.category)?.label}
                    </Badge>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-heading-md text-brand-navy mb-2 group-hover:text-brand-orange transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-body text-brand-grey-600 mb-4 line-clamp-3">{service.shortDescription}</p>
                    
                    <ul className="space-y-2 mb-6" aria-label="Key features">
                      {service.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-body-sm text-brand-grey-700">
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {service.features.length > 4 && (
                        <li className="flex items-center gap-2 text-body-sm text-brand-orange font-medium">
                          <span>+{service.features.length - 4} more features</span>
                        </li>
                      )}
                    </ul>
                    
                    <div className="flex items-center gap-3 pt-4 border-t border-brand-grey-100">
                      <Button variant="ghost" size="sm" asChild className="flex-1">
                        <Link to={`/services#${service.id}`}>
                          View Details
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="primary" size="sm" asChild className="flex-1">
                        <Link to="/contact">
                          Get Quote
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.article>
            );
          })}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button variant="secondary" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
