import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { LogIn, UserPlus, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: ''
  });

  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Log In
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      } else {
        // Sign Up
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const user = userCredential.user;
        
        // Update profile with full name
        await updateProfile(user, { displayName: formData.fullName });
        
        // Store user details in Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          fullName: formData.fullName,
          email: formData.email,
          createdAt: new Date().toISOString()
        });
      }
      navigate('/');
    } catch (err) {
      console.error('Auth Error:', err);
      setError(err.message.replace('Firebase:', '').trim());
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-100 relative overflow-hidden">
      {/* Decorative background Elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-primary-950 hidden lg:block rounded-l-[10rem] overflow-hidden">
        <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" 
            className="w-full h-full object-cover opacity-60"
            alt="Travel background"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-primary-950/80 to-primary-950 p-24 flex flex-col justify-center text-white">
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
            >
                <div className="w-16 h-1 bg-primary-400 mb-8" />
                <h2 className="text-5xl font-black mb-6 leading-tight">Your Next Adventure <br />Starts <span className="text-primary-400">Here.</span></h2>
                <p className="text-slate-300 text-lg max-w-md font-medium leading-relaxed">
                    Join over 50,000 global travelers who trust VoyageLux for their most precious memories. Get personalized deals and 24/7 support.
                </p>
                
                <div className="mt-12 flex space-x-12">
                   <div>
                       <p className="text-3xl font-black text-white">150+</p>
                       <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Destinations</p>
                   </div>
                   <div>
                       <p className="text-3xl font-black text-white">24/7</p>
                       <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Expert Support</p>
                   </div>
                </div>
            </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 flex items-center justify-center lg:justify-start lg:pl-24 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl w-full max-w-xl border border-slate-100"
        >
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-3">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-400 font-medium">
              {isLogin ? 'Please log in to your VoyageLux account.' : 'Join the world\'s most exclusive travel club.'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Full Name</label>
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                        <input 
                          required 
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-primary-500 transition-all font-medium"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                    </div>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Email Address</label>
                <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                    <input 
                      required 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-primary-500 transition-all font-medium"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block ml-1">Password</label>
                <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                    <input 
                      required 
                      type="password" 
                      placeholder="••••••••" 
                      className="w-full bg-slate-50 border border-slate-100 py-4 pl-12 pr-4 rounded-2xl outline-none focus:bg-white focus:border-primary-500 transition-all font-medium"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                </div>
                {isLogin && (
                    <button type="button" className="text-xs text-primary-600 font-bold hover:underline float-right mt-1">Forgot Password?</button>
                )}
              </div>
            </div>

            <div className="pt-4">
               <button 
                 type="submit" 
                 disabled={isLoading}
                 className="w-full bg-primary-950 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center space-x-3 group disabled:opacity-70 active:scale-95"
               >
                 {isLoading ? (
                    <Loader2 size={24} className="animate-spin" />
                 ) : (
                    <>
                        {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
                        <span>{isLogin ? 'Log In' : 'Sign Up'}</span>
                    </>
                 )}
               </button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-100 text-center">
            <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-slate-500 font-bold group"
            >
                {isLogin ? "Don't have an account?" : "Already have an account?"} 
                <span className="text-primary-600 ml-2 group-hover:underline underline-offset-4">
                    {isLogin ? 'Create one now' : 'Log in here'}
                    <ArrowRight className="inline-block ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
