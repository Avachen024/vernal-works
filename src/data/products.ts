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
  },
  {
    slug: 'voc-tag-reference-skill',
    title: 'VOC Tag Reference Skill',
    category: 'Skills',
    status: 'Shipped',
    summary: '将分散的用户反馈文本整理为 VOC 标签体系设计前的结构化参考报告。',
    description: '读取评论、工单或客服会话文本，输出词频、关键词、主题分布和代表性样本，辅助设计更可靠的 VOC 标签体系。',
    detail:
      'VOC Tag Reference Skill 是一个文本分析辅助工具，用来在生成标签体系前快速理解一批用户反馈数据的主要话题、常见表达和文本分布。',
    role: ['流程设计', '数据分析', 'Python 开发', 'Prompt 与 Skill 设计'],
    stack: ['Python', 'pandas', 'jieba', 'scikit-learn', 'TF-IDF', 'LDA 主题模型', 'Markdown 报告'],
    techTags: ['Python', 'VOC', 'Tagging', 'NLP', 'TF-IDF', 'LDA'],
    overview: '这是一个用于 VOC 标签体系设计前的数据分析 Skill。它将表格或 CSV 中的用户反馈文本整理为结构化分析报告，帮助先理解数据，再开始设计标签。',
    useCases: [
      '为评论、工单或客服会话建立 VOC 标签体系前',
      '面对大量用户反馈，不确定应从哪些问题开始分类',
      '需要了解高频问题、用户表达和主题分布',
      '为后续标签生成、映射和质检提供分析依据'
    ],
    problem: [
      '原始反馈数量多、表达杂，直接设计标签容易受少量样本或个人经验影响，导致标签覆盖不全、分类边界不清。',
      '这个 Skill 先整理文本中的主要问题、常见表达和潜在主题，让标签设计建立在真实数据之上。'
    ],
    built: [
      '读取并检查反馈文本',
      '统计文本数量、长度分布和基础数据情况',
      '提取高频词、常见词组和关键词',
      '识别主要反馈主题，并保留代表性样本',
      '生成 Markdown 分析报告'
    ],
    highlights: [
      '数据概况',
      '高频词与常见词组',
      '关键词',
      '主题分布',
      '代表性用户反馈',
      '标签体系设计参考报告'
    ],
    methodUrl: '/products/voc-tag-reference-skill/method',
    methodology: [
      {
        number: '01',
        title: '从数据开始，而不是从标签开始',
        description: '先把评论、工单或会话文本变成可读的信号，再决定标签应该覆盖什么。',
        points: ['识别高频表达、关键词与主题分布', '保留代表性文本，校验结论是否贴近真实表达']
      },
      {
        number: '02',
        title: '按业务问题分流',
        description: '不同问题需要不同标签体系，而不是把所有反馈塞进同一套分类。',
        points: ['产品与服务：定位属性、体验与服务问题', '人群与场景：识别谁在什么情境下使用', '退款原因：从责任归属和根因组织问题']
      },
      {
        number: '03',
        title: '让标签可执行、有边界',
        description: '标签框架要能支撑实际标注与后续判断，而不是只看起来完整。',
        points: ['有数据时用数据分布校准粒度；无数据时使用行业经验', '明确层级、定义和示例，避免同义重复与边界模糊']
      },
      {
        number: '04',
        title: '用质量检查形成闭环',
        description: '生成不是终点；检查和迭代才让标签体系可以长期使用。',
        points: ['检查遗漏、重复、归类合理性与命名规范', '根据检查结果修订，再回到业务场景验证']
      }
    ],
    links: [{ label: '下载 Skill', href: '/skills/voc-tag-reference-skill/voc-tag-reference-skill.zip' }],
    date: '2025',
    changelog: [{ date: '2025', text: '沉淀为 VOC 标签体系生成前的文本分析辅助流程。' }],
    updates: [{ date: '2025', text: '沉淀为 VOC 标签体系生成前的文本分析辅助流程。' }]
  },
  {
    slug: 'customer-voice-analyzer',
    title: 'Customer Voice Analyzer',
    category: 'Skills',
    status: 'Shipped',
    summary: '一个把用户评论整理成产品优化和增长动作的分析 Skill。',
    description: '面向 Amazon 评论和用户反馈，帮助判断该修什么、该做什么，以及哪些卖点适合进入 listing 或广告文案。',
    detail:
      'Customer Voice Analyzer 用来把分散的用户评论整理成可执行的产品和增长判断，避免只看高频词或星级就下结论。',
    role: ['Skill Design', 'VOC Analysis', 'Product Strategy', 'Growth Research'],
    stack: ['Skill Workflow', 'VOC Coding', 'Semantic Analysis', 'Priority Scoring', 'Markdown'],
    techTags: ['VOC', 'Amazon Reviews', 'Product Research', 'Skill', 'Growth'],
    overview: [
      'Customer Voice Analyzer 是一个面向评论分析的 Skill，用来把原始用户反馈转成更清楚的产品动作和文案方向。',
      '它会先明确分析目标，再按样本、语义编码、质量检查和优先级排序推进，最后输出产品优化建议、卖点方向和验证计划。'
    ],
    problem: [
      '评论数据很容易被单一指标带偏。只看星级、只看词频，或者只挑几条印象深的评论，都可能让结论变得片面。',
      '这个 Skill 把评论拆成更细的语义发现，并区分缺陷、功能诉求、正向亮点和购买动机，让产品判断更容易追溯到证据。'
    ],
    built: [
      '定义分析目标、样本范围、时间窗口和成功指标',
      '按变体、时间和语义倾向整理评论样本',
      '从用户人群、使用场景、正向亮点、负向痛点、未满足期待和购买动机六个维度编码',
      '区分评论覆盖数和问题提及数，避免把复杂评论粗暴归成一个标签',
      '用频率、严重程度和业务影响计算优先级',
      '输出产品动作、文案测试方向和后续验证计划'
    ],
    highlights: [
      '把评论分析从“总结观点”推进到“辅助决策”',
      '同时支持产品改进和营销文案判断',
      '保留证据、样本缺口和推断边界',
      '适合做产品调研、竞品研究和评论复盘'
    ],
    links: [
      { label: 'Download', href: '/skills/customer-voice-analyzer/customer-voice-analyzer.zip' },
      { label: 'View Source', href: '/skills/customer-voice-analyzer/SKILL.md' },
      { label: 'Use Guide', href: '/skills/customer-voice-analyzer/USAGE.md' }
    ],
    learnings: [
      '评论分析的重点不是把文本变成很多标签，而是让标签能支持后续的产品取舍。',
      '当评分和文本语义冲突时，语义内容通常比星级更适合作为问题判断依据。'
    ],
    date: '2025',
    changelog: [{ date: '2025', text: '整理为可复用的评论分析 Skill。' }],
    updates: [{ date: '2025', text: '整理为可复用的评论分析 Skill。' }]
  },
  {
    slug: 'dimensioned-tag-clustering-analysis',
    title: 'Dimensioned Tag Clustering Analysis',
    category: 'Skills',
    status: 'Shipped',
    summary: '一个把混乱 VOC 标签按人群、场景、功能诉求和购买对象重新整理的分析 Skill。',
    description: '用于处理同义词分散、维度混杂的 VOC 标签结果，把原始文本或标签整理成更可解释的四维答案。',
    detail:
      'Dimensioned Tag Clustering Analysis 是一个分维度标签重组 Skill，用来让 VOC 分析结果从混在一起的标签列表变成清楚的业务答案。',
    role: ['Skill Design', 'VOC Taxonomy', 'Prompt Design', 'Research Synthesis'],
    stack: ['Skill Workflow', 'Tag Clustering', 'Semantic Normalization', 'Evidence Review', 'Markdown'],
    techTags: ['VOC', 'Tag Clustering', 'Taxonomy', 'Skill', 'Research'],
    overview: [
      '这个 Skill 面向 VOC 标签结果已经变得混乱的场景。它先把内容拆成语义原子，再判断所属维度，最后只在同一维度内做归并。',
      '输出结果聚焦四类问题：是什么人、在什么场景、想要什么功能、购买或使用对象是谁。'
    ],
    problem: [
      '很多 VOC 标签看起来很多，但真正使用时会发现同义词被拆散，不同维度又混在一起，最后很难回答具体业务问题。',
      '这个 Skill 的目标是先把维度分清楚，再做归并和统计，让结果更容易解释，也更容易追溯到证据。'
    ],
    built: [
      '支持从原始文本或原始标签开始分析',
      '把复合表达拆成更小的语义原子',
      '按人群、场景、功能诉求、购买/决策对象四个维度归类',
      '在维度内合并同义标签，避免跨维度混并',
      '为每个上榜结果保留占比和证据短句',
      '在样本不足或信号不稳时降级输出趋势结论'
    ],
    highlights: [
      '解决同义标签分散和维度混杂问题',
      '固定四维结构，便于快速读懂 VOC 结果',
      '每个结论都要求有证据支撑',
      '适合 ToC 场景下的评论、反馈和用户研究分析'
    ],
    links: [
      {
        label: 'Download',
        href: '/skills/dimensioned-tag-clustering-analysis/dimensioned-tag-clustering-analysis.zip'
      },
      { label: 'View Source', href: '/skills/dimensioned-tag-clustering-analysis/SKILL.md' },
      { label: 'Use Guide', href: '/skills/dimensioned-tag-clustering-analysis/USAGE.md' }
    ],
    learnings: [
      '标签质量不只取决于命名，还取决于维度边界是否清楚。',
      '先分维度再聚类，比把所有标签直接丢进一个池子里合并更稳定。'
    ],
    date: '2025',
    changelog: [{ date: '2025', text: '整理为分维度标签聚类分析 Skill。' }],
    updates: [{ date: '2025', text: '整理为分维度标签聚类分析 Skill。' }]
  }
];
