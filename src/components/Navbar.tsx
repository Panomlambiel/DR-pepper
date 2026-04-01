import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Our Story', path: '/story' },
    { name: 'Find a Store', path: '/find' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-drpepper-burgundy/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-white uppercase">
            Dr <span className="text-drpepper-red">Pepper</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-drpepper-gold',
                location.pathname === link.path ? 'text-drpepper-gold' : 'text-drpepper-cream'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/find" className="p-2 hover:text-drpepper-gold transition-colors">
            <MapPin size={20} />
          </Link>
          <Link to="/shop" className="p-2 hover:text-drpepper-gold transition-colors relative">
            <ShoppingCart size={20} />
            <span className="absolute top-0 right-0 bg-drpepper-red text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              0
            </span>
          </Link>
          <Link
            to="/shop"
            className="bg-drpepper-red hover:bg-drpepper-red/80 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            BUY NOW
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-drpepper-cream" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-drpepper-burgundy border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold hover:text-drpepper-gold"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/shop"
              onClick={() => setIsOpen(false)}
              className="bg-drpepper-red text-center py-3 rounded-xl font-bold mt-4"
            >
              BUY NOW
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
