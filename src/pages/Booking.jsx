import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc, collection, addDoc } from 'firebase/firestore';
import { User, Phone, Users, CreditCard, ChevronLeft, ShieldCheck, Zap, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    persons: 1,
  });

  const [totalPrice, setTotalPrice] = useState(0);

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

  useEffect(() => {
    if (trip) {
      setTotalPrice(trip.price * formData.persons);
    }
  }, [formData.persons, trip]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in all details');
      return;
    }

    setIsSubmitting(true);
    try {
      const bookingData = {
        tripId: trip.id,
        tripName: trip.name,
        tripDestination: trip.destination,
        tripImage: trip.image,
        ...formData,
        totalPrice,
        bookingDate: new Date().toLocaleDateString(),
        bookingId: 'VL-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        createdAt: new Date().toISOString()
      };

      // 1. Save to Firestore
      const docRef = await addDoc(collection(db, 'bookings'), bookingData);
      console.log('Booking saved to Firebase with ID:', docRef.id);

      // 2. Also save to localStorage for the next screens (Payment/Ticket)
      localStorage.setItem('currentBooking', JSON.stringify({
        ...bookingData,
        firebaseId: docRef.id
      }));

      navigate('/payment');
    } catch (error) {
      console.error('Error saving booking:', error);
      alert('Failed to process booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="pt-32 min-h-screen flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
        <p className="text-slate-500 font-medium tracking-wide">Securing connection...</p>
    </div>
  );

  if (!trip) return <div className="pt-32 text-center h-screen">Trip not found</div>;

  return (
    <div className="pt-32 pb-32 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-12 lg:px-24">
        <Link to={`/trip/${id}`} className="flex items-center text-slate-400 font-bold mb-10 hover:text-primary-600 transition-colors group">
           <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Trip Details
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Trip Summary (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/3 w-full space-y-8"
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
               <img src={trip.image} alt={trip.name} className="w-full h-56 object-cover" />
               <div className="p-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-2 leading-tight">{trip.name}</h2>
                  <p className="text-slate-400 font-semibold mb-6 flex items-center text-sm uppercase tracking-widest">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-2" /> {trip.destination}
                  </p>
                  
                  <div className="space-y-4 pt-6 border-t border-slate-100">
                     <div className="flex justify-between items-center text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <span>Price per person</span>
                        <span className="text-slate-900">${trip.price}</span>
                     </div>
                     <div className="flex justify-between items-center text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <span>Number of travelers</span>
                        <span className="text-primary-600">x {formData.persons}</span>
                     </div>
                     <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-4">
                        <span className="text-lg font-bold text-slate-800">Total Price</span>
                        <span className="text-3xl font-extrabold text-primary-600">${totalPrice}</span>
                     </div>
                  </div>
               </div>
               
               <div className="bg-primary-50 p-6 flex items-center space-x-3 text-primary-600 text-xs font-bold uppercase tracking-widest leading-relaxed">
                  <Zap size={20} className="shrink-0" />
                  <span>Book now and earn 4,500 VoyageLux Reward Points for your next trip!</span>
               </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
               <h4 className="font-bold text-slate-800 mb-6 flex items-center space-x-2">
                 <ShieldCheck className="text-green-500" size={20} />
                 <span>Voyage Guarantee</span>
               </h4>
               <ul className="space-y-4 text-sm text-slate-500 font-medium">
                 <li className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 shrink-0" /> Free cancellation up to 48 hours</li>
                 <li className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 shrink-0" /> No hidden service fees</li>
                 <li className="flex items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 shrink-0" /> 24/7 on-trip assistance</li>
               </ul>
            </div>
          </motion.div>

          {/* Booking Form (Right) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-grow w-full bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             
             <div className="mb-12">
               <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Traveler Details</h2>
               <p className="text-slate-400 font-medium">Please enter your information to secure your booking.</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Full Name</label>
                    <div className="relative group">
                       <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                       <input 
                         type="text" 
                         required
                         placeholder="John Doe" 
                         className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all font-medium text-slate-800"
                         value={formData.name}
                         onChange={(e) => setFormData({...formData, name: e.target.value})}
                       />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Phone Number</label>
                    <div className="relative group">
                       <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                       <input 
                         type="tel" 
                         required
                         placeholder="+1 (234) 567 890" 
                         className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all font-medium text-slate-800"
                         value={formData.phone}
                         onChange={(e) => setFormData({...formData, phone: e.target.value})}
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Number of Persons</label>
                  <div className="flex items-center space-x-6 p-6 bg-slate-50 rounded-3xl w-fit border border-slate-100">
                     <button 
                       type="button"
                       onClick={() => setFormData({...formData, persons: Math.max(1, formData.persons - 1)})}
                       className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center font-bold text-2xl text-slate-600 hover:text-primary-600 hover:border-primary-400 transition-all shadow-sm active:scale-90"
                     >
                       -
                     </button>
                     <div className="flex flex-col items-center min-w-[60px]">
                        <span className="text-2xl font-black text-slate-900 leading-none">{formData.persons}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">Travelers</span>
                     </div>
                     <button 
                       type="button"
                       onClick={() => setFormData({...formData, persons: Math.min(10, formData.persons + 1)})}
                       className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center font-bold text-2xl text-slate-600 hover:text-primary-600 hover:border-primary-400 transition-all shadow-sm active:scale-90"
                     >
                       +
                     </button>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase px-1">Maximum 10 travelers per booking online. For larger groups, please contact us.</p>
                </div>

                <div className="pt-8 border-t border-slate-100 mt-12">
                   <button 
                     type="submit"
                     disabled={isSubmitting}
                     className={`w-full bg-primary-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-primary-700 transition-all shadow-[0_20px_40px_-10px_rgba(14,165,233,0.3)] flex items-center justify-center group overflow-hidden relative ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                   >
                     {isSubmitting ? (
                        <Loader2 className="animate-spin mr-3" size={24} />
                     ) : (
                        <CreditCard className="mr-3 relative z-10 group-hover:rotate-12 transition-transform" size={24} />
                     )}
                     <span className="relative z-10">{isSubmitting ? 'Processing...' : 'Proceed to Payment'}</span>
                     {!isSubmitting && <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />}
                   </button>
                   <p className="text-center text-slate-400 text-xs mt-6">By clicking proceed, you agree to our booking policy and terms of service.</p>
                </div>
             </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
