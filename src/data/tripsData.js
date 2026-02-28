import hero from '../assets/images/hero.png';
import maldives from '../assets/images/maldives.png';
import switzerland from '../assets/images/switzerland.png';
import japan from '../assets/images/japan.png';
import paris from '../assets/images/paris.png';
import bali from '../assets/images/bali.png';

export const trips = [
  {
    id: 1,
    name: 'Maldives Paradise Escape',
    destination: 'Maldives',
    price: 1299,
    duration: '5 Days / 4 Nights',
    description: 'Experience ultimate luxury in the heart of the Indian Ocean. Stay in overwater villas and wake up to the sound of gentle waves.',
    image: maldives,
    highlights: ['Luxury Resort Stay', 'Snorkeling in Coral Reefs', 'Sunset Beach Dinner', 'Island Hopping']
  },
  {
    id: 2,
    name: 'Swiss Alps Adventure',
    destination: 'Switzerland',
    price: 1899,
    duration: '7 Days / 6 Nights',
    description: 'Discover the breathtaking beauty of the Swiss Alps. From snow-capped mountains to charming alpine villages, this trip is for nature lovers.',
    image: switzerland,
    highlights: ['Glacier Express Train Ride', 'Hiking in Mount Rigi', 'Zermatt Village Tour', 'Swiss Chocolate Tasting']
  },
  {
    id: 3,
    name: 'Kyoto Cultural Heritage',
    destination: 'Japan',
    price: 1599,
    duration: '6 Days / 5 Nights',
    description: 'Immerse yourself in the rich culture of Kyoto. Visit ancient temples, participate in traditional tea ceremonies, and witness the beauty of cherry blossoms.',
    image: japan,
    highlights: ['Visit Fushimi Inari-taisha', 'Zen Garden Meditation', 'Kimono Tea Ceremony', 'Arashiyama Bamboo Grove']
  },
  {
    id: 4,
    name: 'Parisian Nights',
    destination: 'Paris, France',
    price: 1100,
    duration: '4 Days / 3 Nights',
    description: 'The city of lights awaits. Enjoy the romantic atmosphere, world-class cuisine, and iconic landmarks that make Paris a must-visit.',
    image: paris,
    highlights: ['Eiffel Tower Dinner', 'Louvre Museum Tour', 'Seine River Cruise', 'Montmartre Exploration']
  },
  {
    id: 5,
    name: 'Bali Retreat',
    destination: 'Bali, Indonesia',
    price: 950,
    duration: '6 Days / 5 Nights',
    description: 'Relax and rejuvenate in the tropical paradise of Bali. Lush jungles, serene beaches, and a vibrant local culture make this a perfect getaway.',
    image: bali,
    highlights: ['Ubud Jungle Tour', 'Sacred Monkey Forest', 'Surfing in Kuta', 'Temple Ritual Experience']
  }
];

export const heroImage = hero;
