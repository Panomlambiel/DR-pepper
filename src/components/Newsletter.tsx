import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-drpepper-red/5" />
      
      <div className="max-w-4xl mx-auto relative z-10 glass-morphism p-12 md:p-20 rounded-[3rem] text-center border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-6 block">
            The Pepper Club
          </span>
          <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase italic">
            Get the <span className="text-drpepper-red">Inside</span> Scoop
          </h2>
          <p className="text-drpepper-cream/70 mb-10 max-w-lg mx-auto">
            Join our inner circle for exclusive drops, secret flavor reveals, and 15% off your first order.
          </p>

          <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:border-drpepper-gold transition-colors placeholder:text-white/20"
            />
            <button className="bg-drpepper-red hover:bg-drpepper-red/80 text-white px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all transform hover:scale-105">
              JOIN NOW
              <Send size={18} />
            </button>
          </form>
          
          <p className="mt-6 text-[10px] text-drpepper-cream/30 uppercase tracking-widest">
            By signing up, you agree to our Terms & Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
