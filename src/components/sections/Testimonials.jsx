import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Star, Quote } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-matte-black">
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
            <h2 className="text-4xl font-bold text-matte-white mb-4">What Our Clients Say</h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Real feedback from real businesses we've helped grow
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 relative overflow-hidden bg-matte-charcoal border-primary/20">
                  {/* Quote Icon Background */}
                  <div className="absolute top-0 right-0 p-6 opacity-5">
                    <Quote className="w-24 h-24 text-primary" />
                  </div>
                  
                  <CardContent className="p-6 relative z-10">
                    {/* Rating Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>

                    {/* Testimonial Content */}
                    <p className="text-matte-text-secondary mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-matte-white">{testimonial.name}</h4>
                        <p className="text-sm text-matte-text-muted">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-8 p-6 bg-matte-charcoal border border-primary/20 rounded-2xl shadow-lg shadow-primary/10">
              <div>
                <div className="text-3xl font-bold text-primary">150+</div>
                <div className="text-sm text-matte-text-muted">Happy Clients</div>
              </div>
              <div className="w-px h-12 bg-matte-border" />
              <div>
                <div className="text-3xl font-bold text-primary">200%</div>
                <div className="text-sm text-matte-text-muted">Average ROI</div>
              </div>
              <div className="w-px h-12 bg-matte-border" />
              <div>
                <div className="text-3xl font-bold text-primary">12+</div>
                <div className="text-sm text-matte-text-muted">Industries Served</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;