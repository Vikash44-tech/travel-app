import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import TripCard from './TripCard';
import { Link } from 'react-router-dom';
import { ChevronRight, Loader2 } from 'lucide-react';

const FeaturedTrips = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, 'trips'), limit(3));
        const querySnapshot = await getDocs(q);
        const tripsData = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id
        }));
        setFeatured(tripsData);
      } catch (error) {
        console.error('Error fetching featured trips:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="max-w-xl">
            <span className="text-primary-600 font-bold uppercase tracking-widest text-xs mb-3 block">Curated Experiences</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Featured Destinations <span className="text-primary-500">Tailored</span> For You
            </h2>
          </div>
          <Link 
            to="/trips" 
            className="flex items-center text-primary-600 font-bold group hover:underline underline-offset-8 transition-all"
          >
            <span>Explore all trips</span>
            <ChevronRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {loading ? (
             <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="w-10 h-10 text-primary-600 animate-spin" />
                <p className="text-slate-500 font-medium">Loading recommendations...</p>
             </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featured.map((trip) => (
              <TripCard key={trip.id} {...trip} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedTrips;
