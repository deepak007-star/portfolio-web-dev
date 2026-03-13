import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Code, Rocket } from 'lucide-react';
import { Button } from '../ui/button';

const Hero = () => {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const floatingIcons = [
    { Icon: Code, delay: 0, x: '10%', y: '20%', size: 'w-12 h-12' },
    { Icon: Rocket, delay: 2, x: '85%', y: '15%', size: 'w-10 h-10' },
    { Icon: Sparkles, delay: 1, x: '75%', y: '75%', size: 'w-8 h-8' },
    { Icon: Zap, delay: 3, x: '15%', y: '70%', size: 'w-10 h-10' },
  ];

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-matte-black via-matte-charcoal/50 to-matte-black overflow-hidden"
    >
      {/* Mouse-following spotlight */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div className="w-[600px] h-[600px] bg-gradient-radial from-primary/20 via-primary/5 to-transparent rounded-full blur-3xl" />
      </motion.div>

      {/* 3D Animated Background Orbs */}
      <div className="absolute inset-0" style={{ perspective: '1000px' }}>
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotateX: [0, 20, 0],
            rotateY: [0, 180, 360],
            z: [0, 100, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 via-primary/15 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 0.7, 1],
            rotateX: [0, -15, 0],
            rotateY: [0, -120, -240],
            z: [0, -50, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-l from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [0.8, 1.2, 0.8],
            rotateZ: [0, 90, 180],
            opacity: [0.15, 0.35, 0.15]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 rounded-full blur-3xl"
        />
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <motion.div
          animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Floating 3D Icons */}
      {floatingIcons.map(({ Icon, delay, x, y, size }, index) => (
        <motion.div
          key={index}
          className="absolute hidden md:flex"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            y: [0, -20, 0],
            rotateY: [0, 180, 360],
            rotateX: [0, 15, 0],
          }}
          transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className={`${size} p-3 bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm rounded-2xl border border-primary/20 shadow-lg shadow-primary/10`}>
            <Icon className="w-full h-full text-primary" />
          </div>
        </motion.div>
      ))}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center min-h-[85vh] flex flex-col justify-center">

          {/* Main Headline with 3D Effect */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ perspective: '1000px' }}
            className="space-y-8 mb-12"
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-matte-white leading-tight tracking-tight"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                We Build Websites That{' '}
              </motion.span>
              <motion.span
                className="relative inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span className="bg-gradient-to-r from-primary via-primary-400 to-primary bg-clip-text text-transparent">
                  Grow Your Business
                </span>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 1.2 }}
                  className="absolute -bottom-3 left-0 right-0 h-2 bg-gradient-to-r from-primary/40 via-primary/70 to-primary/40 rounded-full blur-sm"
                />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-400 rounded-full"
                />
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl text-matte-text-secondary font-medium max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              Get more customers and increase sales with{' '}
              <motion.span
                className="text-primary font-semibold relative inline-block"
                whileHover={{ scale: 1.05, rotateZ: -2 }}
              >
                professional websites
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/50"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                />
              </motion.span>,{' '}
              <motion.span
                className="text-primary-400 font-semibold relative inline-block"
                whileHover={{ scale: 1.05, rotateZ: 2 }}
              >
                custom CRM systems
              </motion.span>, and{' '}
              <motion.span
                className="text-primary-300 font-semibold relative inline-block"
                whileHover={{ scale: 1.05, rotateZ: -2 }}
              >
                e-commerce solutions
              </motion.span>{' '}
              built for Indian businesses.
            </motion.p>
          </motion.div>

          {/* CTA Buttons with 3D hover effects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
            style={{ perspective: '800px' }}
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5, z: 50 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Button
                size="lg"
                onClick={scrollToContact}
                className="group relative text-lg px-10 py-7 bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Get Your Free Quote
                  <motion.span
                    className="ml-3"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5, z: 50 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToPortfolio}
                className="text-lg px-10 py-7 rounded-2xl font-semibold border-2 border-primary/40 text-primary bg-primary/5 hover:bg-primary/15 hover:border-primary/70 hover:shadow-lg hover:shadow-primary/25 backdrop-blur-sm transition-all duration-300"
              >
                See Our Work
              </Button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
