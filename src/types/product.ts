export type ProductStatus = 'Shipped' | 'Building' | 'Shipped / Building' | 'Paused' | 'Idea' | 'Experiment';

export type ProductCategory = 'Skills' | 'Tools' | 'Apps' | 'Plugins' | 'Labs';

export type ProductFilter = ProductCategory | 'All';

export type ProductLink = {
  label: string;
  href: string;
};

export type ProductUpdate = {
  date: string;
  text: string;
};

export type Product = {
  slug: string;
  title: string;
  category: ProductCategory;
  status: ProductStatus;
  description: string;
  detail: string;
  summary?: string;
  coverImage?: string;
  previewImage?: string;
  screenshot?: string;
  liveUrl?: string;
  githubUrl?: string;
  role: string | string[];
  stack?: string[];
  techTags: string[];
  highlights: string[];
  date: string;
  overview?: string | string[];
  problem?: string | string[];
  designDecisions?: string[];
  built?: string[];
  learnings?: string | string[];
  changelog?: ProductUpdate[];
  links?: ProductLink[];
  updates?: ProductUpdate[];
};
