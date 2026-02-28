import { db } from '../firebase';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const tripsData = [
  {
    name: 'Maldives Paradise Escape',
    destination: 'Maldives',
    price: 1299,
    duration: '5 Days / 4 Nights',
    description: 'Experience ultimate luxury in the heart of the Indian Ocean. Stay in overwater villas and wake up to the sound of gentle waves.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    highlights: ['Luxury Resort Stay', 'Snorkeling in Coral Reefs', 'Sunset Beach Dinner', 'Island Hopping']
  },
  {
    name: 'Swiss Alps Adventure',
    destination: 'Switzerland',
    price: 1899,
    duration: '7 Days / 6 Nights',
    description: 'Discover the breathtaking beauty of the Swiss Alps. From snow-capped mountains to charming alpine villages, this trip is for nature lovers.',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80',
    highlights: ['Glacier Express Train Ride', 'Hiking in Mount Rigi', 'Zermatt Village Tour', 'Swiss Chocolate Tasting']
  },
  {
    name: 'Kyoto Cultural Heritage',
    destination: 'Japan',
    price: 1599,
    duration: '6 Days / 5 Nights',
    description: 'Immerse yourself in the rich culture of Kyoto. Visit ancient temples, participate in traditional tea ceremonies, and witness the beauty of cherry blossoms.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    highlights: ['Visit Fushimi Inari-taisha', 'Zen Garden Meditation', 'Kimono Tea Ceremony', 'Arashiyama Bamboo Grove']
  },
  {
    name: 'Parisian Nights',
    destination: 'Paris, France',
    price: 1100,
    duration: '4 Days / 3 Nights',
    description: 'The city of lights awaits. Enjoy the romantic atmosphere, world-class cuisine, and iconic landmarks that make Paris a must-visit.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    highlights: ['Eiffel Tower Dinner', 'Louvre Museum Tour', 'Seine River Cruise', 'Montmartre Exploration']
  },
  {
    name: 'Bali Retreat',
    destination: 'Bali, Indonesia',
    price: 950,
    duration: '6 Days / 5 Nights',
    description: 'Relax and rejuvenate in the tropical paradise of Bali. Lush jungles, serene beaches, and a vibrant local culture make this a perfect getaway.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    highlights: ['Ubud Jungle Tour', 'Sacred Monkey Forest', 'Surfing in Kuta', 'Temple Ritual Experience']
  },
  {
    name: 'Safari Adventure',
    destination: 'Kenya',
    price: 2450,
    duration: '8 Days / 7 Nights',
    description: 'Witness the Great Migration and the Big Five in their natural habitat. An unforgettable journey through the heart of Africa.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    highlights: ['Maasai Mara Game Drive', 'Hot Air Balloon Safari', 'Luxury Tented Camp', 'Local Village Visit']
  },
  {
    name: 'Santorini Sunset',
    destination: 'Greece',
    price: 1350,
    duration: '5 Days / 4 Nights',
    description: 'Relax in the iconic white-washed villages of Santorini. Enjoy breathtaking sunsets and the crystal-clear waters of the Aegean Sea.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    highlights: ['Oia Sunset Viewing', 'Volcano Boat Tour', 'Wine Tasting', 'Beach Relaxation']
  },
  {
    name: 'Icelandic Wonders',
    destination: 'Iceland',
    price: 2100,
    duration: '6 Days / 5 Nights',
    description: 'Explore the land of fire and ice. From glaciers and waterfalls to volcanoes and northern lights.',
    image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80',
    highlights: ['Golden Circle Tour', 'Blue Lagoon Spa', 'Northern Lights Search', 'Glacier Hiking']
  },
  {
    name: 'Austrian Harmony',
    destination: 'Austria',
    price: 1650,
    duration: '7 Days / 6 Nights',
    description: 'Experience the musical heritage and mountain scenery of Vienna and Salzburg.',
    image: 'https://images.unsplash.com/photo-1520601957442-83979898e047?auto=format&fit=crop&w=800&q=80',
    highlights: ['Vienna Opera House', 'Sound of Music Tour', 'Alps Day Trip', 'Historical Old Town']
  },
  {
    name: 'Grand Canyon Explorer',
    destination: 'USA',
    price: 1200,
    duration: '4 Days / 3 Nights',
    description: 'Discover one of the Seven Natural Wonders of the World. Hike the trails and see the canyon from above.',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=800&q=80',
    highlights: ['South Rim Trails', 'Helicopter Tour', 'Desert View Watchtower', 'Sunset at Mather Point']
  },
  {
    name: 'Amalfi Coast Dream',
    destination: 'Italy',
    price: 1750,
    duration: '6 Days / 5 Nights',
    description: 'Travel along one of world\'s most beautiful coastlines. Stunning cliffs, colorful villages, and delicious Italian cuisine.',
    image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?auto=format&fit=crop&w=800&q=80',
    highlights: ['Positano Visit', 'Capri Boat Trip', 'Cooking Class', 'Coastal Drive']
  },
  {
    name: 'Amazon Rainforest Expedition',
    destination: 'Brazil',
    price: 1900,
    duration: '6 Days / 5 Nights',
    description: 'Immerse yourself in the world\'s largest rainforest. Discover diverse wildlife and unique indigenous cultures.',
    image: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=800&q=80',
    highlights: ['Jungle Trekking', 'River Boat Tour', 'Wildlife Spotting', 'Community Visit']
  }
];

export const seedTrips = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'trips'));
    if (querySnapshot.size > 0) {
      console.log('Trips already seeded.');
      return;
    }

    console.log('Seeding trips...');
    for (const trip of tripsData) {
      await addDoc(collection(db, 'trips'), trip);
    }
    console.log('12 Trips seeded successfully!');
  } catch (error) {
    console.error('Error seeding trips:', error);
  }
};
