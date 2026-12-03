export const navItems = [
  { label: 'Product', href: '#products' },
  { label: 'Special offers', href: '#specials' },
  { label: 'The process', href: '#process' },
  { label: 'Packing', href: '#packing' },
  { label: 'About', href: '#about' },
];

export const heroStats = [
  { label: 'Our products', value: '+1000' },
  { label: 'Happy customers', value: '+340k' },
  { label: 'Coffee origins', value: '+25' },
];

export const products = [
{
  id: 1,
  name: 'Spice Iceland Blend',
  origin: 'Iceland',
  process: 'Washed',
  notes: 'Spicy, herbal, clean finish',
  price: 12,
  image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
},
{
  id: 2,
  name: 'Hair Bender',
  origin: 'Ethiopia',
  process: 'Natural',
  notes: 'Fruity, wine-like, complex',
  price: 12,
  image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=400&h=400&fit=crop',
},
{
  id: 3,
  name: 'Cold Brew Blend',
  origin: 'Colombia',
  process: 'Washed',
  notes: 'Chocolate, nutty, smooth',
  price: 16,
  image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=400&fit=crop',
},
{
  id: 4,
  name: 'Honduras El Puente',
  origin: 'Honduras',
  process: 'Honey',
  notes: 'Sweet, caramel, balanced',
  price: 80,
  image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=400&fit=crop',
},
];

export const specialProducts = [
{
  id: 1,
  name: 'Miele CM6 Thermal Carafe',
  price: 12,
  originalPrice: 34,
  discount: 20,
  category: 'Accessories',
  isNew: false,
  image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400&h=400&fit=crop',
},
{
  id: 2,
  name: 'NEW · Ember Cup',
  price: 6.48,
  originalPrice: 9.66,
  discount: 20,
  category: 'Accessories',
  isNew: true,
  image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
},
{
  id: 3,
  name: 'Espro P3 French Press',
  price: 5.22,
  originalPrice: 6.88,
  discount: 20,
  category: 'Accessories',
  isNew: false,
  image: 'https://images.unsplash.com/photo-1572119865084-43c285814d63?w=400&h=400&fit=crop',
},
{
  id: 4,
  name: 'Ethiopia Yirgacheffe',
  price: 18,
  originalPrice: 22,
  discount: 20,
  category: 'Coffee beans',
  isNew: false,
  image: 'https://images.unsplash.com/photo-1559525839-d9acfd08d80a?w=400&h=400&fit=crop',
},
{
  id: 5,
  name: 'Colombia Supremo',
  price: 16,
  originalPrice: 20,
  discount: 20,
  category: 'Coffee beans',
  isNew: true,
  image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop',
},
{
  id: 6,
  name: 'Coffeo Branded T-Shirt',
  price: 24,
  originalPrice: 30,
  discount: 20,
  category: 'Apparel',
  isNew: false,
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
},
{
  id: 7,
  name: 'Instant Espresso Pack',
  price: 8,
  originalPrice: 10,
  discount: 20,
  category: 'Instant coffee',
  isNew: false,
  image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop',
},
{
  id: 8,
  name: 'Starter Bundle',
  price: 45,
  originalPrice: 56,
  discount: 20,
  category: 'Bundle',
  isNew: true,
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
},
];
export interface CartItem {
id: number;
name: string;
price: number;
quantity: number;
}

export const specialCategories = ['Accessories', 'Coffee beans', 'Apparel', 'Instant coffee', 'Bundle'];
export const qualityFeatures = [
  {
    title: 'Active community',
    description: 'You can reach out whenever you want',
    icon: 'users',
  },
  {
    title: 'Best product design',
    description: 'We worked a lot to make a great experience',
    icon: 'award',
  },
  {
    title: 'Premium quality',
    description: 'A premium quality coffee is what our customers deserve',
    icon: 'coffee',
  },
  {
    title: 'The best material',
    description: 'Our product is made by premium materials',
    icon: 'layers',
  },
];

export const footerLinks = {
  privacy: [
    { label: 'Terms of use', href: '#' },
    { label: 'Privacy policy', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
  services: [
    { label: 'Shop', href: '#' },
    { label: 'Order ahead', href: '#' },
    { label: 'Menu', href: '#' },
  ],
  about: [
    { label: 'Find a location', href: '#' },
    { label: 'About us', href: '#' },
    { label: 'Our story', href: '#' },
  ],
  information: [
    { label: 'Plans & pricing', href: '#' },
    { label: 'Jobs', href: '#' },
    { label: 'Sell your product', href: '#' },
  ],
};

export const socialLinks = [
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
];