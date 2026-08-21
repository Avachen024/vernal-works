import { describe, expect, it } from 'vitest';
import { products } from '../data/products';
import { getProductBySlug, getProductStats, getVisibleProducts } from './productStats';

describe('product helpers', () => {
  it('counts products by category and status', () => {
    expect(getProductStats(products)).toEqual({
      total: 5,
      categories: 3,
      shipped: 5,
      building: 1
    });
  });

  it('filters products by category while keeping all products available', () => {
    expect(getVisibleProducts(products, 'All')).toHaveLength(5);
    expect(getVisibleProducts(products, 'Apps')).toHaveLength(0);
    expect(getVisibleProducts(products, 'Plugins').map((product) => product.title)).toEqual(['PageNest']);
    expect(getVisibleProducts(products, 'Skills').map((product) => product.title)).toEqual([
      'VOC Tag Reference Skill',
      'Customer Voice Analyzer',
      'Dimensioned Tag Clustering Analysis'
    ]);
    expect(getVisibleProducts(products, 'Labs').map((product) => product.title)).toEqual(['JTBD 用户洞察 Prompt']);
  });

  it('finds product details by slug', () => {
    expect(getProductBySlug(products, 'pagenest')?.title).toBe('PageNest');
    expect(getProductBySlug(products, 'voc-tag-reference-skill')?.title).toBe('VOC Tag Reference Skill');
    expect(getProductBySlug(products, 'customer-voice-analyzer')?.title).toBe('Customer Voice Analyzer');
    expect(getProductBySlug(products, 'dimensioned-tag-clustering-analysis')?.title).toBe(
      'Dimensioned Tag Clustering Analysis'
    );
    expect(getProductBySlug(products, 'missing-product')).toBeUndefined();
  });
});
