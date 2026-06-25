import { describe, expect, it } from 'vitest';
import { products } from '../data/products';
import { getProductBySlug, getProductStats, getVisibleProducts } from './productStats';

describe('product helpers', () => {
  it('counts products by category and status', () => {
    expect(getProductStats(products)).toEqual({
      total: 1,
      categories: 1,
      shipped: 1,
      building: 1
    });
  });

  it('filters products by category while keeping all products available', () => {
    expect(getVisibleProducts(products, 'All')).toHaveLength(1);
    expect(getVisibleProducts(products, 'Apps')).toHaveLength(0);
    expect(getVisibleProducts(products, 'Plugins').map((product) => product.title)).toEqual(['PageNest']);
  });

  it('finds product details by slug', () => {
    expect(getProductBySlug(products, 'pagenest')?.title).toBe('PageNest');
    expect(getProductBySlug(products, 'missing-product')).toBeUndefined();
  });
});
