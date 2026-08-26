export const site = {
  name: '妄言工作室',
  nameEn: 'WynnZheng Studio',
  domain: 'web.wynnzheng.icu',
  url: 'https://web.wynnzheng.icu',
  tagline: '可信赖的网站与全栈交付，从方案到上线',
  description:
    '妄言工作室 · 网站定制、前后端开发与部署维护。按节点交付，作品可在线体验。',
  /** 微信 / 社交分享（标题 ≤36 字、摘要 ≤50 字更易出卡片） */
  share: {
    title: '妄言工作室 · 网站定制与全栈交付',
    description: '官网与业务站定制，范围清晰、按节点交付，作品可在线体验。',
    ogImage: '/og-share.jpg',
  },
  /** 首页首屏文案 */
  hero: {
    eyebrow: '网站定制 · 全栈交付',
    lead:
      '面向需要官网、业务站或轻量后台的团队与个人。一人对接，按节点验收上线，交付可长期维护的站点。',
    /** Hero 代表作品卡标签 */
    featuredLabel: '代表作品',
  },
  /** 关于工作室 */
  about: {
    name: '妄言',
    role: '全栈独立开发 · 妄言工作室',
    paragraphs: [
      '妄言工作室由个人主理，面向需要官网、业务站或轻量后台的团队与个人。从页面结构到部署上线一人跟进，沟通路径简单，不用对接多方。',
      '习惯先把需求拆成可执行的里程碑，关键节点可以预览、可以验收，减少「做到一半才发现方向不对」的情况。',
      '作品区的两套自研案例均可在线体验，可先试用再判断。有大致想法时，留下项目用途与期望时间即可，工作日会回复并一起评估是否合适。',
    ],
    principlesLabel: '合作原则',
    principles: [
      '先对齐结构与范围，再开始开发',
      '关键节点可预览、可验收',
      '交付含部署说明，便于后续维护',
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
        href: 'https://github.com/Wynn-Zheng',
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
    desc: '登录、内容管理、文件与权限等按需配置，前台和后台一起规划，避免改一处要动多处。',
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
    '适合个人品牌、小团队或轻量业务项目。先明确「要展示什么、要实现什么」，再报价与排期。',
  responseTime: '工作日一般 24～48 小时内回复；需求较复杂时会先安排详聊。',
  scopes: [
    {
      title: '展示型官网',
      desc: '服务介绍、案例展示、联系方式与基础 SEO。可套模板、主要换内容：约 ¥300～2,000；需定制版式、动效或额外功能：约 ¥2,000～5,000+，按清单评估。',
      timeline: '视内容量，常见约 1～2 周',
    },
    {
      title: '业务站 + 后台',
      desc: '含登录、内容管理、文件或权限等模块，按功能清单裁剪实现范围，按模块分项报价。',
      timeline: '按功能清单评估，通常 2～6 周',
    },
    {
      title: '上线与维护',
      desc: '域名解析、HTTPS、静态或服务器部署协助，小改动可按次或包月约定。',
      timeline: '上线通常 1～3 天；维护周期按约定',
    },
  ],
  notes: [
    '报价前会确认交付标准，不做「边做边猜」的模糊项目。',
    '交付包含可访问站点与基本说明文档；源码归属与部署方式在合同中明确。',
    '涉及保密或版权限制的项目，可仅内部交付，不对外公开展示为案例。',
  ],
  ctaLead: '已有大致想法？在页脚留下项目用途与期望时间，即可开始沟通。',
} as const;

/** 首页各区块标题与说明 */
export const sections = {
  about: { eyebrow: '关于', title: '关于工作室' },
  services: {
    eyebrow: '服务',
    title: '提供什么服务',
    lead: '按你的目标定范围，每一项都可以单独合作，也可以组合交付。',
  },
  works: {
    eyebrow: '作品',
    title: '作品与案例',
    lead: '现为两套可在线体验的自研案例，商业项目按你的需求单独开发。建议先点进去体验，再判断是否匹配。',
  },
  process: {
    eyebrow: '流程',
    title: '如何合作',
    lead: '每一步做什么、何时反馈，提前说清，减少来回确认。',
  },
  cooperation: {
    eyebrow: '合作',
    title: '合作范围',
    lead: '以下类型较匹配；若仅为设计稿落地，或需求尚未定型，建议先整理参考站与功能清单再联系。',
  },
  faq: {
    eyebrow: '问答',
    title: '常见问题',
    lead: '合作前常被问到的问题，展开即可查看。',
  },
} as const;

/** 作品集详情页文案 */
export const portfolioMeta = {
  detailCta: '有类似需求？简要说明用途与时间安排即可开始沟通。',
  detailNote: '上述为常见区间参考，不含域名与服务器等第三方费用；最终以需求清单为准，沟通后给出明细。',
  backToWorks: '返回作品',
} as const;

/** 首页常见问题（流程区下方折叠展示） */
export const faq = [
  {
    question: '目前有哪些可参考的案例？',
    answer:
      '目前有两套可在线体验的自研项目：个人全栈站（博客、云盘与后台）与本工作室官网（服务展示与作品详情）。短期内案例以自研为主；你的商业项目会按需求单独评估与开发，案例用于展示真实交付形态。',
  },
  {
    question: '开发周期一般多久？',
    answer:
      '展示型官网常见约 1～2 周；含登录与后台的业务站通常 2～6 周。具体取决于功能范围与内容准备进度，沟通需求后会给出节点与排期。',
  },
  {
    question: '交付后出现问题怎么办？',
    answer:
      '上线后按合同约定提供维护支持。BUG 修复范围与长期维护方式会在合作前说明并写入合同。',
  },
  {
    question: '源码、域名和服务器归谁？',
    answer:
      '源码归属、部署方式以及服务器由哪方采购和管理，会在报价与合同中写清楚。常见做法是交付可运行站点与部署说明，具体权利按双方约定执行。',
  },
  {
    question: '报价是怎么计算的？',
    answer:
      '展示型官网：结构可套模板、以换内容为主，参考淘宝/拼多多及云市场常见标价，约 ¥300～2,000；需定制版式、滚动动效或多页扩展，约 ¥2,000～5,000+，按页数与交互复杂度评估。全栈或含后台的业务站：按模块分项报价，例如用户登录、内容管理、文件存储、权限控制等，确认功能清单后给出明细。',
  },
  {
    question: '是否支持远程合作？',
    answer:
      '支持。沟通、预览与验收均可在线完成；上线与部署也可以远程协助，具体协作方式在开工前确认。',
  },
  {
    question: '联系前我需要准备什么？',
    answer:
      '项目用途、目标用户、必做功能、参考网站（如有）、期望上线时间与预算区间。有这些基本信息即可开始沟通，不必准备完整需求文档。',
  },
  {
    question: '可以先看作品，再决定是否联系吗？',
    answer:
      '可以，也建议这样做。首页「作品」区的案例均可在线访问，部分项目提供详情页说明适用场景与实现要点。觉得匹配再通过下方联系方式留言即可。',
  },
] as const;
