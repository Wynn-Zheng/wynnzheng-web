export const site = {
  name: '妄言工作室',
  nameEn: 'WynnZheng Studio',
  domain: 'web.wynnzheng.icu',
  url: 'https://web.wynnzheng.icu',
  tagline: '为业务定制可信赖的网站与全栈交付',
  description:
    '妄言工作室提供网站定制、前后端开发与上线维护。结构清晰、交付可预期，帮你把想法做成能用的站点。',
  /** 微信 / 社交分享预览图，建议 1200×630，路径相对 public/ */
  ogImage: '/og-image.png',
  /** 关于工作室；正文占位，可按实际情况修改 */
  about: {
    heading: '关于',
    name: '妄言',
    role: '妄言工作室主理人',
    paragraphs: [
      '妄言工作室由个人主理，专注网站定制与全栈交付。从页面结构、前后端到上线部署，尽量一次说清楚、做到可验收。',
      '代表作包括自研全栈站 wynnzheng.icu（博客、云盘、后台）以及本工作室官网。代码以 TypeScript 为主，重视可维护与后续迭代。',
      '若你有官网、业务站或小型后台需求，欢迎通过页脚联系方式说明大致用途与时间要求。',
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
    desc: '定位清晰的介绍站：服务、案例与联系路径一次说清，加载快、好维护。',
  },
  {
    title: '业务站点与后台',
    desc: '登录、内容管理、文件与权限等可按需求裁剪，前后端一体交付。',
  },
  {
    title: '上线与维护',
    desc: '域名、HTTPS、部署与基础运维协助，上线后仍可迭代改版。',
  },
] as const;

export const processSteps = [
  { title: '沟通需求', desc: '弄清目标用户、必做功能、参考站点与预算节奏。' },
  { title: '方案与报价', desc: '页面结构、技术选型、交付节点与报价书面对齐后再开工。' },
  { title: '设计与开发', desc: '按里程碑推进，关键页面与功能可预览，改动及时同步。' },
  { title: '上线交付', desc: '部署、域名与 HTTPS、基础验收；附简要说明，后续可继续维护。' },
] as const;

/** 合作说明：范围、周期与联系预期 */
export const cooperation = {
  intro:
    '适合个人品牌、小团队或轻量业务：先把「要展示什么、要做什么」对齐，再按范围报价与排期，避免堆无用功能。',
  responseTime: '工作日一般 24～48 小时内回复；复杂需求会先确认范围再详聊。',
  scopes: [
    {
      title: '展示型官网',
      desc: '服务介绍、案例、联系方式，结构清晰、加载快。',
      timeline: '视内容量，常见约 1～2 周',
    },
    {
      title: '业务站 + 后台',
      desc: '登录、内容管理、文件或权限等，按需求裁剪模块。',
      timeline: '按功能清单评估，通常 2～6 周',
    },
    {
      title: '上线与维护',
      desc: '域名、HTTPS、静态/服务器部署协助，小改动可继续迭代。',
      timeline: '上线 1～3 天；维护按次或包月约定',
    },
  ],
  notes: [
    '报价前会先确认范围，不做「先开干再说」的模糊项目。',
    '交付物包含可访问站点与基本说明；源码与部署方式在合同中约定。',
    '比赛、作业类项目若涉及保密或版权，可仅内部交付、不对外展示案例。',
  ],
} as const;

/** 作品集详情页文案 */
export const portfolioMeta = {
  detailCta: '有类似需求？描述用途与时间，工作日 24～48h 内回复',
  backToWorks: '返回作品',
} as const;

/** 首页常见问题（流程区下方折叠展示） */
export const faq = [
  {
    question: '你的项目主要是个人项目还是商业项目？',
    answer:
      '目前已有自研旗舰项目（虚空终端全栈站）及工作室官网等可在线访问的作品，可直观展示交付能力。真实商业项目可根据你的需求定制开发。',
  },
  {
    question: '开发周期一般多久？',
    answer:
      '视项目复杂度而定：展示型官网常见约 1～2 周；含登录、后台的业务站通常 2～6 周。具体会在沟通需求后给出节点与排期。',
  },
  {
    question: '交付后有问题怎么办？',
    answer:
      '上线后会按合同约定提供维护支持；一般性问题在工作日 24～48 小时内回复。BUG 修复与长期维护范围可在合作前说明并在合同中约定。',
  },
  {
    question: '源码和服务器归谁？',
    answer:
      '源码归属、部署方式与服务器由谁采购/管理，会在报价与合同中写清楚。常见做法是交付可运行站点与说明，源码与部署权按双方约定执行。',
  },
  {
    question: '报价大概怎么算？',
    answer:
      '会先确认页面结构、功能清单与参考站点，再按范围分项报价。不做「先开干再说」的模糊项目；复杂需求会先对齐范围再详聊。',
  },
  {
    question: '合作前我需要提供什么？',
    answer:
      '项目用途、目标用户、必做功能、参考网站（如有）、期望上线时间与预算区间。有这些大致信息即可开始沟通，不必准备完整需求文档。',
  },
  {
    question: '可以先看作品再决定要不要联系吗？',
    answer:
      '可以。首页「作品」区有可在线访问的案例；虚空终端等项目也提供详情页说明能力与适用场景。觉得合适再通过页脚联系即可。',
  },
] as const;
