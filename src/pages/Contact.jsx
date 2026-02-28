import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2 } from 'lucide-react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formDone, setFormDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormDone(true);
    }, 1500);
  };

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-primary-950 py-24 relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            Get in <span className="text-primary-400">Touch</span>
          </motion.h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Have a question about a trip? Or want a custom itinerary? Our travel experts are here to help you 24/7.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-12 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
            >
                <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6">
                    <Mail size={24} />
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-2">Email Us</h4>
                <p className="text-slate-500 font-medium">hello@voyagelux.travel</p>
                <p className="text-slate-500 font-medium">support@voyagelux.travel</p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.1 }}
               className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
            >
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6">
                    <Phone size={24} />
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-2">Call Us</h4>
                <p className="text-slate-500 font-medium">+1 (234) 567-890</p>
                <p className="text-slate-500 font-medium">Mon-Fri, 9am - 10pm</p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.2 }}
               className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
            >
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                    <MapPin size={24} />
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-2">Our Office</h4>
                <p className="text-slate-500 font-medium">789 Adventure Drive</p>
                <p className="text-slate-500 font-medium">Brooklyn, NY 11201</p>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-16 shadow-2xl border border-slate-100 relative overflow-hidden"
          >
            {formDone ? (
                <div className="py-20 text-center space-y-6">
                    <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Send size={40} />
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-900">Message Sent!</h3>
                    <p className="text-slate-500 text-lg max-w-md mx-auto font-medium">Thank you for reaching out. One of our experts will get back to you within 24 hours.</p>
                    <button 
                        onClick={() => setFormDone(false)}
                        className="text-primary-600 font-bold hover:underline"
                    >
                        Send another message
                    </button>
                </div>
            ) : (
                <>
                    <div className="mb-12">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4 flex items-center">
                            <MessageSquare className="mr-3 text-primary-600" size={32} />
                            Send a Message
                        </h2>
                        <p className="text-slate-400 font-medium">Got a custom request? Fill out the form below and we'll be in touch soon.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Full Name</label>
                                <input type="text" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Email Address</label>
                                <input type="email" required placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Travel interest</label>
                            <select className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all appearance-none cursor-pointer">
                                <option>Beach & Island</option>
                                <option>Mountain & Adventure</option>
                                <option>Cultural & History</option>
                                <option>Luxury Retreat</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Your Message</label>
                            <textarea required rows="5" placeholder="Tell us about your dream trip..." className="w-full bg-slate-50 border border-slate-100 py-4 px-6 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all resize-none"></textarea>
                        </div>
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-500/20 flex items-center justify-center space-x-3 group active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                            <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                        </button>
                    </form>
                </>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
