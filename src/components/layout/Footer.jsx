import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Linkedin, Github, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/deepak-pal-coder/',
      label: 'LinkedIn',
      hoverColor: 'hover:text-[#0A66C2]'
    },
    {
      icon: Github,
      href: 'https://github.com/deepak-pal',
      label: 'GitHub',
      hoverColor: 'hover:text-white'
    },
    {
      icon: Mail,
      href: 'mailto:deepakpal7087@gmail.com',
      label: 'Email',
      hoverColor: 'hover:text-primary'
    },
  ];

  return (
    <footer className="bg-matte-black text-matte-white py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            opacity: [0.02, 0.05, 0.02],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-primary/20 via-primary/5 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="space-y-6">
            {/* Logo with animation */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block"
            >
              <motion.p
                className="text-2xl font-bold"
                whileHover={{ rotateY: 10 }}
                style={{ perspective: '500px' }}
              >
                <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                  Growth
                </span>
                <span className="text-matte-white">Smith</span>
              </motion.p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              className="text-matte-text-secondary"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              We Build Websites That Grow Your Business
            </motion.p>

            {/* Social Links with 3D hover effects */}
            <motion.div
              className="flex items-center justify-center gap-4 mt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.4 + index * 0.1,
                    type: 'spring',
                    stiffness: 200
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.2,
                    rotateY: 180,
                    transition: { duration: 0.4 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-matte-charcoal border border-primary/20 text-matte-text-muted ${social.hoverColor} hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* Divider */}
            <motion.div
              className="w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto my-6"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            />

            {/* Copyright with animation */}
            <motion.p
              className="flex items-center justify-center gap-2 text-matte-text-muted text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
            >
              <span>© {currentYear} GrowthSmith. Built with</span>
              <motion.span
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              </motion.span>
              <span>and</span>
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <Zap className="w-4 h-4 text-primary" />
              </motion.span>
              <span>for your business growth</span>
            </motion.p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
