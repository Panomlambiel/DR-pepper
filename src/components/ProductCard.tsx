import { motion } from 'motion/react';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/src/constants';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:border-drpepper-gold/50 transition-all duration-500"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <button className="w-full bg-drpepper-red text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <ShoppingCart size={18} />
            ADD TO CART
          </button>
        </div>
        {product.category === 'limited' && (
          <div className="absolute top-4 left-4 bg-drpepper-gold text-black text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            Limited Edition
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white group-hover:text-drpepper-gold transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-black text-drpepper-cream">
            ${product.price}
          </span>
        </div>
        
        <div className="flex items-center gap-1 mb-4">
          <div className="flex text-drpepper-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span className="text-[10px] text-drpepper-cream/40 font-bold uppercase tracking-widest">
            ({product.reviews} Reviews)
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.flavors.map((flavor) => (
            <span key={flavor} className="text-[10px] bg-white/10 px-2 py-1 rounded-md uppercase tracking-wider font-medium">
              {flavor}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
