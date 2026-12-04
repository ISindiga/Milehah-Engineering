import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Expand, MapPin, Tag } from 'lucide-react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { projects, projectCategories } from '../../data/projects';
import { cn } from '../../utils';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [currentProject, setCurrentProject] = useState<typeof projects[0] | null>(null);
  
  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);
  
  const openLightbox = (project: typeof projects[0], index: number) => {
    setCurrentProject(project);
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };
  
  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentProject(null);
    document.body.style.overflow = '';
  };
  
  const navigateLightbox = (direction: number) => {
    if (!currentProject) return;
    const projectImages = currentProject.images;
    setLightboxIndex((prev) => (prev + direction + projectImages.length) % projectImages.length);
  };
  
  return (
    <section id="projects" className="section bg-white" aria-labelledby="projects-title">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-header mb-10"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-body-sm font-medium mb-4">
            Our Work
          </span>
          <h2 id="projects-title" className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A portfolio of successful installations across residential, commercial, and industrial sectors.
          </p>
        </motion.div>
        
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {projectCategories.map((category, i) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-5 py-2.5 rounded-full text-body-sm font-medium transition-all duration-fast',
                activeCategory === category.id
                  ? 'bg-brand-navy text-white shadow-lg shadow-brand'
                  : 'bg-brand-grey-100 text-brand-grey-600 hover:bg-brand-grey-200 hover:text-brand-navy'
              )}
              role="tab"
              aria-selected={activeCategory === category.id}
            >
              {category.label}
            </motion.button>
          ))}
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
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
                      <button
                        onClick={() => openLightbox(project, 0)}
                        className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-brand-navy hover:bg-white shadow-lg transition-all"
                        aria-label={`View ${project.name} gallery`}
                      >
                        <Expand className="h-5 w-5" />
                      </button>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <button
                        onClick={() => openLightbox(project, 0)}
                        className="w-full bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-left shadow-lg hover:bg-white transition-colors"
                        aria-label={`View ${project.name} gallery`}
                      >
                        <p className="font-heading font-medium text-brand-navy">{project.name}</p>
                        <p className="flex items-center gap-1 text-body-sm text-brand-grey-600 mt-0.5">
                          <MapPin className="h-3 w-3" />
                          {project.location}
                        </p>
                      </button>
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
          </motion.div>
        </AnimatePresence>
        
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <p className="text-brand-grey-600">No projects found in this category.</p>
          </motion.div>
        )}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button variant="secondary" size="lg" asChild>
            <a href="/projects">View All Projects</a>
          </Button>
        </motion.div>
      </Container>
      
      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && currentProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${currentProject.name} gallery`}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                aria-label="Close gallery"
              >
                <Search className="h-6 w-6" />
              </button>
              
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                <img
                  src={currentProject.images[lightboxIndex]}
                  alt={`${currentProject.name} - Image ${lightboxIndex + 1} of ${currentProject.images.length}`}
                  className="w-full h-full object-contain"
                />
              </div>
              
              {currentProject.images.length > 1 && (
                <>
                  <button
                    onClick={() => navigateLightbox(-1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() => navigateLightbox(1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              }
              
              <div className="mt-6 text-center">
                <p className="font-heading font-bold text-heading-md text-white">{currentProject.name}</p>
                <p className="flex items-center justify-center gap-1 text-brand-navy-300 mt-1">
                  <MapPin className="h-4 w-4" />
                  {currentProject.location}
                </p>
                <div className="mt-4 flex justify-center gap-2">
                  {currentProject.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setLightboxIndex(i)}
                      className={cn(
                        'w-2 h-2 rounded-full transition-all',
                        i === lightboxIndex
                          ? 'bg-white w-6'
                          : 'bg-white/30 hover:bg-white/50'
                      )}
                      aria-label={`Go to image ${i + 1}`}
                      aria-current={i === lightboxIndex ? 'true' : 'false'}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
