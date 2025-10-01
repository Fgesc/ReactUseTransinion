import { type Product } from '../components/types/product';

export function generateProducts(): Product[] {
  return Array.from({ length: 10000 }, (_, i) => ({ name: `Product ${i + 1}`, id: i + 1 }));
}

export function filterProducts(filterTerm: string, dummyProducts: Product[]) {
  if (!filterTerm) {
    return dummyProducts;
  }
  return dummyProducts.filter(({ name }) => name.includes(filterTerm));
}
