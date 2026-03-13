import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import {
  Code2,
  Database,
  Smartphone,
  Cloud,
  Layers,
  GitBranch,
  Palette,
  Server,
  Globe,
  Zap,
  Shield,
  Cpu,
  ArrowRight
} from 'lucide-react';
import Tilt3D from '../ui/tilt3d';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Professional Websites',
      description: 'Beautiful, fast-loading websites that convert visitors into customers and establish your online credibility.',
      icon: Code2,
      features: [
        { icon: Palette, text: 'Modern, Professional Design' },
        { icon: Smartphone, text: 'Works on All Devices' },
        { icon: Zap, text: 'Fast Loading Speed' },
        { icon: Layers, text: 'Easy to Update & Manage' },
      ],
      gradient: 'from-primary via-primary-400 to-primary-300',
      iconBg: 'from-primary/20 to-primary/10',
      iconColor: 'text-primary',
    },
    {
      title: 'Custom CRM Systems',
      description: 'Manage your customers, track sales, and grow your business with our custom-built CRM solutions.',
      icon: Server,
      features: [
        { icon: Database, text: 'Customer Data Management' },
        { icon: Cloud, text: 'Cloud-Based Access Anywhere' },
        { icon: Shield, text: 'Secure & Reliable' },
        { icon: Cpu, text: 'Automated Workflows' },
      ],
      gradient: 'from-primary-300 via-primary to-primary-600',
      iconBg: 'from-primary-300/20 to-primary-300/10',
      iconColor: 'text-primary-300',
    },
    {
      title: 'E-commerce Solutions',
      description: 'Start selling online with our complete e-commerce solutions — from product catalogs to secure payments.',
      icon: Cloud,
      features: [
        { icon: GitBranch, text: 'Product Catalog Management' },
        { icon: Globe, text: 'Payment Gateway Integration' },
        { icon: Zap, text: 'Order Tracking System' },
        { icon: Shield, text: 'Secure Checkout Process' },
      ],
      gradient: 'from-primary-400 via-primary-300 to-primary',
      iconBg: 'from-primary-400/20 to-primary-400/10',
      iconColor: 'text-primary-400',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-matte-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-transparent rounded-full blur-3xl"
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
              Our Services &{' '}
              <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                Solutions
              </span>
            </motion.h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Proven solutions to help your business grow online and get more customers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <Tilt3D maxTilt={12} scale={1.03} glareMaxOpacity={0.2}>
                  <Card className="h-full transition-all duration-500 overflow-hidden group cursor-pointer bg-matte-charcoal border-primary/20 relative">
                    {/* Animated gradient border top */}
                    <motion.div
                      className={`h-1.5 bg-gradient-to-r ${category.gradient} transform origin-left`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                      viewport={{ once: true }}
                    />

                    {/* Background glow on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    <CardHeader className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotateY: 180 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          className={`p-3 rounded-2xl bg-gradient-to-br ${category.iconBg} relative overflow-hidden`}
                        >
                          {/* Icon glow */}
                          <motion.div
                            className="absolute inset-0 bg-primary/20 rounded-2xl"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                          <category.icon className={`w-8 h-8 ${category.iconColor} relative z-10`} />
                        </motion.div>
                        <CardTitle className="text-2xl text-matte-white group-hover:text-primary transition-colors">
                          {category.title}
                        </CardTitle>
                      </div>
                      <CardDescription className="text-base text-matte-text-secondary">
                        {category.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="relative z-10">
                      <div className="space-y-3 mb-6">
                        {category.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 + idx * 0.08 }}
                            viewport={{ once: true }}
                            whileHover={{ x: 5 }}
                            className="flex items-center gap-3 group/item"
                          >
                            <motion.div
                              whileHover={{ rotate: 360, scale: 1.2 }}
                              transition={{ duration: 0.5 }}
                            >
                              <feature.icon className="w-5 h-5 text-primary flex-shrink-0 group-hover/item:text-primary-400 transition-colors" />
                            </motion.div>
                            <span className="text-matte-text-secondary group-hover/item:text-matte-white transition-colors">
                              {feature.text}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          className={`w-full group/btn bg-gradient-to-r ${category.gradient} hover:opacity-90 text-white font-semibold`}
                          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          <span>Get Started</span>
                          <motion.span
                            className="ml-2 inline-block"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <ArrowRight className="w-4 h-4" />
                          </motion.span>
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </Tilt3D>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <motion.p
              className="text-matte-text-secondary mb-6 text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              Ready to grow your business online? Let's discuss how we can help.
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ perspective: '800px' }}>
              <motion.div
                whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Button
                  size="lg"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40"
                >
                  Get a Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-primary/40 text-primary hover:bg-primary/10"
                >
                  See Our Work
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
