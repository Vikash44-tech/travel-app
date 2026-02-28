import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TripCard = ({ id, name, destination, price, duration, image }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // viewport={{ once: true }}
      className="card-hover bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col h-full group"
    >
      <Link to={`/trip/${id}`} className="relative h-64 overflow-hidden block">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-lg border border-white/20">
          <span className="text-primary-600 font-extrabold text-lg">${price}</span>
          <span className="text-slate-400 text-xs font-semibold ml-1">/pp</span>
        </div>
        <div className="absolute bottom-4 left-4 flex space-x-2">
            <span className="bg-slate-900/40 backdrop-blur-md px-3 py-1.5 rounded-xl text-white text-xs font-medium border border-white/20">
               {duration}
            </span>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-2">
           {[...Array(5)].map((_, i) => (
             <Star key={i} className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
           ))}
           <span className="text-xs text-slate-400 font-medium ml-1">4.9 (2k+ reviews)</span>
        </div>
        
        <Link to={`/trip/${id}`} className="hover:text-primary-600 transition-colors">
          <h3 className="text-xl font-bold text-slate-800 mb-2 leading-tight h-[2.5rem] line-clamp-2">
            {name}
          </h3>
        </Link>
        
        <div className="flex items-center text-slate-400 text-sm mb-6 flex-grow">
          <MapPin className="w-4 h-4 mr-1.5 text-slate-300 shrink-0" />
          <span className="truncate">{destination}</span>
        </div>
        
        <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
           <Link to={`/trip/${id}`} className="flex items-center text-primary-600 font-bold group/btn">
              <span>View Details</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover/btn:translate-x-1" />
           </Link>
           <Link to={`/booking/${id}`} className="bg-primary-50 text-primary-600 px-5 py-2.5 rounded-2xl font-bold text-sm hover:bg-primary-600 hover:text-white transition-all active:scale-95">
              Book Now
           </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default TripCard;
