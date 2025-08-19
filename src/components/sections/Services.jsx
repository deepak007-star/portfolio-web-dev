import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { 
  Code2, 
  Gauge, 
  Search, 
  Zap,
  Cog,
  BarChart3,
  Brain,
  TrendingUp,
  Target,
  Users,
  MapPin,
  MessageSquare
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Websites That Sell, Not Just Look Pretty',
      description: 'Websites built for speed, SEO, and conversions. Increased a retail client’s online sales by 150% in 6 months.',
      icon: Code2,
      features: [
        { icon: Gauge, text: 'Built for speed & performance' },
        { icon: Search, text: 'SEO-optimized from day one' },
        { icon: BarChart3, text: 'Custom dashboards & analytics' },
        { icon: Cog, text: 'CRM & tool integrations' },
      ],
      color: 'bg-primary',
    },
    {
      title: 'Automation That Saves You Time & Money',
      description: 'Custom tools that save time, reduce errors, and scale your operations automatically. Reduced client operational costs by 60% through smart automation.',
      icon: Cog,
      features: [
        { icon: Zap, text: 'Lead management automation' },
        { icon: TrendingUp, text: 'Sales funnel optimization' },
        { icon: Brain, text: 'AI-powered chatbots' },
        { icon: BarChart3, text: 'Real-time reporting dashboards' },
      ],
      color: 'bg-midnight',
    },
    {
      title: 'Marketing Strategies That Deliver ROI',
      description: 'Data-driven campaigns that deliver measurable ROI, not just vanity metrics. Generated 200%+ ROI for 95% of our marketing clients.',
      icon: Target,
      features: [
        { icon: MapPin, text: 'GMB Top 3 Map Pack ranking' },
        { icon: Search, text: 'SEO & content marketing' },
        { icon: Users, text: 'Social media growth' },
        { icon: MessageSquare, text: 'Review & reputation management' },
      ],
      color: 'bg-primary',
    },
  ];

  return (
    <section id="services" className="py-20 bg-matte-black">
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
            <h2 className="text-4xl font-bold text-matte-white mb-4">Our Services</h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Tools + Strategy + Automation = Exponential Growth for Your Business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-300 overflow-hidden group cursor-pointer bg-matte-charcoal border-primary/20">
                  <div className={`h-2 ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className={`p-3 rounded-2xl bg-gradient-to-br ${service.color === 'bg-primary' ? 'from-primary/20 to-primary/10' : service.color === 'bg-midnight' ? 'from-midnight/20 to-midnight/10' : 'from-gray-200 to-gray-100'}`}
                      >
                        <service.icon className={`w-8 h-8 ${service.color === 'bg-primary' ? 'text-primary' : service.color === 'bg-midnight' ? 'text-midnight' : 'text-gray-700'}`} />
                      </motion.div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 + idx * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-3"
                        >
                          <feature.icon className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-matte-text-secondary">{feature.text}</span>
                        </motion.div>
                      ))}
                    </div>
                    <Button 
                      className="w-full group/btn"
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Get Started
                      <motion.span
                        className="ml-2"
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                      >
                        →
                      </motion.span>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-matte-text-secondary mb-6">
              Ready to 10x your growth? Let's build your custom growth engine today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primary/90 text-midnight font-semibold"
              >
                Book a Free Growth Audit
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Discuss Your Project
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;