export type Category = 'Pottery' | 'Textiles' | 'Jewelry' | 'Woodwork' | 'Home Decor' | 'Other';

export type ProductStatus = 'pending' | 'approved' | 'rejected';

export interface Seller {
  id: string;
  name: string;
  storeName: string;
  bio: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  sellerId: string;
  imageId: string;
  status: ProductStatus;
}
