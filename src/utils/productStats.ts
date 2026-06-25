import type { Product, ProductFilter } from '../types/product';

export function getVisibleProducts(products: Product[], filter: ProductFilter): Product[] {
  if (filter === 'All') {
    return products;
  }

  return products.filter((product) => product.category === filter);
}

export function getProductBySlug(products: Product[], slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductStats(products: Product[]) {
  return {
    total: products.length,
    categories: new Set(products.map((product) => product.category)).size,
    shipped: products.filter((product) => product.status.includes('Shipped')).length,
    building: products.filter((product) => product.status.includes('Building')).length
  };
}

export function getFilterCount(products: Product[], filter: ProductFilter): number {
  return getVisibleProducts(products, filter).length;
}
