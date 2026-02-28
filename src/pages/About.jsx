import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, Trophy, Target, Heart, Sparkles } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Destinations', value: '150+', icon: Globe },
    { label: 'Happy Travelers', value: '50k+', icon: Users },
    { label: 'Awards Won', value: '12', icon: Trophy },
    { label: 'Customer Rating', value: '4.9/5', icon: Heart },
  ];

  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary-950 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-12 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6"
          >
            Redefining the Way You <span className="text-primary-400">Explore</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-lg max-w-2xl mx-auto"
          >
            VoyageLux is more than just a booking platform. We are a collection of storytellers, explorers, and curators dedicated to crafting unforgettable journeys.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 md:px-12 -mt-16 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center"
            >
              <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-4">
                <stat.icon size={24} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-600 font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-8 leading-tight">Crafting Memories Since <span className="text-primary-500">2010</span></h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Founded by a group of passionate travelers, VoyageLux was born from a simple belief: that travel should be transformative, not just transactional. We've spent over a decade building relationships with local guides and luxury resorts to ensure every trip we offer is authentic and exceptional.
            </p>
            <div className="space-y-4">
                <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600"><Target size={20} /></div>
                    <span className="font-bold text-slate-800">Mission: To personalize global exploration.</span>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600"><Sparkles size={20} /></div>
                    <span className="font-bold text-slate-800">Vision: To become the world's most trusted travel curator.</span>
                </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" 
              alt="Team Trekking" 
              className="rounded-[3rem] shadow-2xl"
            />
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl hidden lg:block border border-slate-100">
                <p className="text-primary-600 font-black text-4xl mb-1">100%</p>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest leading-none">Sustainable Tours</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
