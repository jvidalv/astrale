import type { ImageSourcePropType } from 'react-native';

export type Astrologer = {
  id: number;
  name: string;
  school: string;
  years_exp: number;
  stars: number;
  reviews: number;
  photo: ImageSourcePropType;
};

const ASTROLOGERS: readonly Astrologer[] = [
  {
    id: 1,
    name: 'Marisa',
    school: 'Hellenistic',
    years_exp: 9,
    stars: 4,
    reviews: 125,
    photo: require('../../assets/images/astrologers/marisa.jpg'),
  },
  {
    id: 2,
    name: 'Carter',
    school: 'Western',
    years_exp: 21,
    stars: 5,
    reviews: 120,
    photo: require('../../assets/images/astrologers/carter.jpg'),
  },
  {
    id: 3,
    name: 'Samanta',
    school: 'Oriental',
    years_exp: 12,
    stars: 5,
    reviews: 321,
    photo: require('../../assets/images/astrologers/samanta.jpg'),
  },

  {
    id: 4,
    name: 'Bianca',
    school: 'Vedic',
    years_exp: 45,
    stars: 4,
    reviews: 69,
    photo: require('../../assets/images/astrologers/bianca.jpg'),
  },
  {
    id: 5,
    name: 'George',
    school: 'Western',
    years_exp: 15,
    stars: 5,
    reviews: 198,
    photo: require('../../assets/images/astrologers/george.jpg'),
  },
  {
    id: 6,
    name: 'Meowi',
    school: 'Oriental',
    years_exp: 1,
    stars: 5,
    reviews: 7,
    photo: require('../../assets/images/astrologers/meowi.jpg'),
  },
];

export default ASTROLOGERS;
