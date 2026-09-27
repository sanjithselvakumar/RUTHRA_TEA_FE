import teaBlendRed from '../assets/tea_assam_blend_red.png';
import teaHotelSpecial from '../assets/tea_assam_blended_hotel_special.png';
import teaHomeSpecial from '../assets/tea_assam_blended_home_special.png';
import teaPremiumWhite from '../assets/tea_assam_premium_white.png';
import { fetchApi } from '../api/api';

const imageMap = {
  'tea_assam_blend_red.png': teaBlendRed,
  'tea_assam_blended_hotel_special.png': teaHotelSpecial,
  'tea_assam_blended_home_special.png': teaHomeSpecial,
  'tea_assam_premium_white.png': teaPremiumWhite,
  'ruthra-assam-blend-red': teaBlendRed,
  'ruthra-assam-blended-hotel-special': teaHotelSpecial,
  'ruthra-assam-blended-home-special': teaHomeSpecial,
  'ruthra-assam-premium-white': teaPremiumWhite
};

export const resolveProductImage = (img, slug) => {
  if (!img) return imageMap[slug] || teaBlendRed;
  if (imageMap[img]) return imageMap[img];
  if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('data:')) {
    return img;
  }
  return `http://localhost/RUTHRA_TEA_BE/uploads/${img}`;
};

export const products = [
  {
    id: 'ruthra-assam-blend-red',
    rawId: 1,
    name: 'Ruthra Assam Blend Tea',
    category: 'Assam Blend',
    packaging: 'Red Pack',
    badge: 'CLASSIC BLEND',
    price: 450,
    shortDescription: 'A flavorful Assam blend offering a rich aroma and satisfying everyday tea experience.',
    fullDescription: 'From carefully selected tea leaves to your everyday cup, Ruthra Assam Blend Tea brings together rich aroma, refreshing character and authentic Assam tea goodness.',
    image: teaBlendRed,
    netWeight: '1 Kg',
    highlights: [
      'Rich Aroma',
      'Strong Taste',
      'Premium Quality',
      'Fresh Tea Leaves'
    ],
    features: [
      'Carefully selected Assam tea leaves',
      'Rich, full-bodied golden brew',
      'Perfect balance of strength & freshness',
      'Ideal for everyday family moments'
    ]
  },
  {
    id: 'ruthra-assam-blended-hotel-special',
    rawId: 2,
    name: 'Ruthra Assam Blended Tea',
    category: 'Assam Blend',
    packaging: 'Hotel Special',
    badge: 'HOTEL SPECIAL',
    price: 420,
    shortDescription: 'A specially presented Assam blend designed for a rich and refreshing tea experience.',
    fullDescription: 'Crafted specifically for hospitality and hotel service, this Assam blended tea delivers a strong aroma, consistent cup color, and deeply refreshing strength in every brew.',
    image: teaHotelSpecial,
    netWeight: '1 Kg',
    highlights: [
      'Rich Aroma',
      'Strong Taste',
      'Consistent Strength',
      'Fresh Tea Leaves'
    ],
    features: [
      'High yield and rich golden liquor',
      'Specially selected for tea stalls & hotels',
      'Bold aroma that stays fresh',
      'Unmatched everyday value'
    ]
  },
  {
    id: 'ruthra-assam-blended-home-special',
    rawId: 3,
    name: 'Ruthra Assam Blended Tea',
    category: 'Assam Blend',
    packaging: 'Home Special',
    badge: 'HOME SPECIAL',
    price: 460,
    shortDescription: 'A comforting Assam tea blend created for enjoying a delicious cup at home.',
    fullDescription: 'Ruthra Home Special Assam Tea is blended to bring warmth and pure joy to your everyday tea breaks. Experience authentic tea garden freshness at home with your family.',
    image: teaHomeSpecial,
    netWeight: '1 Kg',
    highlights: [
      'Fresh Tea Leaves',
      'Rich Aroma',
      'Strong Taste',
      'Everyday Joy'
    ],
    features: [
      'Specially crafted for household brewing',
      'Soothing natural tea leaf notes',
      'Smooth taste with rich milk compatibility',
      'A true garden fresh feel in every sip'
    ]
  },
  {
    id: 'ruthra-assam-premium-white',
    rawId: 4,
    name: 'Ruthra Assam Premium Tea',
    category: 'Premium Assam Tea',
    packaging: 'Premium White Pack',
    badge: 'PREMIUM',
    price: 550,
    shortDescription: 'Premium Assam tea with rich aroma, smooth character and a garden-fresh feel.',
    fullDescription: 'From carefully selected tea leaves to your everyday cup, Ruthra Assam Premium Tea brings together rich aroma, refreshing character and authentic Assam tea goodness.',
    image: teaPremiumWhite,
    netWeight: '1 Kg',
    highlights: [
      'Rich Aroma',
      'Strong Taste',
      'Premium Quality',
      'Fresh Tea Leaves'
    ],
    features: [
      'Top-tier selected tea garden picks',
      'Elegant smooth liquor with deep amber tone',
      'Exquisite, uplifting tea leaf aroma',
      'The ultimate premium Assam tea experience'
    ]
  }
];

export const formatBackendProduct = (p) => ({
  id: p.slug || String(p.id),
  rawId: p.id,
  name: p.name,
  category: p.category_name || p.category,
  packaging: p.packaging,
  badge: p.badge,
  shortDescription: p.short_description || p.shortDescription,
  fullDescription: p.full_description || p.fullDescription,
  image: resolveProductImage(p.image, p.slug),
  netWeight: p.net_weight || p.netWeight || '1 Kg',
  price: parseFloat(p.price) || 450,
  stock: p.stock,
  highlights: Array.isArray(p.highlights) ? p.highlights : JSON.parse(p.highlights || '[]'),
  features: Array.isArray(p.features) ? p.features : JSON.parse(p.features || '[]')
});

export const fetchProductsFromApi = async (category = '') => {
  try {
    const query = category && category !== 'ALL' ? `?category=${encodeURIComponent(category)}` : '';
    const res = await fetchApi(`/products/index.php${query}`);
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      return res.data.map(formatBackendProduct);
    }
  } catch (err) {
    console.warn('Using static products fallback:', err);
  }
  return category && category !== 'ALL'
    ? products.filter(p => p.category === category)
    : products;
};

export const getProductById = (id) => {
  return products.find(product => product.id === id || String(product.id) === String(id));
};

export const fetchProductByIdFromApi = async (id) => {
  try {
    const res = await fetchApi(`/products/index.php?id=${encodeURIComponent(id)}`);
    if (res.success && res.data) {
      return formatBackendProduct(res.data);
    }
  } catch (err) {
    console.warn('Using static product details fallback:', err);
  }
  return getProductById(id);
};
