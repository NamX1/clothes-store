// src/data.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  category: 'T-Shirt' | 'Hoodie' | 'Pants';
  image: string;
  isFeatured: boolean;
}

export const products: Product[] = [
  { id: 1, name: "Essential Tee - Soft Sage", price: 150000, category: "T-Shirt", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=500", isFeatured: true },
  { id: 2, name: "Urban Hoodie - Mist", price: 350000, category: "Hoodie", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=500", isFeatured: true },
  { id: 3, name: "Chino Pants - Sand", price: 250000, category: "Pants", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=500", isFeatured: true },
  { id: 4, name: "Oversized Tee - Lilac", price: 165000, category: "T-Shirt", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=500", isFeatured: false },
  { id: 5, name: "Cargo Pants - Black", price: 280000, category: "Pants", image: "https://bombboogie.com/cdn/shop/files/4_802eca4d-5540-4e73-bd1f-c0d86a4e4d51_1296x.jpg?v=1756698536", isFeatured: true },
  { id: 6, name: "Zip Hoodie - Navy", price: 375000, category: "Hoodie", image: "https://dynamic.zacdn.com/y5HfDdysJM8e0EW8WXXcDbOiXuI=/filters:quality(70):format(webp)/https://static-id.zacdn.com/p/folx-9494-9738105-1.jpg", isFeatured: false },
];