import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Award, Users, Briefcase, TrendingUp } from 'lucide-react';
import Tilt3D from '../ui/tilt3d';

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const numericValue = parseInt(value.toString().replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (!isInView) return;

    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * numericValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, numericValue, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

const About = () => {
  const stats = [
    { icon: Award, value: 4, suffix: '+', label: 'Years of Excellence', color: 'from-primary to-primary-400' },
    { icon: Briefcase, value: 50, suffix: '+', label: 'Projects Delivered', color: 'from-primary-400 to-primary-300' },
    { icon: Users, value: 20, suffix: '+', label: 'Happy Clients', color: 'from-primary-300 to-primary' },
    { icon: TrendingUp, value: 100, suffix: '%', label: 'On-Time Delivery', color: 'from-primary to-primary-600' },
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
              About{' '}
              <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                GrowthSmith
              </span>
            </motion.h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              A trusted web development partner helping Indian businesses grow online with professional, results-driven solutions.
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6 mb-16"
          >
            <motion.p
              className="text-matte-text-secondary text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              At GrowthSmith, we help Indian businesses grow online with professional websites, custom CRM systems, and e-commerce solutions. From medical practices to retail stores, we deliver results-driven digital solutions aligned with your business goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="text-center"
            >
              <Button
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow"
              >
                Start Your Project
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats with 3D Tilt and Counter Animation */}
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
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <Tilt3D maxTilt={15} scale={1.05} glareMaxOpacity={0.15}>
                  <Card className="text-center p-6 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 bg-matte-charcoal border-primary/20 relative overflow-hidden group">
                    {/* Animated background glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />

                    {/* Animated border */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                      viewport={{ once: true }}
                    />

                    <CardContent className="p-0 space-y-2 relative z-10">
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <stat.icon className="w-8 h-8 text-primary mx-auto" />
                      </motion.div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-sm text-matte-text-muted">{stat.label}</div>
                    </CardContent>
                  </Card>
                </Tilt3D>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Section Divider with animation */}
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
