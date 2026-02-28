import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, Share2, MapPin, Calendar, Heart, ArrowRight, CheckCircle, Smartphone, Printer } from 'lucide-react';
import { motion } from 'framer-motion';

const Ticket = () => {
  const [booking, setBooking] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem('currentBooking');
    if (data) {
      setBooking(JSON.parse(data));
    } else {
      navigate('/trips');
    }
  }, [navigate]);

  if (!booking) return null;

  return (
    <div className="pt-32 pb-48 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-xl shadow-green-50">
                <CheckCircle size={32} />
             </div>
             <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Booking Confirmed!</h1>
             <p className="text-slate-500 font-medium text-lg">Your digital ticket is ready. We've also sent a copy to your email.</p>
          </div>

          {/* Ticket UI */}
          <div className="relative group perspective-1000">
             <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 flex flex-col md:flex-row relative">
                {/* Left Section (Image & Basic Info) */}
                <div className="w-full md:w-1/3 relative bg-slate-900 overflow-hidden">
                   <img src={booking.tripImage} alt={booking.tripName} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent p-10 flex flex-col justify-end">
                      <h4 className="text-white text-sm font-bold uppercase tracking-[0.2em] mb-3 opacity-70">Destination</h4>
                      <h2 className="text-3xl font-black text-white leading-tight">{booking.tripName}</h2>
                      <div className="flex items-center text-primary-400 mt-4 font-bold text-xs uppercase tracking-widest">
                         <MapPin size={14} className="mr-2" /> {booking.tripDestination}
                      </div>
                   </div>
                </div>

                {/* Vertical Divider (Dotted line with punches) */}
                <div className="hidden md:flex flex-col items-center justify-between py-10 relative px-2 bg-white">
                   <div className="w-6 h-6 bg-slate-50 rounded-full -mt-14 shadow-inner" />
                   <div className="h-full border-l-2 border-dashed border-slate-100 mx-auto" />
                   <div className="w-6 h-6 bg-slate-50 rounded-full -mb-14 shadow-inner" />
                </div>

                {/* Right Section (Details) */}
                <div className="flex-grow p-10 md:p-14 relative overflow-hidden flex flex-col justify-center">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/20 translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-50" />
                   
                   <div className="grid grid-cols-2 gap-y-12 gap-x-8 mb-16">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Passenger Name</p>
                        <p className="text-lg font-black text-slate-900 tracking-tight">{booking.name}</p>
                      </div>
                      <div className="space-y-1 text-right md:text-left">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Booking ID</p>
                        <p className="text-lg font-black text-primary-600 tracking-tighter">#{booking.bookingId}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Contact Number</p>
                        <p className="text-lg font-black text-slate-900 tracking-tight">{booking.phone}</p>
                      </div>
                      <div className="space-y-1 text-right md:text-left">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Group Size</p>
                        <p className="text-lg font-black text-slate-900 tracking-tight leading-none">
                           {booking.persons} {booking.persons > 1 ? 'Persons' : 'Person'}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Total Amount</p>
                        <p className="text-lg font-black text-slate-900 tracking-tight leading-none">${booking.totalPrice}</p>
                      </div>
                      <div className="space-y-1 text-right md:text-left">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Issue Date</p>
                        <p className="text-lg font-black text-slate-900 tracking-tight leading-none">{booking.bookingDate}</p>
                      </div>
                   </div>

                   <div className="flex items-center justify-between pt-10 border-t border-slate-50">
                      <div className="flex flex-col space-y-1">
                         <div className="text-[10px] font-black uppercase text-slate-300 tracking-[0.3em]">VoyageLux</div>
                         <div className="w-32 h-6 bg-slate-900 rounded-[4px] relative overflow-hidden">
                            <div className="absolute inset-0 flex space-x-1 p-0.5">
                               {[...Array(20)].map((_, i) => (
                                 <div key={i} style={{ width: Math.random() * 8 + 1 + 'px' }} className="h-full bg-white opacity-90" />
                               ))}
                            </div>
                         </div>
                      </div>
                      <div className="flex space-x-3">
                         <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-all shadow-sm">
                            <Smartphone size={20} />
                         </div>
                         <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-all shadow-sm">
                            <Printer size={20} />
                         </div>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Ticket shadow accent */}
             <div className="absolute -bottom-10 left-10 right-10 h-20 bg-primary-600/5 blur-[60px] -z-10 rounded-[4rem]" />
          </div>

          {/* Action Buttons */}
          <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="w-full md:w-auto bg-primary-600 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center hover:bg-primary-700 transition-all shadow-xl hover:shadow-primary-300">
               <Download className="mr-3" size={20} /> Download Ticket
            </button>
            <Link to="/" className="w-full md:w-auto bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold border border-slate-200 flex items-center justify-center hover:border-primary-400 hover:text-primary-600 transition-all shadow-sm">
               Back to Home <ArrowRight className="ml-3" size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Ticket;
