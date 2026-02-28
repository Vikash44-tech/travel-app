import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { heroImage } from '../data/tripsData';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState('1');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (location) queryParams.append('location', location);
    if (checkIn) queryParams.append('date', checkIn);
    if (guests) queryParams.append('guests', guests);
    
    navigate(`/trips?${queryParams.toString()}`);
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background with zoom effect */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center animate-zoom"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-black/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="max-w-4xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-widest text-white uppercase bg-white/20 backdrop-blur-md rounded-full border border-white/20">
            Explorer's Choice 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Discover <span className="text-primary-400">Unforgettable</span> Journeys
          </h1>
          <p className="text-xl md:text-2xl text-slate-100 mb-12 max-w-2xl mx-auto drop-shadow-md font-light">
            Embark on a voyage to the world's most breathtaking destinations. Handpicked experiences tailored for you.
          </p>

          {/* Search Bar */}
          <form 
            onSubmit={handleSearch}
            className="bg-white/95 backdrop-blur-md p-3 md:p-4 rounded-3xl shadow-2xl max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center space-y-3 md:space-y-0 md:space-x-4 border border-white/20"
          >
            <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-2xl hover:bg-white border hover:border-primary-200 transition-all group">
              <MapPin className="text-primary-500 w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</label>
                <input 
                  type="text" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Where are you going?" 
                  className="bg-transparent border-none outline-none text-slate-900 w-full placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            <div className="flex flex-1 items-center px-4 py-3 bg-slate-50 rounded-2xl border hover:border-primary-200 transition-all group">
              <Calendar className="text-primary-500 w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Check-in</label>
                <input 
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="bg-transparent border-none outline-none text-slate-900 w-full font-medium cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-1 items-center px-4 py-3 bg-slate-50 rounded-2xl border hover:border-primary-200 transition-all group">
              <Users className="text-primary-500 w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              <div className="text-left w-full">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Guests</label>
                <input 
                  type="number" 
                  min="1"
                  max="10"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-transparent border-none outline-none text-slate-900 w-full font-medium"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white p-4 md:px-10 rounded-2xl font-bold flex items-center justify-center transition-all shadow-lg hover:shadow-primary-300 group overflow-hidden relative"
            >
              <span className="mr-2 relative z-10">Search</span>
              <Search className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </form>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block animate-bounce">
         <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full" />
         </div>
      </div>
    </section>
  );
};

export default Hero;
