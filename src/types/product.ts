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

export type SkillMethodSection = {
  number: string;
  title: string;
  description: string;
  points: string[];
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
  useCases?: string[];
  problem?: string | string[];
  designDecisions?: string[];
  built?: string[];
  learnings?: string | string[];
  methodUrl?: string;
  methodology?: SkillMethodSection[];
  changelog?: ProductUpdate[];
  links?: ProductLink[];
  updates?: ProductUpdate[];
  prompt?: string;
};
