import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Button } from '../ui/button';

const Hero = () => {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPortfolio = () => {
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-matte-black via-matte-charcoal/50 to-matte-black overflow-hidden">
      
      {/* Sophisticated Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 0.8, 1],
            rotate: [0, -120, -240],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-l from-primary/15 via-primary/8 to-transparent rounded-full blur-3xl"
        />
        
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }} />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center min-h-[85vh] flex flex-col justify-center">
          
          {/* Company Badge */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/20 px-6 py-3 rounded-2xl text-sm font-medium text-matte-white shadow-lg shadow-primary/10 mb-8"
          >
            <div className="relative">
              <Sparkles className="w-4 h-4 text-primary" />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 w-4 h-4"
              >
                <Sparkles className="w-4 h-4 text-primary/50" />
              </motion.div>
            </div>
            <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent font-semibold">
              GrowthX Digital
            </span>
          </motion.div> */}

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8 mb-12"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-matte-white leading-tight tracking-tight">
              Turn Your Website Into a{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-primary-400 to-primary bg-clip-text text-transparent">
                  Revenue Engine
                </span>
                {/* Animated underline */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 1 }}
                  className="absolute -bottom-3 left-0 right-0 h-2 bg-gradient-to-r from-primary/40 via-primary/60 to-primary/40 rounded-full blur-sm"
                />
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-400 rounded-full"
                />
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-matte-text-secondary font-medium max-w-3xl mx-auto leading-relaxed">
              We combine <span className="text-primary font-semibold">strategy</span>, 
              <span className="text-primary-400 font-semibold"> automation</span>, and 
              <span className="text-primary-300 font-semibold"> growth tools</span> to help 
              150+ businesses scale exponentially.
            </p>
          </motion.div>

          {/* Trust Indicators */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-8 py-8 border-y border-matte-border/30 mb-12"
          >
            {[
              { number: '150+', label: 'Happy Clients', gradient: 'from-primary to-primary-400' },
              { number: '200%', label: 'Avg ROI', gradient: 'from-primary-400 to-primary-300' },
              { number: '12+', label: 'Industries', gradient: 'from-primary-300 to-primary' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="text-center group"
              >
                <div className={`text-4xl sm:text-5xl font-bold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.number}
                </div>
                <div className="text-sm text-matte-text-muted font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div> */}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="group relative text-lg px-10 py-7 bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Start Your Growth Journey
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={scrollToPortfolio}
              className="text-lg px-10 py-7 rounded-2xl font-semibold border-2 border-primary/40 text-primary bg-primary/5 hover:bg-primary/10 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 backdrop-blur-sm transition-all duration-300"
            >
              View Our Results
            </Button>
          </motion.div>

          {/* Floating Elements */}
          {/* <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 right-8 w-20 h-20 bg-gradient-to-br from-primary to-primary-600 rounded-2xl shadow-2xl shadow-primary/30 flex items-center justify-center"
          >
            <Zap className="w-10 h-10 text-white" />
          </motion.div>

          <motion.div
            animate={{ 
              y: [0, 15, 0],
              x: [0, 8, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
            className="absolute bottom-1/4 left-8 w-16 h-16 bg-gradient-to-br from-primary-300 to-primary-500 rounded-xl shadow-2xl shadow-primary/20 flex items-center justify-center"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div> */}

        </div>
      </div>
    </section>
  );
};

export default Hero;