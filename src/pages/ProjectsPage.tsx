import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CTA } from '../components/sections/CTA';
import { projects, projectCategories } from '../data/projects';
import { companyInfo } from '../data/company';
import { cn } from '../utils';

export function ProjectsPage() {
  return (
    <>
      <Helmet>
        <title>Our Projects | {companyInfo.name}</title>
        <meta name="description" content="Explore Milehah Engineering's portfolio of completed projects across residential, commercial, and industrial sectors in Kenya. View our work in electrical installations, security systems, automation, and networking." />
        <meta name="keywords" content="engineering projects Kenya, electrical installation projects, CCTV installation projects, gate automation projects, access control projects, smart home projects Kenya, commercial electrical projects, industrial electrical projects" />
        <meta property="og:title" content={`Our Projects | ${companyInfo.name}`} />
        <meta property="og:description" content="Explore our portfolio of successful engineering projects across residential, commercial, and industrial sectors in Kenya." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://milehah.com/projects" />
        <meta property="og:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Our Projects | ${companyInfo.name}`} />
        <meta name="twitter:description" content="Explore our portfolio of successful engineering projects across residential, commercial, and industrial sectors in Kenya." />
        <meta name="twitter:image" content="https://milehah.com/images/hero/hero-main.jpg" />
        <link rel="canonical" href="https://milehah.com/projects" />
      </Helmet>
      <section className="relative min-h-[60vh] flex items-center bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-teal to-brand-navy-900" />
        <Container className="relative py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-body-sm font-medium mb-4">
              Our Portfolio
            </span>
            <h1 className="font-heading font-bold text-display-xl md:text-display-lg text-white mb-6">
              Projects That Speak for Themselves
            </h1>
            <p className="text-lg md:text-xl text-brand-navy-300 leading-relaxed">
              Explore our completed projects across residential, commercial, and industrial sectors.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="section bg-white" aria-labelledby="projects-list-title">
        <Container>
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {projectCategories.map((category, i) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={cn(
                  'px-5 py-2.5 rounded-full text-body-sm font-medium transition-all duration-fast',
                  'bg-brand-grey-100 text-brand-grey-600 hover:bg-brand-grey-200 hover:text-brand-navy'
                )}
                role="tab"
                aria-selected={false}
              >
                {category.label}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
                role="listitem"
              >
                <Card variant="interactive" padding="none" className="h-full overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.images[0]}
                      alt={`${project.name} - ${project.location}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      width="600"
                      height="450"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <Badge variant="secondary">
                        {projectCategories.find(c => c.id === project.category)?.label}
                      </Badge>
                      <span className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-brand-navy">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-left shadow-lg">
                        <p className="font-heading font-medium text-brand-navy">{project.name}</p>
                        <p className="flex items-center gap-1 text-body-sm text-brand-grey-600 mt-0.5">
                          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {project.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-brand-grey-100">
                    <div className="flex flex-wrap gap-2">
                      {project.services.slice(0, 3).map((service, i) => (
                        <Badge key={i} variant="outline" className="text-body-xs">{service}</Badge>
                      ))}
                      {project.services.length > 3 && (
                        <Badge variant="outline" className="text-body-xs">
                          +{project.services.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section bg-brand-grey-50" aria-labelledby="project-details-title">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-header mb-12"
          >
            <h2 id="project-details-title" className="section-title">Project Details</h2>
            <p className="section-subtitle">Detailed view of each project with full image galleries.</p>
          </motion.div>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                id={project.id}
              >
                <Card padding="lg" className="overflow-hidden">
                  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    <div>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
                        <img
                          src={project.images[0]}
                          alt={`${project.name} - Main view`}
                          className="w-full h-full object-cover"
                          width="800"
                          height="600"
                        />
                      </div>
                      {project.images.length > 1 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {project.images.slice(1, 5).map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt={`${project.name} - Gallery image ${i + 2}`}
                              className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                              loading="lazy"
                              width="200"
                              height="150"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Badge variant="secondary" className="text-body-sm">
                          {projectCategories.find(c => c.id === project.category)?.label}
                        </Badge>
                        <Badge variant="primary" className="text-body-sm">{project.location}</Badge>
                      </div>

                      <h3 className="font-heading font-bold text-display-sm text-brand-navy mb-4">{project.name}</h3>

                      {project.description && (
                        <p className="text-body-lg text-brand-grey-600 mb-6 leading-relaxed">{project.description}</p>
                      )}

                      <div className="mb-6">
                        <h4 className="font-heading font-semibold text-heading-sm text-brand-navy mb-3">Services Provided</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.services.map((service, i) => (
                            <Badge key={i} variant="outline">{service}</Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-brand-grey-200 flex flex-col sm:flex-row gap-4">
                        <Button variant="primary" size="lg">
                          Request Similar Project Quote
                        </Button>
                        <Button variant="secondary" size="lg">
                          Contact Us
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}