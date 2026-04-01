import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-drpepper-red/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-drpepper-gold/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-6"
          >
            Est. 1885 • Waco, Texas
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] uppercase italic">
            There's <span className="text-drpepper-red">Nothing</span> Like a <br />
            <span className="text-gradient">Pepper.</span>
          </h1>
          <p className="text-lg md:text-xl text-drpepper-cream/80 mb-10 max-w-lg leading-relaxed">
            Experience the bold, mysterious blend of 23 flavors that has defied description for over a century. Are you a Pepper?
          </p>

          <div className="flex flex-wrap gap-6">
            <Link
              to="/shop"
              className="bg-drpepper-red hover:bg-drpepper-red/80 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 transition-all transform hover:scale-105 shadow-2xl shadow-drpepper-red/20"
            >
              SHOP NOW
              <ArrowRight size={20} />
            </Link>
            <button className="flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all">
                <Play size={20} fill="currentColor" />
              </div>
              <span className="font-bold tracking-widest text-sm uppercase">Watch Story</span>
            </button>
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-drpepper-burgundy overflow-hidden bg-white/10">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-bold">Join 10M+ Peppers</p>
              <p className="text-xs text-drpepper-cream/50 uppercase tracking-widest">Across the globe</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative z-10 w-full max-w-md mx-auto">
             <img
              src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1000"
              alt="Dr Pepper Can"
              className="w-full drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Badges */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 right-0 glass-morphism p-4 rounded-2xl z-20"
          >
            <p className="text-[10px] font-black text-drpepper-gold uppercase tracking-widest mb-1">Authentic</p>
            <p className="text-sm font-bold">23 FLAVORS</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute bottom-20 -left-10 glass-morphism p-4 rounded-2xl z-20"
          >
            <p className="text-[10px] font-black text-drpepper-red uppercase tracking-widest mb-1">Trending</p>
            <p className="text-sm font-bold">ZERO SUGAR</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
