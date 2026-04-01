export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'original' | 'zero' | 'cherry' | 'cream-soda' | 'limited';
  flavors: string[];
  rating: number;
  reviews: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'dp-original',
    name: 'Dr Pepper Original',
    description: 'The authentic blend of 23 flavors that has been a favorite for over 135 years.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    category: 'original',
    flavors: ['23 Flavors', 'Classic'],
    rating: 4.9,
    reviews: 1240
  },
  {
    id: 'dp-zero',
    name: 'Dr Pepper Zero Sugar',
    description: 'All the bold flavor of Dr Pepper with zero sugar. The same 23 flavors, zero compromises.',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=800',
    category: 'zero',
    flavors: ['Zero Sugar', 'Bold'],
    rating: 4.8,
    reviews: 850
  },
  {
    id: 'dp-cherry',
    name: 'Dr Pepper Cherry',
    description: 'A smooth addition of cherry to the classic 23 flavors for an even more unique taste.',
    price: 2.19,
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=800',
    category: 'cherry',
    flavors: ['Cherry', 'Smooth'],
    rating: 4.7,
    reviews: 620
  },
  {
    id: 'dp-cream-soda',
    name: 'Dr Pepper & Cream Soda',
    description: 'The perfect pairing of Dr Pepper and smooth cream soda for a velvety finish.',
    price: 2.29,
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&q=80&w=800',
    category: 'cream-soda',
    flavors: ['Creamy', 'Vanilla'],
    rating: 4.9,
    reviews: 430
  }
];
