import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-matte-black text-matte-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="space-y-4">
            <p className="text-primary font-bold text-lg">
              Growthsmith
            </p>
            <p className="text-matte-text-secondary">
              We Don't Just Build Websites — We Build Growth Machines
            </p>
            <div className="flex items-center justify-center gap-4 mt-4">
              <a href="#" className="text-matte-text-muted hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-matte-text-muted hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <p className="flex items-center justify-center gap-1 text-matte-text-muted text-sm mt-4">
              © {currentYear} Growthsmith. Powered by 
              <Zap className="w-4 h-4 text-primary" /> 
              Growth Technology
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;