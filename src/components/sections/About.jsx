import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Award, Users, Briefcase, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '4+', label: 'Years Experience' },
    { icon: Users, value: '150+', label: 'Happy Clients' },
    { icon: Briefcase, value: '12+', label: 'Industries Served' },
    { icon: TrendingUp, value: '200%', label: 'Average ROI' },
  ];

  return (
    <section id="about" className="py-20 bg-matte-black">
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
            <h2 className="text-4xl font-bold text-matte-white mb-4">About Growthsmith</h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              We engineer growth with tools, systems, and strategies that turn clicks into customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image/Avatar Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                  alt="GrowthX Digital Team"
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-midnight font-semibold text-sm">Data-Driven Growth</p>
                    <p className="text-midnight/70 text-xs">Automation in Action</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-semibold text-matte-white mb-2">
                We Don't Just Market — We Engineer Growth
              </h3>
              <div className="flex flex-col gap-2 mb-6">
                <div className="inline-flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full w-fit">
                  <span className="text-primary font-semibold">📈</span>
                  <span className="text-sm font-semibold text-matte-white">Boosted client revenue by 320% in under 8 months</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-midnight/10 px-3 py-1 rounded-full w-fit">
                  <span className="text-midnight font-semibold">🎯</span>
                  <span className="text-sm font-semibold text-matte-white">12+ industries served, 95% client retention rate</span>
                </div>
              </div>
              <div className="space-y-4 text-matte-text-secondary">
                <p>
                  Growthsmith specializes in creating tools, systems, and strategies that don't just 
                  make your business look good online — they make your business grow.
                </p>
                <p>
                  From smart websites that convert visitors into customers, to automation tools that save 
                  you time, to marketing funnels that drive consistent revenue — we design the entire 
                  growth engine for you.
                </p>
                <p>
                  We believe in data-driven decisions, automation over repetition, and strategy over 
                  guesswork. Our approach combines cutting-edge technology with ROI-focused strategies to 
                  deliver measurable results that impact your bottom line.
                </p>
              </div>
              <Button size="lg" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Start Your Project
              </Button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="text-center p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 bg-matte-charcoal border-primary/20">
                  <CardContent className="p-0 space-y-2">
                    <stat.icon className="w-8 h-8 text-primary mx-auto" />
                    <div className="text-3xl font-bold text-matte-white">{stat.value}</div>
                    <div className="text-sm text-matte-text-muted">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Section Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="w-24 h-1 bg-gradient-to-r from-primary to-midnight mx-auto mt-16 rounded-full"
        />
      </div>
    </section>
  );
};

export default About;