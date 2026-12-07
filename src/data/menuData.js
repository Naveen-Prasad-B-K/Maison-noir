import noirEclatImage from '../assets/noir-eclat.webp'
import goldenVelvetImage from '../assets/golden-velvet.webp'
import midnightTruffleImage from '../assets/midnight-truffle.webp'
import velvetCheesecakeImage from '../assets/velvet-cheesecake.webp'
import butterCroissantImage from '../assets/butter-croissant.webp'
import chocolateEclairImage from '../assets/chocolate-eclair.webp'

export const menuCategories = [
  { value: 'all', label: 'ALL CREATIONS' },
  { value: 'Chocolates', label: 'CHOCOLATES' },
  { value: 'Cakes', label: 'CAKES' },
  { value: 'Pastries', label: 'PASTRIES' },
]

export const menuProducts = [
  {
    id: 'noir-chocolate-truffle',
    name: 'Noir Chocolate Truffle',
    category: 'Chocolates',
    price: '₹280',
    description: 'Rich Belgian dark chocolate ganache.',
    image: midnightTruffleImage,
    imageAlt: 'Hand-rolled dark chocolate truffles dusted with cocoa',
    note: 'BELGIAN CACAO · SILK GANACHE',
  },
  {
    id: 'golden-praline',
    name: 'Golden Praline',
    category: 'Chocolates',
    price: '₹350',
    description: 'Delicate hazelnut praline with a golden finish.',
    image: goldenVelvetImage,
    imageAlt: 'Dark chocolate and toasted hazelnut in warm light',
    note: 'HAZELNUT · GOLD LEAF',
  },
  {
    id: 'midnight-chocolate-cake',
    name: 'Midnight Chocolate Cake',
    category: 'Cakes',
    price: '₹520',
    description: 'Deep chocolate layers with silky ganache.',
    image: noirEclatImage,
    imageAlt: 'Glossy dark chocolate mousse cake on a charcoal plate',
    note: 'DARK CHOCOLATE · GANACHE',
  },
  {
    id: 'velvet-cheesecake',
    name: 'Velvet Cheesecake',
    category: 'Cakes',
    price: '₹450',
    description: 'Creamy cheesecake with a chocolate biscuit base.',
    image: velvetCheesecakeImage,
    imageAlt: 'Velvety cheesecake finished with ribbons of dark chocolate',
    note: 'CREAM CHEESE · COCOA CRUMB',
  },
  {
    id: 'french-butter-croissant',
    name: 'French Butter Croissant',
    category: 'Pastries',
    price: '₹180',
    description: 'Flaky, golden, handcrafted French pastry.',
    image: butterCroissantImage,
    imageAlt: 'Golden laminated butter croissants fresh from the oven',
    note: 'CULTURED BUTTER · 48 LAYERS',
  },
  {
    id: 'chocolate-eclair',
    name: 'Chocolate Éclair',
    category: 'Pastries',
    price: '₹220',
    description: 'Delicate choux pastry filled with chocolate cream.',
    image: chocolateEclairImage,
    imageAlt: 'Chocolate-glazed éclair finished with cocoa nibs',
    note: 'CHOUX · CHOCOLATE CRÈME',
  },
]
