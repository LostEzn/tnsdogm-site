import data from './placeholder-images.json';

export type Product = {
  id: string;
  name: string;
  price: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const products: Product[] = data.placeholderImages;
