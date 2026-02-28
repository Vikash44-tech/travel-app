import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, ShieldCheck, CheckCircle2, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Payment = () => {
  const [booking, setBooking] = useState(null);
  const [enteredAmount, setEnteredAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem('currentBooking');
    if (data) {
      setBooking(JSON.parse(data));
    } else {
      navigate('/trips');
    }
  }, [navigate]);

  const handlePayment = (e) => {
    e.preventDefault();
    if (parseFloat(enteredAmount) === booking.totalPrice) {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        setIsSuccess(true);
        setTimeout(() => {
          navigate('/ticket');
        }, 2000);
      }, 2000);
    } else {
      alert(`Please enter the exact total amount: $${booking?.totalPrice}`);
    }
  };

  if (!booking) return null;

  return (
    <div className="pt-32 pb-32 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-lg">
        <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 font-bold mb-10 hover:text-primary-600 transition-colors group">
           <ChevronLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Booking
        </button>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-100 overflow-hidden relative"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400" />
          
          <AnimatePresence mode='wait'>
            {isSuccess ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 shadow-xl shadow-green-100">
                   <CheckCircle2 size={48} />
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Payment Success!</h2>
                <p className="text-slate-500 font-medium">Your tickets are being generated. One moment please...</p>
              </motion.div>
            ) : isProcessing ? (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin mx-auto mb-8 shadow-inner" />
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Verifying Payment</h2>
                <p className="text-slate-500 font-medium">Please do not refresh the page...</p>
              </motion.div>
            ) : (
              <motion.div key="form">
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-extrabold text-slate-900 mb-4 flex items-center justify-center">
                     <Lock className="mr-3 text-slate-300" size={28} /> Secure Checkout
                   </h2>
                   <p className="text-slate-400 font-medium">Total Amount to Pay</p>
                   <div className="text-5xl font-black text-primary-600 mt-2">${booking.totalPrice}</div>
                </div>

                <div className="bg-slate-50 rounded-3xl p-6 mb-10 border border-slate-100 italic text-slate-500 text-sm text-center font-medium">
                  This is a mockup payment page. To proceed, please enter the exact total amount in the field below.
                </div>

                <form onSubmit={handlePayment} className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block ml-1">Mock Credit Card Simulation</label>
                    <div className="relative group">
                       <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                       <input 
                         type="number" 
                         required
                         placeholder={`Enter: ${booking.totalPrice}`} 
                         className="w-full bg-slate-50 border border-slate-100 py-6 pl-14 pr-6 rounded-2xl outline-none focus:bg-white focus:border-primary-500 focus:ring-4 ring-primary-500/5 transition-all text-xl font-bold tracking-widest text-slate-800 placeholder:text-slate-300 placeholder:tracking-normal"
                         value={enteredAmount}
                         onChange={(e) => setEnteredAmount(e.target.value)}
                       />
                       <div className="absolute right-5 top-1/2 -translate-y-1/2 flex space-x-2 grayscale opacity-30 select-none">
                          <div className="w-10 h-6 bg-slate-200 rounded-md" />
                          <div className="w-10 h-6 bg-slate-200 rounded-md" />
                       </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white py-6 rounded-2xl font-bold text-xl hover:bg-black transition-all shadow-2xl flex items-center justify-center group overflow-hidden active:scale-95"
                  >
                     Confirm & Pay Now
                  </button>
                  
                  <div className="flex items-center justify-center space-x-6 pt-4 grayscale opacity-40 select-none">
                     <ShieldCheck size={24} />
                     <span className="text-[10px] font-bold uppercase tracking-widest">PCI-DSS Compliant</span>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
