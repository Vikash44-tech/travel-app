import React from 'react';
import { MapPin, Instagram, Facebook, Twitter, Mail, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-900">
                <MapPin className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Voyage<span className="text-primary-500">Lux</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Handpicking the world's most exquisite travel experiences since 2010. Your journey, our expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all shadow-md">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all shadow-md">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all shadow-md">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <h4 className="text-white font-bold text-lg">Quick Links</h4>
            <div className="flex flex-col space-y-4">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Trending Trips', path: '/trips' },
                { name: 'Contact Info', path: '/contact' },
                { name: 'Member Login', path: '/login' },
              ].map((link) => (
                <Link key={link.name} to={link.path} className="text-slate-400 hover:text-primary-400 text-sm transition-colors flex items-center group">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-6">
            <h4 className="text-white font-bold text-lg">Destinations</h4>
            <div className="flex flex-col space-y-4">
              {['Maldives Luxury', 'Swiss Adventure', 'Kyoto Cultural', 'Parisian Nights'].map((link) => (
                <Link key={link} to="/trips" className="text-slate-400 hover:text-primary-400 text-sm transition-colors flex items-center group">
                   <ArrowRight className="w-3.5 h-3.5 mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-6 relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-600/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
            <h4 className="text-white font-bold text-lg">Contact Us</h4>
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 text-slate-400 text-sm">
                 <Mail className="w-5 h-5 text-primary-500" />
                 <span>hello@voyagelux.travel</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-400 text-sm">
                 <Phone className="w-5 h-5 text-primary-500" />
                 <span>+1 (234) 567-890</span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 font-medium mb-4">SUBSCRIBE TO NEWSLETTER</p>
                <div className="flex relative">
                   <input type="email" placeholder="Email Address" className="bg-slate-800 border-none px-4 py-3 rounded-xl text-sm text-white w-full pr-12 focus:ring-2 ring-primary-500 outline-none" />
                   <button className="absolute right-1 top-1 w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white hover:bg-primary-700 transition-colors">
                     <ArrowRight size={18} />
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4">
           <p>© 2026 VoyageLux Unlimited. All rights reserved.</p>
           <div className="flex space-x-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
