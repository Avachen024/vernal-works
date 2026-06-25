import type { Product, ProductFilter } from '../types/product';

export const productFilters: ProductFilter[] = ['All', 'Skills', 'Tools', 'Apps', 'Plugins', 'Labs'];

export const products: Product[] = [
  {
    slug: 'pagenest',
    title: 'PageNest',
    category: 'Plugins',
    status: 'Shipped / Building',
    summary: '一个把杂乱的浏览器标签页整理成清爽工作区的 Chrome 新标签页扩展。',
    description: '按网站域名整理当前打开的标签页，支持跳转、去重、固定常用页面和找回最近浏览过的页面。',
    detail:
      'PageNest 是一个 Chrome 新标签页扩展，用来把杂乱的浏览器标签页整理成一个更清爽的工作区。',
    githubUrl: 'https://github.com/Avachen024/pagenest-extension',
    role: ['Product Design', 'Interaction Design', 'Frontend Development', 'Content / Copy'],
    stack: ['Chrome Extension', 'Manifest V3', 'HTML', 'CSS', 'JavaScript', 'chrome.tabs', 'chrome.storage'],
    techTags: ['Chrome Extension', 'JavaScript', 'HTML', 'CSS', 'chrome.tabs', 'chrome.storage'],
    overview: [
      'PageNest 是一个 Chrome 新标签页扩展，用来把杂乱的浏览器标签页整理成一个更清爽的工作区。',
      '它会自动按照网站域名分组当前打开的标签页，让你一眼看清自己正在浏览哪些网站、每个网站打开了多少页面，并且可以快速跳转、关闭重复标签、固定常用页面，或者找回最近浏览过的页面。'
    ],
    problem: [
      '在资料检索、写作、学习或产品调研过程中，浏览器标签页很容易快速累积。默认标签栏在高标签数量下会逐渐失去可读性，页面查找、切换和清理都变得低效。',
      'PageNest 通过新标签页提供一个更清晰的浏览器工作空间，自动整理当前标签、保留常用入口，并帮助用户更轻量地管理临时浏览内容。'
    ],
    built: [
      '按网站域名自动整理当前打开的标签页',
      '显示当前共有多少个网站、多少个标签页',
      '支持快速跳转、关闭单个标签、清理重复标签',
      '支持固定常用网站，作为新标签页快捷入口',
      '本地记录最近浏览过的页面，方便之后重新打开',
      '替代 Chrome 默认新标签页，变成一个轻量的浏览器工作台'
    ],
    highlights: [
      '按网站域名自动整理当前打开的标签页',
      '显示当前共有多少个网站、多少个标签页',
      '支持快速跳转、关闭单个标签、清理重复标签',
      '支持固定常用网站，作为新标签页快捷入口',
      '本地记录最近浏览过的页面，方便之后重新打开',
      '替代 Chrome 默认新标签页，变成一个轻量的浏览器工作台'
    ],
    date: '2026.06',
    changelog: [{ date: '2026.06', text: '整理为 Chrome 新标签页扩展，并接入真实项目展示。' }],
    updates: [{ date: '2026.06', text: '整理为 Chrome 新标签页扩展，并接入真实项目展示。' }]
  }
];
