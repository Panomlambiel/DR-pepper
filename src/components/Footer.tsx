import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-2xl font-black tracking-tighter text-white uppercase mb-6 block">
            Dr <span className="text-drpepper-red">Pepper</span>
          </Link>
          <p className="text-drpepper-cream/60 text-sm leading-relaxed">
            There's nothing like a Pepper. Bold, unique, and always refreshing since 1885.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-drpepper-gold uppercase tracking-widest text-xs">Products</h4>
          <ul className="space-y-4 text-sm text-drpepper-cream/80">
            <li><Link to="/shop" className="hover:text-white transition-colors">Original</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors">Zero Sugar</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors">Cherry</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors">Cream Soda</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-drpepper-gold uppercase tracking-widest text-xs">Company</h4>
          <ul className="space-y-4 text-sm text-drpepper-cream/80">
            <li><Link to="/story" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link to="/find" className="hover:text-white transition-colors">Find a Store</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-drpepper-gold uppercase tracking-widest text-xs">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drpepper-red transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drpepper-red transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drpepper-red transition-all">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-drpepper-red transition-all">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-drpepper-cream/40">
        <p>© 2026 Dr Pepper/Seven Up, Inc. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
