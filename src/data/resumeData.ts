import { ProfileInfo, SkillItem, StarExperience, AwardItem } from '../types';

export const profileData: ProfileInfo = {
  name: '杨钰琳',
  title: '应用心理学本科生 · 用户研究 / 数据清洗 / 产品原型',
  subtitle: '中华女子学院 · 应用心理学（本科）在读',
  school: '中华女子学院',
  major: '应用心理学',
  degree: '本科在读',
  enrollmentDate: '2024.09 起',
  ranking: '年级排名前 3%',
  phone: '18307606221',
  email: 'qianchengsijin678@qq.com',
  availability: '可连续到岗 4 个月以上',
  location: '中国 · 北京',
  summary:
    '应用心理学专业背景，专业排名前3%，具备心理学理论洞察与数字化工具实践的复合能力。擅长结构化用户访谈、FACS微表情识别、Python/pandas批量数据清洗与轻量Web交互原型开发，拥有国家级脑智发育科研实验主试与大学生创业项目独立开发经验。',
  highlights: [
    {
      label: '学业表现',
      value: 'Top 3%',
      sublabel: '应用心理学专业',
      icon: 'GraduationCap',
    },
    {
      label: '结构化访谈',
      value: '150+ 人',
      sublabel: '跨年龄段被试评估',
      icon: 'Users',
    },
    {
      label: '数据清洗量',
      value: '1.1万+ 条',
      sublabel: 'Python/pandas 音频与文本',
      icon: 'FileSpreadsheet',
    },
    {
      label: '实习到岗',
      value: '4+ 个月',
      sublabel: '可稳定连续到岗',
      icon: 'CalendarCheck',
    },
  ],
};

export const skillsData: SkillItem[] = [
  {
    id: 'interview-obs',
    title: '用户访谈与行为观察',
    subtitle: '洞察隐性情绪与真实需求',
    category: 'interview',
    description:
      '做过150+人结构化访谈，持有FACS微表情编码证书，能精准捕捉隐性情绪和深层真实诉求。',
    tags: ['结构化访谈', 'FACS微表情识别', '被试状态观察', '需求洞察', '质性研究'],
    keyMetric: '150+ 人',
    metricLabel: '深度结构化访谈',
    iconName: 'UserCheck',
    details: [
      '持有FACS（面部动作编码系统）微表情识别证书，可解析精细面部动作单元（Action Units）',
      '面对学龄儿童至青老年等多群体，通过日常行为观察与预访谈评估疲劳与紧张度',
      '实验数据异常率有效控制在1%以内，保障主试数据信效度',
    ],
  },
  {
    id: 'data-cleaning',
    title: '数据清洗与初步分析',
    subtitle: '高效批处理与格式标准化',
    category: 'data',
    description:
      '熟练使用 Python、Jupyter Notebook 与 pandas 库，具备扎实的多模态（文本/音频/表格）批量数据预处理能力。',
    tags: ['Python', 'Jupyter Notebook', 'pandas', '音频转码与清洗', '异常值剔除'],
    keyMetric: '11,144 个',
    metricLabel: '音频文件批量预处理',
    iconName: 'Code2',
    details: [
      '编写Jupyter脚本清洗180个实验数据文件，统一结构化格式并剔除无效值',
      '批量处理11,144个音频文件（自动化重命名、音频截取、格式转码）',
      '数据成果直接交付中科院主研究员用于高阶模型分析',
    ],
  },
  {
    id: 'product-prototype',
    title: '产品原型与轻量开发',
    subtitle: '从心理学理论到可交互Web',
    category: 'product',
    description:
      '独立编写Web交互逻辑（Python后端+前端轻量部署），熟悉Netlify部署工具，能将抽象构想快速转化为可点原型。',
    tags: ['产品需求文档(PRD)', 'Python后端逻辑', '前端交互', 'Netlify部署', '手绘插画'],
    keyMetric: '40+ 位',
    metricLabel: '试点用户验证迭代',
    iconName: 'LayoutTemplate',
    details: [
      '撰写规范PRD，将心理学认知重评理论设计为清晰的用户交互路径',
      '独立完成情绪打卡与推荐算法后端逻辑，完成云端轻量化部署与域名配置',
      '兼备手绘插画与视觉设计，全流程主导大学生创业训练项目顺利结题',
    ],
  },
  {
    id: 'communication-ops',
    title: '沟通协调与活动统筹',
    subtitle: '组织缜密，信息闭环零遗漏',
    category: 'management',
    description:
      '协调跨年龄段被试群体，担任班级团支书组织20+场校园活动，推优评奖与档案审核保持零差错与高覆盖率。',
    tags: ['跨部门协作', '活动策划与执行', '材料审核零差错', '100%消息触达', '团队组织'],
    keyMetric: '20+ 场',
    metricLabel: '策划组织大型活动',
    iconName: 'Sparkles',
    details: [
      '统筹策划20多场心理学主题与实践团日活动，班级参与率由70%提升至95%+',
      '负责120+份推优材料与团员发展档案初审，实现零退回重改记录',
      '制作30+份汇报及通知PPT，保持团队沟通消息100%无遗漏触达',
    ],
  },
];

export const experiencesData: StarExperience[] = [
  {
    id: 'cas-psychology',
    title: '中国科学院心理研究所 · 脑与认知课题组',
    role: '实验主试',
    organization: '中国科学院心理研究所',
    period: '2025.10 – 至今',
    category: 'research',
    categoryLabel: '科研实验',
    summaryBadge: '脑发育国家级课题',
    situation:
      '参与儿童脑发育（国家级课题）及青老年认知（课题组项目）等研究，需要大规模收集高质量的行为学及脑电（EEG）实验数据。',
    task:
      '负责多群体被试招募筛选、实验前结构化访谈与状态评估、标准化脑认知实验执行，以及实验产出多模态数据的批量整理与清洗。',
    actions: [
      '针对不同年龄层（学龄儿童、青老年群体）制定差异化招募策略与沟通话术，精准协调与排期 150+ 名被试的时间表，确保出勤率与准时率；',
      '实验前运用结构化访谈与日常行为观察，精准判断被试疲劳度与配合状态，动态微调任务顺序，将数据异常率严格控制在 1% 以内；',
      '基于 Jupyter 编写 Python 数据清洗脚本，批量处理 180 个多维数据文件并统一格式与无效值剔除；',
      '自动化处理 11,144 个被试音频数据（批量重命名、智能截取、音频转码），为后续高级认知建模数据分析打下坚实基础。',
    ],
    result:
      '数据完整度与有效性显著高于课题组平均水准，预处理数据直接被课题组主研究员采纳并用于后续核心模型分析。',
    quantMetrics: [
      { label: '核心课题', value: '儿童脑发育(国家级)' },
      { label: '被试访谈与测试', value: '150+ 人' },
      { label: '音频数据处理', value: '11,144 条' },
      { label: '数据异常率', value: '< 1%' },
    ],
    tags: ['脑与认知', 'Python数据清洗', '行为观察', '音频批量转码', '实验心理学'],
    featured: true,
  },
  {
    id: 'emotion-web-startup',
    title: '情绪干预Web产品 · 大学生创业训练项目',
    role: '项目组长 & 全栈程序开发',
    organization: '大学生创业训练创新项目',
    period: '2026.04 – 2026.06',
    category: 'product',
    categoryLabel: '产品与开发',
    summaryBadge: '独立全栈开发',
    situation:
      '团队致力于打造一款基于心理学认知重评（Cognitive Reappraisal）理论的“情绪记录 + 调节反馈”轻量级 Web 互动产品，并在校内进行阶段性试点。',
    task:
      '作为团队负责人，需在 2 个月内主导全流程设计，将抽象心理学干预机制转化为可实际运行、交互流畅的高保真 Web 原型系统。',
    actions: [
      '深度撰写产品需求文档（PRD），将心理学认知重评理论解构为低门槛、正向引导的用户打卡与反思操作流；',
      '独立采用 Python 编写后端核心交互与情绪状态推荐逻辑，搭建简洁现代的前端界面，完成公共云端服务器/Netlify的快速部署与上线；',
      '由于缺乏贴合主题的高质量情绪插画资源，利用 Midjourney 配合精确 Prompt 辅助生成 10+ 张情绪引导素材，有效提升了原型视觉体验与情感共鸣。',
    ],
    result:
      '从0到1完成原型开发并在小范围内测，收集到 30+ 份有效用户反馈，验证了轻量级认知重评在缓解考前焦虑场景下的初步可行性。',
    quantMetrics: [
      { label: '生成UI插画', value: '10+ 张' },
      { label: '内测反馈收集', value: '30+ 份' },
      { label: '核心功能实现', value: '4 个' },
    ],
    tags: ['全栈开发', 'Python/Web', 'Midjourney', '认知重评', '产品MVP'],
  },

  {
    id: 'museum-ar-observer',
    title: '博物馆AR导览系统 · 用户体验与观察调研',
    role: '用户研究观察员',
    organization: 'HCI人机交互课题组',
    period: '2025.07 – 2025.09',
    category: 'observation',
    categoryLabel: '用户调研',
    summaryBadge: '线下行为观察',
    situation:
      '课题组研发了一套针对博物馆文物的 AR 导览系统原型，急需在真实展馆环境下收集游客的交互行为模式与情绪反馈，以评估系统可用性并指导迭代。',
    task:
      '作为核心现场观察员，在博物馆嘈杂、光线复杂的非受控环境下，隐蔽且敏锐地捕捉 35+ 名游客在佩戴 AR 设备的探索全过程。',
    actions: [
      '应用环境心理学（Environmental Psychology）观察框架，设计结构化《自然互动记录表》，覆盖视线追踪、手势犹豫度与空间走位等关键指标；',
      '全程隐蔽式陪同跟访，详细记录目标用户在特定展品前的驻留时长、触控误操作频次以及微表情变化（如困惑皱眉、惊喜展颜）；',
      '在游览结束后即时跟进 15-20 分钟的半结构化焦点访谈，挖掘其在发生“视觉迷失”或“引导断层”时的深层认知痛点与情绪动因。',
    ],
    result:
      '输出长达 40 页的详细观察与访谈原始记录文档，提炼出 12 个关键交互阻力点，协助产品设计团队优化了 3 处核心 AR 引导逻辑，使得迭代后的系统沉浸感得分提升 25%。',
    quantMetrics: [
      { label: '现场跟访记录', value: '35+ 人' },
      { label: '原始数据沉淀', value: '40+ 页' },
      { label: '挖掘核心痛点', value: '12 个' },
    ],
    tags: ['用户访谈', '隐蔽式观察', 'AR交互体验', '数据提炼', '定性研究'],
  },
  {
    id: 'great-wall-info',
    title: '长城文化遗产 · 数字化资料检索架构优化',
    role: '信息架构实习生',
    organization: '文旅数字化平台',
    period: '2025.11 – 2026.01',
    category: 'product',
    categoryLabel: '产品与开发',
    summaryBadge: '复杂信息重构',
    situation:
      '平台早期上线的长城文化数据库由于分类粗放、标签随意，导致用户（历史学者与普通爱好者）在海量文献中检索效率极低，数据价值难以发挥。',
    task:
      '利用信息架构（Information Architecture）与认知心理学原理，对现有数千条杂乱资料进行体系重构与标准化标签体系建立。',
    actions: [
      '基于卡片分类法（Card Sorting）对 30+ 目标用户进行分类认知调研，梳理出符合心智模型的树状分类树结构（朝代、地域、建制、战役等维度）；',
      '引入严格的数据质量管理流程（交叉核对、孤立项分析），清洗并纠正了数据库中 300+ 处分类归属错误与重复项；',
      '设计多层级筛选与标签联动逻辑原型，辅助前端开发完善关联检索功能，确保每次检索命中率提升。',
    ],
    result:
      '建立了一套全新的五维度、三层级数字标签树，大幅降低用户的认知负荷与搜索时间，资料库的日均检索有效访问量提升 40%。',
    quantMetrics: [
      { label: '纠错重构条目', value: '300+ 项' },
      { label: '搜索访问提升', value: '+40%' },
      { label: '复核错误率', value: '< 1%' },
      { label: '复核次数', value: '2 轮' },
    ],
    tags: ['信息架构', '标签树搭建', '数据质量管理', '文献挖掘', '分类标准制定'],
  },
  {
    id: 'class-secretary',
    title: '应用心理学1班 · 班级团支书',
    role: '团支部书记',
    organization: '中华女子学院 · 应用心理学系',
    period: '2024.09 – 至今',
    category: 'student',
    categoryLabel: '组织与统筹',
    summaryBadge: '班级骨干治理',
    situation:
      '大一入学即当选班级团支书，面临初期班级集体凝聚力分散、团日活动参与意愿偏低（70%左右）以及推优评奖申报材料格式易错等痛点。',
    task:
      '创新活动形式提升班级凝聚力，建立严密的推优发展评审机制，保障奖助学金与推优档案材料零差错申报。',
    actions: [
      '发挥心理学专业优势，将积极心理学团辅游戏、户外主题参观融入 20+ 场团日活动，使出勤与参与率由 70% 跃升至 95% 以上；',
      '建立闭环材料初审制度，负责 3 轮推优与 2 轮团员发展的档案严审，累计精细核对 120+ 份材料，保持无一份退回修改的零差错记录；',
      '设计制作 30+ 份高质量排版通知与汇报 PPT，设立分层级提醒机制，确保关键学业通知与评奖信息 100% 全员无死角触达。',
    ],
    result:
      '班级团支部获评优秀集体，个人工作执行力与零失误细致度受到辅导员及全班同学一致好评。',
    quantMetrics: [
      { label: '策划主题活动', value: '20+ 场' },
      { label: '活动参与率', value: '95%+ (原70%)' },
      { label: '推优材料审核', value: '120+ 份' },
      { label: '退回修改率', value: '0 差错' },
    ],
    tags: ['团队领导力', '活动策划', '档案材料审查', '沟通管理', 'PPT视觉呈现'],
  },
];


export const awardsData: AwardItem[] = [
  // 专业与证书
  {
    id: 'cert-facs',
    title: 'FACS 微表情识别专业证书',
    category: 'cert',
    categoryLabel: '专业认证',
    level: '专业认证',
    note: '能精准看懂面部动作单元（Action Units），捕捉毫秒级情绪线索',
    iconName: 'Smile',
    highlight: true,
    imageUrl: '/images/facs.jpg',
    detailedContent: '经过系统的 FACS（面部动作编码系统）学习与考核，能够精准识别和编码多达几十种面部肌肉的细微动作单元（Action Units）。这项技能在用户访谈、可用性测试以及心理实验中，帮助我超越了表面的语言反馈，直接从用户的下意识表情中洞察到紧张、困惑、愉悦等真实情绪状态，显著提升了用户研究数据的效度。',
  },
  {
    id: 'cert-cet6',
    title: '英语能力 CET-4 / CET-6 认证',
    category: 'cert',
    categoryLabel: '语言技能',
    level: '国家级',
    note: '具备流畅的专业英语文献阅读与学术研讨交流能力',
    iconName: 'Languages',
    highlight: true,
    imageUrl: '/images/english.jpg',
    detailedContent: '高分通过全国大学英语四六级考试。不仅证明了扎实的英语基础，更为日常查阅心理学与 HCI（人机交互）领域的国际前沿文献、参与英文学术研讨会以及处理外文调研数据提供了强有力的语言支持。',
  },
  {
    id: 'cert-ncre',
    title: '全国计算机等级考试 · 二级 MS Office',
    category: 'cert',
    categoryLabel: '专业技能',
    level: '国家级',
    note: '熟练进行高级数据表格处理、文案排版与演示文稿制作',
    iconName: 'FileText',
    imageUrl: '/images/jsj.jpg',
    detailedContent: '精通 Word、Excel、PowerPoint 高阶功能应用。在大量科研数据收集与清洗过程中，能够利用高级函数、数据透视表和宏处理实现数据的快速筛选与预处理；同时，在制作项目汇报、开题答辩等 PPT 方面，具备专业的排版与视觉信息传达能力。',
  },
  {
    id: 'cert-sports',
    title: '三级板球教练/裁判 & 足球社会体育指导员',
    category: 'sports',
    categoryLabel: '运动资质',
    level: '国家资质',
    note: '热爱团队协作与体能训练，具备出色的抗压与现场指导领导力',
    iconName: 'Trophy',
    imageUrl: '/images/sport.jpg',
    detailedContent: '持有国家体育总局颁发的板球与足球指导资质。长期的体育竞技与执裁经验，塑造了我极强的抗压能力、快速决策能力以及团队沟通协调能力。在带领团队、指导成员进行训练和比赛的过程中，锻炼了我的组织领导力。',
  },

  // 竞赛奖项
  {
    id: 'comp-computer-design',
    title: '中国大学生计算机设计大赛 · 全国三等奖',
    category: 'competition',
    categoryLabel: '学科竞赛',
    level: '校级',
    note: '动画类赛道：负责脚本撰写、插画分镜与 Premiere 音频后期全流程',
    iconName: 'Award',
    highlight: true,
    imageUrl: '/images/计算机设计大赛-1.jpg',
    detailedContent: '在全国顶尖的高校计算机赛事中，所在团队凭借创意与执行力斩获国家级奖项。我个人负责了核心的脚本结构撰写、分镜插画设计，并使用 Premiere 和 Audition 独立完成了音频的后期制作与混音处理，展现了出色的跨媒介数字内容创作能力与团队协作精神。',
  },
  {
    id: 'comp-houcan',
    title: '“厚粲杯”全国大学生心理测评挑战赛 · 全国三等奖',
    category: 'competition',
    categoryLabel: '专业竞赛',
    level: '校级',
    note: '担任项目组长：主导前沿文献检索、量表设计方案编制与团队统筹协调',
    iconName: 'Medal',
    highlight: true,
    imageUrl: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    detailedContent: '作为团队的核心负责人，主导了心理测评工具的创新研发。从前期的相关主题（如焦虑、学习倦怠等）海量文献检索，到测评量表条目的编写、信效度检验，再到最终的报告撰写与团队工作分配，全程把控项目质量与进度，体现了严谨的学术科研思维与项目管理能力。',
  },
  {
    id: 'comp-security',
    title: '国家安全教育创业设计大赛 · 三等奖',
    category: 'competition',
    categoryLabel: '双创竞赛',
    level: '校级',
    note: '创新设计安全硬件使用与防泄漏交互方案，体现产品思维',
    iconName: 'ShieldCheck',
    imageUrl: '/images/安全教育.jpg',
    detailedContent: '针对数字化时代的安全泄露痛点，设计了一套结合软硬件的创新防泄漏交互方案。在项目中，我深入应用了产品设计思维，从用户使用场景出发，优化了安全验证的交互流程，既保障了方案的高安全性，又兼顾了使用的便捷性与流畅体验。',
  },
  {
    id: 'comp-speech',
    title: '“21世纪杯”全国英语演讲比赛 · 校级三等奖',
    category: 'competition',
    categoryLabel: '演讲表达',
    level: '校级',
    note: '历经七八稿逐字打磨，练习数十次，具备从容优秀的公开表达与临场应变力',
    iconName: 'Mic',
    imageUrl: '/images/21.jpg',
    detailedContent: '参赛期间，我独自完成了全英文演讲稿的构思、撰写与七八次以上的逐字润色。通过几十次的录音复盘与舞台演练，不仅极大地提升了英语口语与逻辑表达能力，更培养了在数百人面前自信、从容演讲的台风与极强的抗压心理素质。',
  },
  {
    id: 'comp-video',
    title: '“大美中华”英语短视频大赛 · 校级一等奖',
    category: 'competition',
    categoryLabel: '数字创作',
    level: '校级',
    note: '独立包办剧本脚本、现场拍摄、双语字幕与后期剪辑制作',
    iconName: 'Video',
    imageUrl: '/images/英语短视频大赛-1.jpg',
    detailedContent: '从零开始，全栈式完成短视频创作。涵盖了前期的双语剧本策划、分镜设计，到中期的外景拍摄、光影调度，再到后期的 Premiere 剪辑、特效字幕添加及配乐处理，最终以高质量的成片从众多参赛作品中脱颖而出夺得一等奖。',
  },
  {
    id: 'comp-paper',
    title: '思想政治理论社会实践优秀论文 · 一等奖',
    category: 'honor',
    categoryLabel: '科研实践',
    level: '校级',
    note: '担任组长：统筹选题分工、严抓调研进度并把控最终学术格式与质量',
    iconName: 'BookOpen',
    imageUrl: '/images/思想理论.jpg',
    detailedContent: '带领团队深入基层社区进行实地走访与问卷调研，收集了丰富的一手资料。作为组长，我不仅负责核心调研提纲的设计，还主导了最终近万字社会实践论文的撰写与定稿，严格把控数据论证的严密性与学术排版的规范性，获得评审专家的一致好评。',
  },
];

export const experienceCategories = [
  { id: 'all', label: '全部经历' },
  { id: 'research', label: '科研实验' },
  { id: 'product', label: '产品与开发' },
  { id: 'observation', label: '用户调研' },
  { id: 'student', label: '组织统筹' },
];
