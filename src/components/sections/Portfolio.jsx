import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { Button } from '../ui/button';
import Tilt3D from '../ui/tilt3d';

const Portfolio = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="portfolio" className="py-20 bg-matte-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary-400 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header with 3D effect */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 40, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ perspective: '1000px' }}
          >
            <motion.h2
              className="text-4xl font-bold text-matte-white mb-4"
              whileHover={{ scale: 1.02 }}
            >
              Our Client{' '}
              <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                Success Stories
              </span>
            </motion.h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Real results for real businesses. See how we've helped companies like yours grow online.
            </p>
          </motion.div>

          {/* Portfolio Grid with 3D cards */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {portfolioData.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Tilt3D maxTilt={10} scale={1.03} glareMaxOpacity={0.15}>
                  <motion.div
                    onHoverStart={() => setHoveredId(project.id)}
                    onHoverEnd={() => setHoveredId(null)}
                    className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 bg-matte-charcoal border border-primary/10 hover:border-primary/30"
                  >
                    {/* Image Container with parallax effect */}
                    <div className="relative h-64 overflow-hidden bg-matte-black">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        animate={{
                          scale: hoveredId === project.id ? 1.15 : 1,
                        }}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Gradient overlay - always visible but intensifies on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/20 to-transparent"
                        animate={{
                          opacity: hoveredId === project.id ? 1 : 0.5
                        }}
                        transition={{ duration: 0.3 }}
                      />

                      {/* Buttons overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center gap-4"
                      >
                        <motion.div
                          initial={{ y: 30, opacity: 0 }}
                          animate={{
                            y: hoveredId === project.id ? 0 : 30,
                            opacity: hoveredId === project.id ? 1 : 0
                          }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          whileHover={{ scale: 1.1, rotateZ: -5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            size="sm"
                            className="px-6 py-3 bg-white text-matte-black hover:bg-primary hover:text-white font-semibold shadow-xl transition-all duration-300"
                            asChild
                          >
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-1" />
                              Live
                            </a>
                          </Button>
                        </motion.div>
                        {project.github && (
                          <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{
                              y: hoveredId === project.id ? 0 : 30,
                              opacity: hoveredId === project.id ? 1 : 0
                            }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                            whileHover={{ scale: 1.1, rotateZ: 5 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-matte-black/80 border-white/40 text-white hover:bg-primary hover:border-primary font-semibold shadow-xl transition-all duration-300"
                              asChild
                            >
                              <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4 h-4 mr-1" />
                                Code
                              </a>
                            </Button>
                          </motion.div>
                        )}
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6 relative">
                      {/* Animated border line */}
                      <motion.div
                        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                        viewport={{ once: true }}
                      />

                      <motion.h3
                        className="text-xl font-semibold text-matte-white mb-2 group-hover:text-primary transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        {project.title}
                      </motion.h3>
                      <p className="text-matte-text-secondary mb-4 text-sm">
                        {project.description}
                      </p>

                      {/* Tags with staggered animation */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <motion.span
                            key={tagIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.4 + tagIndex * 0.05 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.1, y: -2 }}
                            className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Tilt3D>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <motion.p
              className="text-matte-text-secondary mb-6 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              Want similar results for your business? Let's make it happen.
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400 }}
              style={{ perspective: '800px' }}
              className="inline-block"
            >
              <Button
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
