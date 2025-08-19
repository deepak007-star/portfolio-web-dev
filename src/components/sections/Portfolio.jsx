import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { Button } from '../ui/button';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState(null);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'web', label: 'Web Development' },
    { value: 'automation', label: 'Automation & Tools' },
    { value: 'gmb', label: 'GMB Optimization' },
  ];

  const filteredProjects = filter === 'all' 
    ? portfolioData 
    : portfolioData.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-matte-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-matte-white mb-4">Our Work</h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Real projects. Real results. Real growth for our clients.
            </p>
          </div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={filter === category.value ? 'default' : 'outline'}
                onClick={() => setFilter(category.value)}
                className="transition-all duration-300"
              >
                {category.label}
              </Button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  onHoverStart={() => setHoveredId(project.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-matte-black/40 to-transparent flex items-end justify-center p-6"
                    >
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ 
                          y: hoveredId === project.id ? 0 : 20, 
                          opacity: hoveredId === project.id ? 1 : 0 
                        }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="flex justify-center"
                      >
                        <Button
                          size="sm"
                          className="bg-white/90 w-full text-matte-black hover:bg-white hover:scale-105 font-semibold shadow-lg transition-all duration-300"
                          asChild
                        >
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            View Live
                          </a>
                        </Button>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-matte-charcoal">
                    <h3 className="text-xl font-semibold text-matte-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-matte-text-secondary mb-3">
                      {project.description}
                    </p>
                    {/* {project.results && (
                      <div className="mb-4 p-3 bg-primary/5 border-l-4 border-primary rounded-r">
                        <p className="text-sm font-semibold text-primary">📈 Results:</p>
                        <p className="text-sm text-matte-white">{project.results}</p>
                      </div>
                    )} */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-matte-text-secondary mb-4">
              Ready to see similar results for your business? Let's build your growth engine.
            </p>
            <Button 
              size="lg"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Project
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;