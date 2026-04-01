import { motion } from 'motion/react';
import { History, Target, Users, Award } from 'lucide-react';

export default function BrandStory() {
  const milestones = [
    { year: '1885', title: 'The Birth', desc: 'Pharmacist Charles Alderton creates the unique formula in Waco, Texas.' },
    { year: '1904', title: 'World Stage', desc: 'Dr Pepper is introduced to millions at the St. Louis World\'s Fair.' },
    { year: '1963', title: 'Diet Dr Pepper', desc: 'The first major expansion of the brand, bringing bold flavor to the health-conscious.' },
    { year: '2020', title: 'Zero Sugar', desc: 'A new era of bold, zero-sugar refreshment begins.' },
  ];

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-3xl mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Our Heritage
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black uppercase italic mb-8 leading-none"
          >
            The <span className="text-drpepper-red">Legend</span> of 23.
          </motion.h1>
          <p className="text-xl text-drpepper-cream/70 leading-relaxed">
            It's not just a drink. It's a 135-year legacy of being different. While others followed the crowd, we stayed true to our unique blend of 23 flavors.
          </p>
        </header>

        {/* Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { icon: History, title: 'Heritage', desc: 'The oldest major soft drink in America.' },
            { icon: Target, title: 'Unique', desc: 'A flavor profile that defies categorization.' },
            { icon: Users, title: 'Community', desc: 'A global family of millions of Peppers.' },
            { icon: Award, title: 'Quality', desc: 'Premium ingredients, uncompromising taste.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-morphism p-8 rounded-[2rem] border-white/5"
            >
              <item.icon className="text-drpepper-red mb-6" size={32} />
              <h3 className="text-xl font-bold uppercase italic mb-4">{item.title}</h3>
              <p className="text-sm text-drpepper-cream/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <section className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden lg:block" />
          <div className="space-y-24">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
              >
                <div className="flex-1 text-center lg:text-left">
                  <span className="text-4xl font-black text-drpepper-gold mb-4 block">{m.year}</span>
                  <h3 className="text-3xl font-black uppercase italic mb-4">{m.title}</h3>
                  <p className="text-drpepper-cream/60 max-w-md mx-auto lg:mx-0">{m.desc}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-drpepper-red border-4 border-drpepper-burgundy relative z-10 hidden lg:block" />
                <div className="flex-1">
                  <div className="aspect-video rounded-[2rem] overflow-hidden glass-morphism">
                    <img
                      src={`https://picsum.photos/seed/dp${i}/800/450`}
                      alt={m.title}
                      className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
