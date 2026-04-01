import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Navigation, Phone, Clock } from 'lucide-react';

export default function FindStore() {
  const [zip, setZip] = useState('');
  
  const stores = [
    { name: 'Waco Refreshment Hub', address: '123 Pepper Way, Waco, TX', distance: '0.8 miles', phone: '(254) 555-0123', hours: '8:00 AM - 10:00 PM' },
    { name: 'Dallas Bold Drinks', address: '456 Flavor St, Dallas, TX', distance: '2.4 miles', phone: '(214) 555-0456', hours: 'Open 24/7' },
    { name: 'Austin Unique Soda', address: '789 Heritage Blvd, Austin, TX', distance: '5.1 miles', phone: '(512) 555-0789', hours: '9:00 AM - 11:00 PM' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Near You
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black uppercase italic mb-8"
          >
            Find a <span className="text-drpepper-red">Pepper.</span>
          </motion.h1>
          
          <div className="max-w-xl mx-auto relative">
            <input
              type="text"
              placeholder="ENTER ZIP CODE OR CITY"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-sm font-bold focus:outline-none focus:border-drpepper-gold transition-colors placeholder:text-white/20"
            />
            <button className="absolute right-3 top-3 bottom-3 bg-drpepper-red hover:bg-drpepper-red/80 text-white px-6 rounded-xl font-black flex items-center gap-2 transition-all">
              <Search size={18} />
              SEARCH
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            {stores.map((store, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-morphism p-8 rounded-[2rem] border-white/5 hover:border-drpepper-gold/30 transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold uppercase italic group-hover:text-drpepper-gold transition-colors">{store.name}</h3>
                  <span className="text-[10px] font-black text-drpepper-gold uppercase tracking-widest">{store.distance}</span>
                </div>
                <div className="space-y-3 text-xs text-drpepper-cream/50 font-medium">
                  <p className="flex items-center gap-2"><MapPin size={14} className="text-drpepper-red" /> {store.address}</p>
                  <p className="flex items-center gap-2"><Phone size={14} className="text-drpepper-red" /> {store.phone}</p>
                  <p className="flex items-center gap-2"><Clock size={14} className="text-drpepper-red" /> {store.hours}</p>
                </div>
                <button className="w-full mt-6 bg-white/5 hover:bg-drpepper-red text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                  <Navigation size={14} /> GET DIRECTIONS
                </button>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-2 relative min-h-[500px] rounded-[3rem] overflow-hidden glass-morphism border-white/5">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-[#1a1a1a]">
               <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
               {/* Simulated Map Markers */}
               <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/4 left-1/3 w-8 h-8 rounded-full bg-drpepper-red/40 flex items-center justify-center"
               >
                 <div className="w-3 h-3 rounded-full bg-drpepper-red shadow-[0_0_15px_rgba(227,24,55,1)]" />
               </motion.div>
               <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-drpepper-gold shadow-[0_0_15px_rgba(212,175,55,1)]" />
               <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-drpepper-red shadow-[0_0_15px_rgba(227,24,55,1)]" />
            </div>
            
            <div className="absolute bottom-8 left-8 right-8 glass-morphism p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-drpepper-red flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold">Allow Location Access</p>
                  <p className="text-xs text-drpepper-cream/40 uppercase tracking-widest">To find stores automatically</p>
                </div>
              </div>
              <button className="bg-drpepper-gold text-black px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                ENABLE GPS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
