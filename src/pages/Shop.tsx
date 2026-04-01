import { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '@/src/constants';
import ProductCard from '@/src/components/ProductCard';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';

export default function Shop() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesFilter = filter === 'all' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = [
    { id: 'all', name: 'All Flavors' },
    { id: 'original', name: 'Original' },
    { id: 'zero', name: 'Zero Sugar' },
    { id: 'cherry', name: 'Cherry' },
    { id: 'cream-soda', name: 'Cream Soda' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-drpepper-gold font-black tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            The Full Lineup
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black uppercase italic mb-8"
          >
            Shop <span className="text-drpepper-red">Bold.</span>
          </motion.h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-32 space-y-10">
              <div>
                <h4 className="font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                  <Search size={14} /> Search
                </h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Find your flavor..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-drpepper-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <h4 className="font-bold uppercase tracking-widest text-xs mb-6 flex items-center gap-2">
                  <Filter size={14} /> Categories
                </h4>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setFilter(cat.id)}
                      className={`text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                        filter === cat.id
                          ? 'bg-drpepper-red text-white'
                          : 'hover:bg-white/5 text-drpepper-cream/60'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-morphism p-6 rounded-2xl border-drpepper-gold/20">
                <p className="text-[10px] font-black text-drpepper-gold uppercase tracking-widest mb-2">Promo</p>
                <p className="text-sm font-bold mb-4">Get 20% off on Party Packs!</p>
                <button className="text-[10px] font-black uppercase tracking-widest text-drpepper-red hover:text-white transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <p className="text-xs font-bold text-drpepper-cream/40 uppercase tracking-widest">
                Showing {filteredProducts.length} Results
              </p>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-drpepper-gold transition-colors">
                <SlidersHorizontal size={14} /> Sort By: Featured
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 glass-morphism rounded-[3rem]">
                <p className="text-xl font-bold text-drpepper-cream/40 uppercase italic">No flavors found matching your search.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
