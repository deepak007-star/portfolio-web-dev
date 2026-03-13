import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Mail, Phone, MapPin, Send, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import Tilt3D from '../ui/tilt3d';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'deepakpal7087@gmail.com', href: 'mailto:deepakpal7087@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 70877 66698', href: 'tel:+917087766698' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
  ];

  return (
    <section id="contact" className="py-20 bg-matte-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-400 rounded-full blur-3xl"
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
              Let's Grow{' '}
              <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                Your Business
              </span>
            </motion.h2>
            <p className="text-lg text-matte-text-secondary max-w-2xl mx-auto">
              Ready to get more customers and boost your sales? Tell us about your business and we'll show you how we can help.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Contact Information with 3D cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-1 space-y-6"
            >
              <div>
                <motion.h3
                  className="text-2xl font-semibold text-matte-white mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Get In Touch
                </motion.h3>
                <motion.p
                  className="text-matte-text-secondary mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  Ready to take your business online or upgrade your digital presence?
                  Share your requirements and we'll get back to you within 24 hours with a free quote.
                </motion.p>
              </div>

              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Tilt3D maxTilt={10} scale={1.02} glareMaxOpacity={0.1}>
                    <motion.a
                      href={item.href}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="flex items-center gap-4 group p-4 rounded-xl bg-matte-charcoal/50 border border-primary/10 hover:border-primary/30 transition-all"
                    >
                      <motion.div
                        className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors relative overflow-hidden"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <item.icon className="w-6 h-6 text-primary relative z-10" />
                      </motion.div>
                      <div>
                        <p className="text-sm text-matte-text-muted">{item.label}</p>
                        <p className="font-medium text-matte-white group-hover:text-primary transition-colors">
                          {item.value}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-matte-text-muted ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </motion.a>
                  </Tilt3D>
                </motion.div>
              ))}

              {/* Decorative element */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
                viewport={{ once: true }}
                className="hidden lg:flex items-center justify-center mt-8"
              >
                <motion.div
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary-400/20 flex items-center justify-center"
                >
                  <Sparkles className="w-10 h-10 text-primary" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Contact Form with 3D effect */}
            <motion.div
              initial={{ opacity: 0, x: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
              style={{ perspective: '1000px' }}
            >
              <Tilt3D maxTilt={5} scale={1.01} glareMaxOpacity={0.1}>
                <Card className="shadow-2xl shadow-primary/10 bg-matte-charcoal border-primary/20 relative overflow-hidden">
                  {/* Animated top border */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-400 to-primary"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                  />

                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          viewport={{ once: true }}
                        >
                          <label className="block text-sm font-medium text-matte-white mb-2">
                            Your Name
                          </label>
                          <motion.div
                            animate={{
                              scale: focusedField === 'name' ? 1.02 : 1,
                              boxShadow: focusedField === 'name'
                                ? '0 0 20px rgba(139, 92, 246, 0.3)'
                                : '0 0 0px rgba(139, 92, 246, 0)'
                            }}
                            className="rounded-lg"
                          >
                            <Input
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              onFocus={() => setFocusedField('name')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="John Doe"
                              className={`transition-all duration-300 ${errors.name ? 'border-red-500' : 'focus:border-primary'}`}
                            />
                          </motion.div>
                          <AnimatePresence>
                            {errors.name && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="mt-1 text-sm text-red-500"
                              >
                                {errors.name}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          viewport={{ once: true }}
                        >
                          <label className="block text-sm font-medium text-matte-white mb-2">
                            Email Address
                          </label>
                          <motion.div
                            animate={{
                              scale: focusedField === 'email' ? 1.02 : 1,
                              boxShadow: focusedField === 'email'
                                ? '0 0 20px rgba(139, 92, 246, 0.3)'
                                : '0 0 0px rgba(139, 92, 246, 0)'
                            }}
                            className="rounded-lg"
                          >
                            <Input
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              onFocus={() => setFocusedField('email')}
                              onBlur={() => setFocusedField(null)}
                              placeholder="your@email.com"
                              className={`transition-all duration-300 ${errors.email ? 'border-red-500' : 'focus:border-primary'}`}
                            />
                          </motion.div>
                          <AnimatePresence>
                            {errors.email && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="mt-1 text-sm text-red-500"
                              >
                                {errors.email}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        viewport={{ once: true }}
                      >
                        <label className="block text-sm font-medium text-matte-white mb-2">
                          Your Message
                        </label>
                        <motion.div
                          animate={{
                            scale: focusedField === 'message' ? 1.01 : 1,
                            boxShadow: focusedField === 'message'
                              ? '0 0 20px rgba(139, 92, 246, 0.3)'
                              : '0 0 0px rgba(139, 92, 246, 0)'
                          }}
                          className="rounded-lg"
                        >
                          <Textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            onFocus={() => setFocusedField('message')}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Tell us about your business, your goals, and how we can help you grow..."
                            rows={6}
                            className={`transition-all duration-300 ${errors.message ? 'border-red-500' : 'focus:border-primary'}`}
                          />
                        </motion.div>
                        <AnimatePresence>
                          {errors.message && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="mt-1 text-sm text-red-500"
                            >
                              {errors.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Submit button with 3D press effect */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98, rotateX: 5 }}
                        style={{ perspective: '500px' }}
                      >
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                              />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </motion.div>

                      {/* Error Message */}
                      <AnimatePresence>
                        {submitError && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl"
                          >
                            <p>{submitError}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Success Message with 3D pop effect */}
                      <AnimatePresence>
                        {isSubmitted && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
                            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                            exit={{ opacity: 0, scale: 0.8, rotateX: 20 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 0.5, repeat: 2 }}
                            >
                              <CheckCircle className="w-6 h-6" />
                            </motion.div>
                            <p>Thank you! Our team will get back to you within 24 hours to discuss your project.</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </CardContent>
                </Card>
              </Tilt3D>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
