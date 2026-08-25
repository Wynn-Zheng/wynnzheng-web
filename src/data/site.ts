export const site = {
  name: '妄言工作室',
  nameEn: 'WynnZheng Studio',
  domain: 'web.wynnzheng.icu',
  url: 'https://web.wynnzheng.icu',
  tagline: '可信赖的网站与全栈交付，从方案到上线',
  description:
    '妄言工作室 · 网站定制、前后端开发与部署维护。合作范围清晰、节点可验收，作品在线可验，帮你把需求做成能长期使用的站点。',
  /** 微信 / 社交分享（标题 ≤36 字、摘要 ≤50 字更易出卡片） */
  share: {
    title: '妄言工作室 · 网站定制与全栈交付',
    description: '合作范围清晰、作品在线可验，按节点交付可长期维护的站点。',
    ogImage: '/og-share.jpg',
  },
  /** @deprecated 使用 share.ogImage；保留兼容 */
  ogImage: '/og-share.jpg',
  /** 首页首屏文案 */
  hero: {
    eyebrow: '网站定制 · 全栈交付',
    lead:
      '面向需要官网、业务系统或完整前后端交付的团队与个人。合作前先对齐页面结构与功能范围，按节点交付可上线、可持续维护的站点——下方案例均可在线访问验证。',
    panelLabel: '合作原则',
    panelPoints: [
      '先对齐结构与范围，再开始开发',
      '关键节点可预览、可验收',
      '代表作 wynnzheng.icu 在线可验',
    ],
  },
  /** 关于工作室 */
  about: {
    heading: '关于工作室',
    name: '妄言',
    role: '妄言工作室主理人',
    paragraphs: [
      '妄言工作室由个人主理，专注网站定制与全栈交付。从信息结构、界面实现到部署上线，尽量在开工前一次说清范围，交付时做到可访问、可验收。',
      '代表作包括自研全栈站 wynnzheng.icu（博客、云盘、管理后台）与本工作室官网，均可在线体验。技术栈以 TypeScript 为主，重视代码可维护与后续迭代。',
      '如果你有官网、业务站或轻量后台需求，欢迎通过页脚说明项目用途与期望时间，我会在工作日内回复并初步评估是否匹配。',
    ],
  },
  /** 联系方式；各平台二维码放在 public/contact/ 下 */
  contact: {
    email: 'wynnzheng@outlook.com',
    phone: '19500190712',
    social: [
      { id: 'wechat', label: '微信', qr: '/contact/wechat.png' },
      { id: 'qq', label: 'QQ', qr: '/contact/qq.png' },
      {
        id: 'douyin',
        label: '抖音',
        qr: '/contact/douyin.png',
        href: 'https://www.douyin.com/user/MS4wLjABAAAAcU-0foVzUABr4KiRyOyU1RGWAT6KxCcuet6gF5PtDPgmxz0uspfNtZ7usIBP6OEj',
      },
      {
        id: 'bilibili',
        label: 'B站',
        qr: '/contact/bilibili.png',
        href: 'https://space.bilibili.com/1574610792',
      },
      {
        id: 'github',
        label: 'GitHub',
        qr: '/contact/github.png',
        href: 'https://github.com/wynnzheng',
      },
    ],
  },
  /** 与主站 wynnzheng.icu 公示一致（同域名主体） */
  beian: {
    icp: '闽ICP备2026027678号',
    icpUrl: 'https://beian.miit.gov.cn/',
    police: '闽公网安备35030402009388号',
    policeUrl: 'https://beian.mps.gov.cn/#/query/webSearch?code=35030402009388',
  },
} as const;

export const services = [
  {
    title: '企业 / 工作室官网',
    desc: '把定位、服务、案例与联系路径一次呈现清楚。结构简洁、加载快，后续内容也好维护。',
  },
  {
    title: '业务站点与后台',
    desc: '登录、内容管理、文件与权限等模块按需配置，前后端一体规划与交付，避免接口与页面脱节。',
  },
  {
    title: '上线与维护',
    desc: '协助域名、HTTPS 与部署上线，交付简要运维说明；后续改版与小修可按约定继续支持。',
  },
] as const;

export const processSteps = [
  {
    title: '沟通需求',
    desc: '了解目标用户、核心功能、参考站点、预算与期望上线时间，确认项目是否匹配。',
  },
  {
    title: '方案与报价',
    desc: '输出页面结构、技术方案、交付节点与报价说明，双方书面确认后再开工。',
  },
  {
    title: '设计与开发',
    desc: '按里程碑推进，关键页面与功能可中途预览，需求变更及时同步评估。',
  },
  {
    title: '上线交付',
    desc: '完成部署、域名与 HTTPS 配置及基础验收，附简要使用说明，后续可按需维护。',
  },
] as const;

/** 合作说明：范围、周期与联系预期 */
export const cooperation = {
  intro:
    '适合个人品牌、小团队或轻量业务项目。合作前先明确「要展示什么、要实现什么」，再按范围报价与排期，避免做用不上的功能。',
  responseTime: '工作日一般 24～48 小时内回复；需求较复杂时会先确认范围，再安排详聊。',
  scopes: [
    {
      title: '展示型官网',
      desc: '服务介绍、案例展示、联系方式与基础 SEO，结构清晰、访问速度快。',
      timeline: '视内容量，常见约 1～2 周',
    },
    {
      title: '业务站 + 后台',
      desc: '含登录、内容管理、文件或权限等模块，按功能清单裁剪实现范围。',
      timeline: '按功能清单评估，通常 2～6 周',
    },
    {
      title: '上线与维护',
      desc: '域名解析、HTTPS、静态或服务器部署协助，小改动可按次或包月约定。',
      timeline: '上线通常 1～3 天；维护周期按约定',
    },
  ],
  notes: [
    '报价前会先确认范围与交付标准，不做「边做边猜」的模糊项目。',
    '交付包含可访问站点与基本说明文档；源码归属与部署方式在合同中明确。',
    '涉及保密或版权限制的项目，可仅内部交付，不对外公开展示为案例。',
  ],
  ctaLead: '已有大致想法？在页脚留下项目用途与期望时间，即可开始沟通。',
} as const;

/** 首页各区块标题与说明 */
export const sections = {
  about: { eyebrow: 'About', title: '关于工作室', lead: '' },
  services: {
    eyebrow: 'Services',
    title: '提供什么服务',
    lead: '按你的目标定范围，每一项都可以单独合作，也可以组合交付。',
  },
  works: {
    eyebrow: 'Work',
    title: '作品与案例',
    lead: '均为可在线访问的真实项目。建议先体验，再判断是否与你的需求匹配。',
  },
  process: {
    eyebrow: 'Process',
    title: '如何合作',
    lead: '每一步做什么、何时反馈，提前说清，减少来回确认。',
  },
  cooperation: {
    eyebrow: 'Scope',
    title: '合作范围',
    lead: '先对齐范围与周期，再报价排期，避免做用不上的功能。',
  },
  faq: {
    eyebrow: 'FAQ',
    title: '常见问题',
    lead: '合作前常被问到的问题，展开即可查看。',
  },
} as const;

/** 作品集详情页文案 */
export const portfolioMeta = {
  detailCta: '有类似需求？简要说明用途与时间安排，工作日 24～48 小时内回复。',
  detailNote: '以上价格为同类项目参考区间，最终报价以需求清单为准。',
  backToWorks: '返回作品列表',
} as const;

/** 首页常见问题（流程区下方折叠展示） */
export const faq = [
  {
    question: '你的项目主要是个人作品还是商业交付？',
    answer:
      '目前已有自研旗舰项目（wynnzheng.icu 全栈站）和本工作室官网等可在线访问的案例，用于展示真实交付能力。面向客户的商业项目会根据你的需求单独评估与开发。',
  },
  {
    question: '开发周期一般多久？',
    answer:
      '展示型官网常见约 1～2 周；含登录与后台的业务站通常 2～6 周。具体取决于功能范围与内容准备进度，沟通需求后会给出节点与排期。',
  },
  {
    question: '交付后出现问题怎么办？',
    answer:
      '上线后按合同约定提供维护支持。一般性问题在工作日 24～48 小时内回复；BUG 修复范围与长期维护方式会在合作前说明并写入合同。',
  },
  {
    question: '源码、域名和服务器归谁？',
    answer:
      '源码归属、部署方式以及服务器由哪方采购和管理，会在报价与合同中写清楚。常见做法是交付可运行站点与部署说明，具体权利按双方约定执行。',
  },
  {
    question: '报价是怎么计算的？',
    answer:
      '会先确认页面结构、功能清单与参考站点，再按工作范围分项报价。不做未确认范围的「先开工再说」；若需求较复杂，会先对齐范围再给出详细报价。',
  },
  {
    question: '联系前我需要准备什么？',
    answer:
      '项目用途、目标用户、必做功能、参考网站（如有）、期望上线时间与预算区间。有这些基本信息即可开始沟通，不必准备完整需求文档。',
  },
  {
    question: '可以先看作品，再决定是否联系吗？',
    answer:
      '可以，也建议这样做。首页「作品」区的案例均可在线访问，部分项目提供详情页说明适用场景与实现要点。觉得匹配再通过页脚联系即可。',
  },
] as const;
