// export interface Product {
//   id: string;
//   categoryId: string;
//   title: string;
//   description: string;
//   pricePerSqFt: number;
//   images: string[];
//   sizes: string[];
//   createdAt: string;
// }

export interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
  category?: string;
  rating?: number;
}
