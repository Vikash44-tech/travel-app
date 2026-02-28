import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import TripCard from '../components/TripCard';
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';

const Trips = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('location') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'trips'));
        const tripsData = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        }));
        setTrips(tripsData);
      } catch (error) {
        console.error('Error fetching trips:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  const filteredTrips = trips.filter(trip => 
    trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Header Section */}
      <section className="bg-primary-950 py-20 px-4 mb-16 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl z-0 translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Explore the <span className="text-primary-400">Globe</span></h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg mb-10">From mountain retreats to coastal escapes, find your next unforgettable journey here.</p>
            
            <div className="max-w-2xl mx-auto flex items-center bg-white rounded-2xl p-1.5 shadow-2xl border border-white/20">
              <div className="grow flex items-center px-4">
                 <Search className="text-slate-400 w-5 h-5 mr-3" />
                 <input 
                   type="text" 
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   placeholder="Search destinations, trips, keywords..." 
                   className="w-full bg-transparent border-none outline-none text-slate-900 py-3.5 font-medium placeholder:text-slate-400"
                 />
              </div>
              <button className="bg-primary-600 hover:bg-primary-700 text-white p-3.5 rounded-xl font-bold transition-all px-8 md:flex items-center hidden">
                 Find Trips
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Content */}
      <div className="container mx-auto px-4 md:px-8 pb-32">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
           <div>
             <h2 className="text-2xl font-bold text-slate-800">Available Journeys</h2>
             <p className="text-slate-500 text-sm mt-1">Showing {filteredTrips.length} amazing destinations</p>
           </div>
           
           <div className="flex items-center space-x-3">
             <button className="flex items-center space-x-2 bg-white px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:border-primary-400 transition-colors">
               <SlidersHorizontal size={18} />
               <span>Filters</span>
             </button>
             <select className="bg-white px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:border-primary-400 transition-colors focus:outline-none ring-0">
                <option>Sort By: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating: Highest</option>
             </select>
           </div>
        </div>

        {loading ? (
             <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
                <p className="text-slate-500 font-medium">Fetching curated adventures...</p>
             </div>
        ) : filteredTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} {...trip} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white rounded-3xl border-2 border-dashed border-slate-100 max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
               <Search size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No trips found</h3>
            <p className="text-slate-500 mb-8">Try adjusting your search terms or filters.</p>
            <button 
              onClick={() => setSearchTerm('')} 
              className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trips;
