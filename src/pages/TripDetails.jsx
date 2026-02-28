import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Clock, MapPin, CheckCircle, ArrowLeft, Star, Heart, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const docRef = doc(db, 'trips', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTrip({ ...docSnap.data(), id: docSnap.id });
        }
      } catch (error) {
        console.error('Error fetching trip:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  if (loading) {
    return (
        <div className="pt-32 min-h-screen flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
            <p className="text-slate-500 font-medium tracking-wide">Preparing your journey details...</p>
        </div>
    );
  }

  if (!trip) {
    return <div className="pt-32 min-h-screen text-center"><h1 className="text-4xl font-bold">Trip not found</h1><Link to="/trips" className="text-primary-600 font-bold hover:underline mt-4 inline-block">Back to Explore</Link></div>;
  }

  return (
    <div className="pt-24 pb-32 bg-slate-50 min-h-screen relative">
      {/* Banner */}
      <section className="relative h-screen max-h-[85vh] overflow-hidden rounded-b-[4rem] group">
        <img 
          src={trip.image} 
          alt={trip.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s] ease-out"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10 md:p-24">
          <div className="container mx-auto px-4">
             <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
             >
                <div className="flex items-center space-x-2 text-white/80 font-semibold mb-6 uppercase tracking-widest text-xs">
                  <span className="bg-primary-600 px-3 py-1 rounded-full text-white">Featured</span>
                  <span>{trip.destination}</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight max-w-4xl">{trip.name}</h1>
                <div className="flex flex-wrap items-center gap-8 text-white">
                  <div className="flex items-center space-x-2">
                    <Clock className="text-primary-400" />
                    <span className="font-semibold text-lg">{trip.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-lg">4.9 (2.4k reviews)</span>
                  </div>
                </div>
             </motion.div>
          </div>
        </div>
        
        {/* Floating actions */}
        <div className="absolute top-10 left-10 md:left-24 flex items-center space-x-4">
           <Link to="/trips" className="bg-white/20 backdrop-blur-md p-3.5 rounded-full text-white border border-white/20 hover:bg-white hover:text-primary-600 transition-all shadow-xl group">
             <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
           </Link>
        </div>
        <button className="absolute top-10 right-10 md:right-24 bg-white p-3.5 rounded-full text-rose-500 shadow-xl border border-white/20 transition-all hover:scale-110 active:scale-95">
           <Heart size={24} className="fill-rose-500" />
        </button>
      </section>

      {/* Content Grid */}
      <div className="container mx-auto px-4 md:px-24 mt-20">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="flex-grow max-w-4xl">
             <div className="mb-16">
               <h2 className="text-3xl font-extrabold text-slate-900 mb-6 flex items-center">
                 <span className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mr-4 text-primary-600"><CheckCircle size={22} /></span>
                 Trip Overview
               </h2>
               <p className="text-slate-600 text-lg leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-primary-600 first-letter:float-left first-letter:mr-3 first-letter:mt-1">{trip.description}</p>
             </div>

             <div className="mb-16">
               <h2 className="text-3xl font-extrabold text-slate-900 mb-8 border-b border-slate-200 pb-4">Highlights & Itinerary</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {trip.highlights.map((h, i) => (
                   <div key={i} className="flex items-start space-x-4 group p-4 rounded-2xl hover:bg-white transition-all hover:shadow-sm border border-transparent hover:border-slate-100">
                     <div className="w-12 h-12 bg-primary-50 flex items-center justify-center rounded-xl text-primary-600 shrink-0 font-bold group-hover:bg-primary-600 group-hover:text-white transition-all">0{i+1}</div>
                     <div>
                       <h4 className="font-bold text-slate-800 text-lg mb-1">{h}</h4>
                       <p className="text-slate-500 text-sm">Experience the true essence of {trip.destination} with our curated expert guides.</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             <div className="bg-slate-900 rounded-3xl p-12 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-primary-600/30 transition-all duration-1000" />
               <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                  <div className="max-w-md">
                     <h3 className="text-3xl font-bold mb-4">Ready for this adventure?</h3>
                     <p className="text-slate-400 text-lg">Book before March 15th to get an additional 15% discount on early bird reservations.</p>
                  </div>
                  <Link to={`/booking/${trip.id}`} className="bg-primary-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-xl hover:shadow-primary-600/30 whitespace-nowrap active:scale-95">
                     Claim Your Spot
                  </Link>
               </div>
             </div>
          </div>
          
          {/* Sticky Sidebar Info */}
          <aside className="lg:w-96 shrink-0 relative">
             <div className="lg:sticky lg:top-32 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl relative z-10 overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-primary-600" />
               <h4 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-6">Pricing Summary</h4>
               <div className="flex items-end justify-between mb-8">
                  <div>
                    <span className="text-5xl font-extrabold text-slate-900">${trip.price}</span>
                    <span className="text-slate-400 font-semibold ml-2 text-lg">/per person</span>
                  </div>
                  <div className="bg-green-50 text-green-600 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center shrink-0">
                    <Sparkles size={14} className="mr-1.5" /> Best Deal
                  </div>
               </div>
               
               <ul className="space-y-4 mb-2">
                 {[
                   {label: 'Group size', val: 'Max 12 persons'},
                   {label: 'Language', val: 'English, Local'},
                   {label: 'Cancellation', val: 'Free up to 48h'},
                   {label: 'Transfers', val: 'Included'}
                 ].map((item, i) => (
                   <li key={i} className="flex items-center justify-between text-sm py-3 border-b border-slate-50 last:border-0 group cursor-default">
                     <span className="text-slate-400 font-medium group-hover:text-slate-900 transition-colors uppercase tracking-widest text-[10px]">{item.label}</span>
                     <span className="text-slate-800 font-bold uppercase tracking-widest text-xs">{item.val}</span>
                   </li>
                 ))}
               </ul>
               
               <Link to={`/booking/${trip.id}`} className="w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-md mt-6 flex items-center justify-center group overflow-hidden relative">
                  <span className="relative z-10">Confirm Booking</span>
                  <div className="absolute inset-0 bg-primary-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
               </Link>
               
               <p className="text-center text-slate-400 text-[10px] mt-6 font-bold uppercase tracking-widest">Secured by SSL Encryption</p>
             </div>
          </aside>
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-[60] group">
         <Link to={`/booking/${trip.id}`} className="bg-primary-600 text-white px-10 py-5 rounded-full font-bold shadow-2xl flex items-center space-x-3 hover:bg-primary-700 active:scale-95 transition-all">
            <span>Book Tickets</span>
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><CheckCircle size={18} /></div>
         </Link>
      </div>
    </div>
  );
};

// Simple component for best deal badge
const Sparkles = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" /><path d="M3 5h4" /><path d="M21 17v4" /><path d="M19 19h4" />
  </svg>
);

export default TripDetails;
