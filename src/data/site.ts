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
    desc: '把定位、服务、案例与联系路径一次呈现清楚。¥2,700 起，含响应式布局与上线部署。',
  },
  {
    title: '业务站点与后台',
    desc: '登录、内容管理、文件与权限等按需配置。¥4,200 起，先上核心功能，模块可分期叠加。',
  },
  {
    title: '上线与维护',
    desc: '协助域名、HTTPS 与部署上线。上线首月 Bug 免费修；长期维护 ¥1,100/年起。',
  },
] as const;

export const processSteps = [
  {
    title: '沟通需求',
    desc: '了解目标用户、核心功能、参考站点、预算与期望上线时间，确认项目是否匹配。',
  },
  {
    title: '方案与报价',
    desc: '输出页面结构、技术方案、交付节点与报价单，腾讯电子签确认后再开工。',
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
      desc: '服务介绍、案例展示、联系方式与基础 SEO。¥2,700 起（5～10 页）。需定制 UI、动效或完整内容后台时按档位升级，沟通需求后给报价单。',
      timeline: '常见 2～3 周',
    },
    {
      title: '业务站 + 后台',
      desc: '登录、权限、内容或文件管理等模块。¥4,200 起。功能可先裁剪、二期再扩展，按清单评估后报价。',
      timeline: '按清单评估，通常 4～6 周',
    },
    {
      title: '上线与维护',
      desc: '域名解析、HTTPS、部署协助。上线首月 Bug 免费修；年维护 ¥1,100 起，改版与小修可另议。',
      timeline: '上线通常 1～3 天',
    },
  ],
  notes: [
    '报价为一口价，确认需求清单后给出；可先上核心功能，二期再扩展。',
    '正式合作走腾讯电子签，按里程碑验收：签约 30% · 验收 50% · 上线 20%。',
    '首页设计稿确认后再开发；源码归属与交付方式在合同中写清。',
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
  detailNote: '所示为不开票结算起步价，不含域名与服务器；需发票时在沟通中说明，确认清单后给出正式报价单。',
  backToWorks: '返回作品',
} as const;

/** 首页常见问题（8 条） */
export const faq = [
  {
    question: '有哪些可参考的案例？',
    answer:
      '目前有两套可在线体验的自研项目：个人全栈站（博客、云盘与后台）与本工作室官网（服务展示与作品详情）。建议先点进作品区试用，觉得匹配再联系。',
  },
  {
    question: '报价怎么算？',
    answer:
      '默认按不开票结算价、一口价报价。展示型：基础 ¥2,700 · 进阶 ¥4,000 · 尊享 ¥5,500；全栈：基础 ¥4,200 · 进阶 ¥7,000 · 尊享 ¥10,800；定制 ¥200/小时。预算有限可先上基础档或分期做。需发票时在报价单单独列需开票价。确认清单后给正式报价单。',
  },
  {
    question: '开发周期多久？备案怎么处理？',
    answer:
      '展示型官网常见 2～3 周；含后台的业务站通常 4～6 周。ICP 备案由你自行提交，我提供指引；想先上线可选用香港/海外服务器。',
  },
  {
    question: '付款方式是怎样的？',
    answer:
      '正式合作走腾讯电子签。签约后付定金 30%，测试验收通过付 50%，正式上线后付尾款 20%。关键节点可预览、可验收。',
  },
  {
    question: '设计稿和修改怎么处理？',
    answer:
      '开发前先确认首页设计稿，方向锁定后再写代码。改字换图微调不限次数；改布局、色系、模块等大改含 2 次免费，超出按次另计。',
  },
  {
    question: '源码归谁？交付后能自己改吗？',
    answer:
      '尾款结清后交付完整源码，可自行修改、委托他人或迁移服务器。源码归属、域名与服务器由哪方采购，均在合同中写清。',
  },
  {
    question: '交付后出问题怎么办？',
    answer:
      '上线后首月免费修复程序 Bug。之后可选维护套餐：基础 ¥1,100/年 · 高级 ¥2,200/年，具体写入合同。',
  },
  {
    question: '怎么开始合作？',
    answer:
      '支持全程远程。联系前准备项目用途、必做功能、参考站（如有）、期望时间与预算区间即可。页脚留言或加微信，工作日一般 24～48 小时内回复。',
  },
] as const;
