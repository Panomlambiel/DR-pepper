import { motion } from 'motion/react';
import { PRODUCTS } from '@/src/constants';
import ProductCard from '@/src/components/ProductCard';
import Hero from '@/src/components/Hero';
import Newsletter from '@/src/components/Newsletter';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import FlavorQuiz from '@/src/components/FlavorQuiz';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      {/* 23 Flavors Section */}
      <section className="py-24 px-6 bg-black/20">
[... (rest of the file)]
      </section>

      <FlavorQuiz />

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase italic leading-none">
                The <span className="text-drpepper-red">Magic</span> of <br />
                23 Flavors.
              </h2>
              <p className="text-lg text-drpepper-cream/70 mb-12 leading-relaxed">
                Since 1885, the exact blend of Dr Pepper has been a closely guarded secret. It's not a cola, it's not a root beer—it's a unique category of its own.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-drpepper-red/20 flex items-center justify-center text-drpepper-red shrink-0">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 uppercase tracking-wider">Bold Energy</h4>
                    <p className="text-xs text-drpepper-cream/50">A unique kick that wakes up your taste buds.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-drpepper-gold/20 flex items-center justify-center text-drpepper-gold shrink-0">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 uppercase tracking-wider">Authentic</h4>
                    <p className="text-xs text-drpepper-cream/50">The original recipe, unchanged for over a century.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 relative">
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-3xl overflow-hidden glass-morphism p-8 flex flex-col justify-end"
                >
                  <Sparkles className="text-drpepper-gold mb-4" size={32} />
                  <h3 className="text-2xl font-black uppercase italic">Mysterious</h3>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-[3/4] rounded-3xl overflow-hidden relative"
                >
                  <img src="https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=600" alt="Soda" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              </div>
              <div className="space-y-4 pt-12">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-[3/4] rounded-3xl overflow-hidden relative"
                >
                  <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600" alt="Glass" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square rounded-3xl overflow-hidden bg-drpepper-red p-8 flex flex-col justify-end"
                >
                  <h3 className="text-2xl font-black uppercase italic text-white">Iconic</h3>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-4 block">
                The Collection
              </span>
              <h2 className="text-5xl md:text-6xl font-black uppercase italic">
                Pick Your <span className="text-drpepper-red">Flavor</span>
              </h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-2 font-bold uppercase tracking-widest text-sm hover:text-drpepper-gold transition-colors">
              View All Products
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Fans */}
      <section className="py-24 px-6 bg-black/40 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-4">
            The <span className="text-drpepper-red">Peppers</span> Speak
          </h2>
          <p className="text-drpepper-cream/50 uppercase tracking-widest text-xs font-bold">Real fans, real bold</p>
        </div>

        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="inline-block glass-morphism p-8 rounded-[2rem] min-w-[350px]">
              <div className="flex items-center gap-4 mb-6">
                <img src={`https://i.pravatar.cc/150?u=fan${i}`} alt="Fan" className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                <div className="text-left">
                  <p className="font-bold text-sm">@pepper_fan_{i}</p>
                  <p className="text-[10px] text-drpepper-gold uppercase tracking-widest">Verified Pepper</p>
                </div>
              </div>
              <p className="text-drpepper-cream/80 italic text-sm text-left leading-relaxed">
                "Nothing beats that first sip of a cold Dr Pepper. It's the only drink that actually has a personality. 23 flavors of pure magic!"
              </p>
            </div>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
