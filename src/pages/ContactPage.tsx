import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Input, Textarea, Select } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { CTA } from '../components/sections/CTA';
import { companyInfo } from '../data/company';
import { services } from '../data/services';
import { validateEmail, validatePhone } from '../utils';
import { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const serviceOptions = services.map(s => ({ value: s.id, label: s.title }));

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.location.trim()) newErrors.location = 'Project location is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus('submitting');

    await new Promise(resolve => setTimeout(resolve, 1500));

    setSubmitStatus('success');
    setSubmitMessage('Thank you for your inquiry! We will contact you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', service: '', location: '', message: '' });

    setTimeout(() => {
      setSubmitStatus('idle');
      setSubmitMessage('');
    }, 5000);
  };

  const whatsappUrl = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Hello Milehah Engineering, I would like to inquire about your services.')}`;

  return (
    <>
      <Helmet>
        <title>Contact Us | {companyInfo.name}</title>
        <meta name="description" content="Contact Milehah Engineering for professional engineering solutions in Kenya. Get a free quote for electrical installations, security systems, automation, and networking services. Available 24/7 for emergencies." />
        <meta name="keywords" content="contact Milehah Engineering, engineering quote Kenya, electrical installation quote, CCTV installation quote, gate automation quote, smart home automation quote, engineering company contact Kenya" />
        <meta property="og:title" content={`Contact Us | ${companyInfo.name}`} />
        <meta property="og:description" content="Get in touch with Milehah Engineering for professional engineering solutions. Request a free quote or contact us for emergency services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://milehah.com/contact" />
        <meta property="og:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Contact Us | ${companyInfo.name}`} />
        <meta name="twitter:description" content="Get in touch with Milehah Engineering for professional engineering solutions. Request a free quote or contact us for emergency services." />
        <meta name="twitter:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <link rel="canonical" href="https://milehah.com/contact" />
      </Helmet>
      <section className="relative min-h-[50vh] flex items-center bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal to-brand-navy-900" />
        <Container className="relative py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-body-sm font-medium mb-4">
              Get In Touch
            </span>
            <h1 className="font-heading font-bold text-display-xl md:text-display-lg text-white mb-6">
              Let's Start Your Project
            </h1>
            <p className="text-lg md:text-xl text-brand-navy-300 leading-relaxed">
              Fill out the form or contact us directly. We respond to all inquiries within 24 hours.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="section bg-brand-grey-50" aria-labelledby="contact-form-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12"
          >
            <h2 id="contact-form-title" className="section-title">Send Us a Message</h2>
            <p className="section-subtitle">Tell us about your project and we'll get back to you with a detailed quote.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-brand-grey-200 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-heading-sm text-brand-navy">Visit Us</h3>
                    <p className="text-body text-brand-grey-600 mt-1">{companyInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-brand-grey-200 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-brand-teal" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-heading-sm text-brand-navy">Call Us</h3>
                    <a href={companyInfo.socialLinks.phone} className="text-body text-brand-orange hover:text-brand-orange-600 transition-colors mt-1 block">{companyInfo.phone}</a>
                    <p className="text-body-sm text-brand-grey-500 mt-1">Available 8am - 6pm, Mon - Sat</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-brand-grey-200 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-heading-sm text-brand-navy">WhatsApp</h3>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-body text-brand-orange hover:text-brand-orange-600 transition-colors mt-1 block">Chat with us instantly</a>
                    <p className="text-body-sm text-brand-grey-500 mt-1">We typically reply within minutes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-brand-grey-200 shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-navy/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-brand-navy" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-heading-sm text-brand-navy">Email Us</h3>
                    <a href={companyInfo.socialLinks.email} className="text-body text-brand-orange hover:text-brand-orange-600 transition-colors mt-1 block">{companyInfo.email}</a>
                    <p className="text-body-sm text-brand-grey-500 mt-1">For detailed inquiries and documents</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-brand-navy rounded-xl text-white">
                <h3 className="font-heading font-bold text-heading-md mb-4">Emergency Services</h3>
                <p className="text-brand-navy-300 mb-4">Electrical emergency? Security system failure? Our rapid response team is available 24/7 for urgent situations.</p>
                <a href={companyInfo.socialLinks.phone} className="inline-flex items-center gap-2 bg-brand-orange text-white font-medium px-6 py-3 rounded-lg hover:bg-brand-orange-600 transition-colors">
                  <Phone className="h-5 w-5" />
                  Emergency Hotline: {companyInfo.phone}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card padding="lg" className="shadow-lg shadow-brand">
                <h3 className="font-heading font-bold text-heading-lg text-brand-navy mb-6">Request a Quote</h3>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex items-start gap-3"
                    role="alert"
                  >
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-800">Success!</p>
                      <p className="text-green-700 text-body-sm mt-1">{submitMessage}</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3"
                    role="alert"
                  >
                    <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-red-800">Submission Failed</p>
                      <p className="text-red-700 text-body-sm mt-1">{submitMessage}</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="John Doe"
                      required
                      autoComplete="name"
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="john@example.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Phone Number"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      error={errors.phone}
                      placeholder="+254 7XX XXX XXX"
                      required
                      autoComplete="tel"
                    />
                    <Select
                      label="Service Required"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      error={errors.service}
                      options={serviceOptions}
                      placeholder="Select a service"
                      required
                    />
                  </div>

                  <Input
                    label="Project Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    error={errors.location}
                    placeholder="e.g., Westlands, Nairobi"
                    required
                  />

                  <Textarea
                    label="Project Details"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Describe your project requirements, timeline, budget range, and any specific needs..."
                    rows={5}
                    required
                  />

                  <Button type="submit" fullWidth size="lg" loading={submitStatus === 'submitting'}>
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Send Request
                      </>
                    )}
                  </Button>

                  <p className="text-center text-body-sm text-brand-grey-500">
                    By submitting, you agree to our <a href="#" className="link">Privacy Policy</a> and <a href="#" className="link">Terms of Service</a>.
                  </p>
                </form>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}