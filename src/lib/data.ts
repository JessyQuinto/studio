import type { Seller, Product } from './types';
import placeholderData from './placeholder-images.json';

export const allSellers: Seller[] = [
  {
    id: 'seller-1',
    name: 'Maria Garcia',
    storeName: 'Terra Cotta Creations',
    bio: 'Inspired by ancient traditions, I create pottery that tells a story.',
  },
  {
    id: 'seller-2',
    name: 'John Doe',
    storeName: 'Woven Wonders',
    bio: 'Weaving baskets that combine traditional techniques with modern aesthetics.',
  },
  {
    id: 'seller-3',
    name: 'Aisha Khan',
    storeName: 'Beaded Dreams',
    bio: 'Handcrafting intricate jewelry pieces that celebrate color and life.',
  },
];

export const allProducts: Product[] = [
  {
    id: 'prod-1',
    title: 'Ancient Clay Vase',
    description: 'A handcrafted clay pot with intricate patterns, perfect as a statement piece for any room. Fired using traditional methods.',
    price: 75.0,
    category: 'Pottery',
    sellerId: 'seller-1',
    imageId: 'product-1',
    status: 'approved',
  },
  {
    id: 'prod-2',
    title: 'Wicker Market Basket',
    description: 'A beautifully woven wicker basket, perfect for farmers market trips, picnics, or stylish home storage. Features durable leather handles.',
    price: 45.5,
    category: 'Home Decor',
    sellerId: 'seller-2',
    imageId: 'product-2',
    status: 'approved',
  },
  {
    id: 'prod-3',
    title: 'Sunset Beaded Necklace',
    description: 'An elegant necklace made with a vibrant mix of glass and stone beads, reflecting the colors of a summer sunset.',
    price: 120.0,
    category: 'Jewelry',
    sellerId: 'seller-3',
    imageId: 'product-3',
    status: 'approved',
  },
  {
    id: 'prod-4',
    title: 'Autumn Wool Scarf',
    description: 'Stay warm with this ultra-soft, hand-knitted merino wool scarf. Its rich, autumn-inspired colors make it a stylish seasonal accessory.',
    price: 60.0,
    category: 'Textiles',
    sellerId: 'seller-2',
    imageId: 'product-4',
    status: 'approved',
  },
  {
    id: 'prod-5',
    title: 'Stoneware Coffee Mugs',
    description: 'Set of four handmade ceramic mugs, each featuring a unique reactive glaze. Perfect for your morning coffee or tea.',
    price: 88.0,
    category: 'Pottery',
    sellerId: 'seller-1',
    imageId: 'product-5',
    status: 'approved',
  },
  {
    id: 'prod-6',
    title: 'Embossed Leather Journal',
    description: 'A beautiful leather-bound journal with a hand-embossed cover. Contains 200 pages of handmade, acid-free paper.',
    price: 55.0,
    category: 'Other',
    sellerId: 'seller-3',
    imageId: 'product-6',
    status: 'approved',
  },
  {
    id: 'prod-7',
    title: 'Hand-Carved Wooden Bowl',
    description: 'A beautiful serving bowl carved from a single piece of olive wood. The natural grain of the wood makes each bowl unique. Perfect for salads or as a decorative centerpiece.',
    price: 95.0,
    category: 'Woodwork',
    sellerId: 'seller-2',
    imageId: 'product-7',
    status: 'pending',
  },
  {
    id: 'prod-8',
    title: 'Mosaic Tile Coasters',
    description: 'Set of four coasters made from hand-cut glass tiles in a vibrant mosaic pattern. Each coaster has a cork backing to protect furniture.',
    price: 35.0,
    category: 'Home Decor',
    sellerId: 'seller-1',
    imageId: 'product-8',
    status: 'pending',
  },
    {
    id: 'prod-9',
    title: 'Cool Graphic T-Shirt',
    description: 'A t-shirt with a cool graphic on it. It is not handmade, it is printed.',
    price: 25.0,
    category: 'Other',
    sellerId: 'seller-3',
    imageId: 'product-9',
    status: 'pending',
  },
];

export const getProductById = (id: string) => {
  return allProducts.find((p) => p.id === id);
};

export const getSellerById = (id: string) => {
  return allSellers.find((s) => s.id === id);
};

export const getPlaceholderImageById = (id: string) => {
    return placeholderData.placeholderImages.find(p => p.id === id);
}

export const getProductsBySeller = (sellerId: string) => {
  return allProducts.filter(p => p.sellerId === sellerId);
}
