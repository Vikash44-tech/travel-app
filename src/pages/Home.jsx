import React from 'react';
import Hero from '../components/Hero';
import FeaturedTrips from '../components/FeaturedTrips';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Globe, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-slate-50">
      <Hero />
      
      {/* Trust Badges */}
      <section className="py-12 bg-white relative z-20 -mt-10 mx-4 md:mx-20 rounded-3xl shadow-xl border border-slate-50 overflow-hidden">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="flex items-center space-x-4 pb-6 md:pb-0 md:px-8">
              <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-2xl text-blue-600 shrink-0">
                <Shield size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Secure Booking</h4>
                <p className="text-xs text-slate-500">100% Protected payments</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 py-6 md:py-0 md:px-8">
              <div className="w-12 h-12 bg-amber-50 flex items-center justify-center rounded-2xl text-amber-600 shrink-0">
                <Sparkles size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Best Price Guarantee</h4>
                <p className="text-xs text-slate-500">No hidden booking fees</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 py-6 md:py-0 md:px-8">
              <div className="w-12 h-12 bg-indigo-50 flex items-center justify-center rounded-2xl text-indigo-600 shrink-0">
                <Globe size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Global Support</h4>
                <p className="text-xs text-slate-500">24/7 dedicated assistance</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-6 md:pt-0 md:px-8">
              <div className="w-12 h-12 bg-rose-50 flex items-center justify-center rounded-2xl text-rose-600 shrink-0">
                <Heart size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Eco-Conscious</h4>
                <p className="text-xs text-slate-500">Sustainable travel options</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedTrips />
    </div>
  );
};

export default Home;
