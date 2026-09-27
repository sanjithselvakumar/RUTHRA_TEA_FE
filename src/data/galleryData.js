import teaBlendRed from '../assets/tea_assam_blend_red.png';
import teaHotelSpecial from '../assets/tea_assam_blended_hotel_special.png';
import teaHomeSpecial from '../assets/tea_assam_blended_home_special.png';
import teaPremiumWhite from '../assets/tea_assam_premium_white.png';
import teaCupImg from '../assets/tea_cup_steam.png';
import teaGardenHero from '../assets/tea_garden_hero.png';
import refPoster1 from '../assets/reference_1.png';
import refPoster2 from '../assets/reference_2.png';
import ruthraLogo from '../assets/ruthra_logo.png';
import { fetchApi } from '../api/api';

const galleryImageMap = {
  'tea_assam_premium_white.png': teaPremiumWhite,
  'reference_1.png': refPoster1,
  'tea_assam_blend_red.png': teaBlendRed,
  'reference_2.png': refPoster2,
  'tea_assam_blended_hotel_special.png': teaHotelSpecial,
  'tea_cup_steam.png': teaCupImg,
  'tea_assam_blended_home_special.png': teaHomeSpecial,
  'tea_garden_hero.png': teaGardenHero,
  'ruthra_logo.png': ruthraLogo
};

export const resolveGalleryImage = (img) => {
  if (!img) return teaPremiumWhite;
  if (galleryImageMap[img]) return galleryImageMap[img];
  if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('data:')) {
    return img;
  }
  return `http://localhost/RUTHRA_TEA_BE/uploads/${img}`;
};

export const galleryItems = [
  {
    id: 1,
    title: 'Ruthra Assam Premium Tea',
    category: 'Products',
    categoryLabel: 'Packaging',
    image: teaPremiumWhite,
    description: 'Top-tier Assam leaves with rich aroma, smooth character, and a garden-fresh feel in every cup.',
    badge: '1 Kg Premium Pack'
  },
  {
    id: 2,
    title: 'Good Morning Campaign Poster',
    category: 'Brand',
    categoryLabel: 'Brand Poster',
    image: refPoster1,
    description: 'Good People, Great Tea, Brighter Days — Official Ruthra Enterprises campaign poster featuring our full product lineup.',
    badge: 'Official Poster'
  },
  {
    id: 3,
    title: 'Ruthra Assam Blend (Red Pack)',
    category: 'Products',
    categoryLabel: 'Packaging',
    image: teaBlendRed,
    description: 'A rich everyday blend crafted for families seeking bold taste and satisfying tea moments.',
    badge: 'Red Pack'
  },
  {
    id: 4,
    title: 'Assam Tea Garden Harvest',
    category: 'Gardens',
    categoryLabel: 'Tea Estate',
    image: refPoster2,
    description: 'Tea pluckers selectively harvesting tender young leaves at peak morning freshness in Assam gardens.',
    badge: 'Heritage'
  },
  {
    id: 5,
    title: 'Hotel Special Blend',
    category: 'Products',
    categoryLabel: 'Hospitality',
    image: teaHotelSpecial,
    description: 'Formulated for tea stalls & hotels delivering high yield, deep golden color, and consistent strength.',
    badge: 'Hotel Special'
  },
  {
    id: 6,
    title: 'Pure Assam Golden Brew',
    category: 'Moments',
    categoryLabel: 'Tea Cup',
    image: teaCupImg,
    description: 'Steaming cup of authentic Ruthra tea showcasing natural color, fresh leaf aroma, and rich taste.',
    badge: 'Fresh Sip'
  },
  {
    id: 7,
    title: 'Home Special Blend',
    category: 'Products',
    categoryLabel: 'Packaging',
    image: teaHomeSpecial,
    description: 'Comforting home blend designed for everyday family tea breaks with rich milk compatibility.',
    badge: 'Home Special'
  },
  {
    id: 8,
    title: 'Lush Assam Estates',
    category: 'Gardens',
    categoryLabel: 'Plantations',
    image: teaGardenHero,
    description: 'Scenic overview of high-elevation tea plantations where Ruthra leaves are harvested with love.',
    badge: 'Origin'
  },
  {
    id: 9,
    title: 'Ruthra Brand Emblem',
    category: 'Brand',
    categoryLabel: 'Identity',
    image: ruthraLogo,
    description: 'The iconic Nataraja dancing figure inside tea leaves — symbol of energy, purity, and heritage.',
    badge: 'Logo'
  }
];

export const galleryCategories = ['All', 'Products', 'Gardens', 'Brand', 'Moments'];

export const fetchGalleryFromApi = async (category = 'All') => {
  try {
    const queryCat = category === 'All' ? 'all' : category;
    const res = await fetchApi(`/gallery/index.php?category=${encodeURIComponent(queryCat)}`);
    if (res.success && Array.isArray(res.data) && res.data.length > 0) {
      return res.data.map(item => ({
        id: item.id,
        title: item.title,
        category: item.category,
        categoryLabel: item.category_label || item.category,
        image: resolveGalleryImage(item.image),
        description: item.description,
        badge: item.badge
      }));
    }
  } catch (err) {
    console.warn('Using static gallery fallback:', err);
  }

  return category === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === category);
};
