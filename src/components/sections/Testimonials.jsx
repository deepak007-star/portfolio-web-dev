import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Star, Quote } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';
import Tilt3D from '../ui/tilt3d';

// Animated Counter for social proof stats
const AnimatedStat = ({ value, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const numericValue = parseInt(value.toString().replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (!isInView) return;
    const startTime = Date.now();
    const duration = 2000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * numericValue));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, numericValue]);

  return (
    <div ref={ref} className="text-center">
      <motion.div
        className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent"
        whileHover={{ scale: 1.1 }}
      >
        {count}{suffix}
      </motion.div>
      <div className="text-sm text-matte-text-muted">{label}</div>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-matte-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary/3 via-transparent to-transparent rounded-full blur-3xl"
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
              What Our{' '}
              <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                Clients Say
              </span>
            </motion.h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Hear from businesses we've helped grow online
            </p>
          </motion.div>

          {/* Testimonials Grid with 3D cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Tilt3D maxTilt={8} scale={1.02} glareMaxOpacity={0.1}>
                  <Card className="h-full hover:shadow-2xl hover:shadow-primary/15 transition-all duration-500 relative overflow-hidden bg-matte-charcoal border-primary/20 group">
                    {/* Animated top border */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-400 to-primary"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                      viewport={{ once: true }}
                    />

                    {/* Quote Icon Background with animation */}
                    <motion.div
                      className="absolute top-0 right-0 p-6"
                      animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Quote className="w-24 h-24 text-primary opacity-5 group-hover:opacity-10 transition-opacity" />
                    </motion.div>

                    <CardContent className="p-6 relative z-10">
                      {/* Animated Rating Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0, rotate: -180 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: 0.3 + i * 0.1,
                              type: 'spring',
                              stiffness: 200
                            }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.3, rotate: 15 }}
                          >
                            <Star className="w-5 h-5 fill-primary text-primary" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Testimonial Content */}
                      <motion.p
                        className="text-matte-text-secondary mb-6 leading-relaxed italic"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                      >
                        "{testimonial.content}"
                      </motion.p>

                      {/* Author Info with hover effect */}
                      <motion.div
                        className="text-left flex items-center gap-3"
                        whileHover={{ x: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-matte-white group-hover:text-primary transition-colors">
                            {testimonial.name}
                          </h4>
                          <p className="text-sm text-matte-text-muted">{testimonial.role}</p>
                        </div>
                      </motion.div>
                    </CardContent>
                  </Card>
                </Tilt3D>
              </motion.div>
            ))}
          </div>

          {/* Social Proof Stats with 3D effect */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
            style={{ perspective: '1000px' }}
          >
            <Tilt3D maxTilt={5} scale={1.02} glareMaxOpacity={0.15}>
              <div className="inline-flex items-center gap-8 p-8 bg-matte-charcoal border border-primary/20 rounded-2xl shadow-xl shadow-primary/10 relative overflow-hidden">
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                />

                <AnimatedStat value={20} suffix="+" label="Happy Clients" />
                <div className="w-px h-12 bg-primary/20" />
                <AnimatedStat value={50} suffix="+" label="Projects Built" />
                <div className="w-px h-12 bg-primary/20" />
                <AnimatedStat value={4} suffix="+" label="Years Experience" />
              </div>
            </Tilt3D>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
