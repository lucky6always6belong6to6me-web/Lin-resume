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
    summaryBadge: '国家级纵向课题',
    situation:
      '参与儿童脑智发育、青老年认知等 3 项国家级纵向重大研究课题，需要大规模收集高质量的行为学及脑电（EEG）实验数据。',
    task:
      '负责多群体被试招募筛选、实验前结构化访谈与状态评估、标准化脑认知实验执行，以及实验产出多模态数据的批量整理与清洗。',
    actions: [
      '针对不同年龄层（学龄儿童、青老年群体）制定差异化招募策略与沟通话术，精准协调与排期 150+ 名被试的时间表，确保出勤率与准时率；',
      '实验前运用结构化访谈与微表情/日常行为观察，精准判断被试疲劳度与配合状态，动态微调任务顺序，将数据异常率严格控制在 1% 以内；',
      '基于 Jupyter 编写 Python 数据清洗脚本，批量处理 180 个多维数据文件并统一格式与无效值剔除；',
      '自动化处理 11,144 个被试音频数据（批量重命名、智能截取、音频转码），为后续高级认知建模打下坚实基础。',
    ],
    result:
      '数据完整度与有效性显著高于课题组平均水准，预处理数据直接被课题组主研究员采纳并用于后续核心模型分析。',
    quantMetrics: [
      { label: '纵向研究课题', value: '3 项国家级' },
      { label: '被试访谈与测试', value: '150+ 人' },
      { label: '音频数据处理', value: '11,144 条' },
      { label: '数据异常率', value: '< 1%' },
    ],
    tags: ['脑与认知', 'Python数据清洗', 'FACS状态评估', '音频批量转码', '实验心理学'],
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
      '由于缺乏贴合主题的素材，亲自手绘全套动物情绪治愈插画，提升视觉亲和力与用户留存体验；',
      '全程负责商业计划书与结题报告统稿，统筹各阶段里程碑交付。',
    ],
    result:
      '项目获评顺利结题；上线试运行期间吸引 40+ 位校内真实用户体验打卡，基于深度问卷回收完成一轮完整的交互体验敏捷迭代。',
    quantMetrics: [
      { label: '交付周期', value: '2 个月' },
      { label: '试点用户数', value: '40+ 人' },
      { label: '原创视觉插画', value: '全套手绘' },
      { label: '项目结果', value: '顺利结题' },
    ],
    tags: ['PRD撰写', 'Python后端', 'Web轻量部署', '认知重评', '用户体验设计'],
    featured: true,
  },
  {
    id: 'museum-ar-observer',
    title: '国家自然博物馆 · AR导览设备观察员',
    role: '设备观察员 & 体验分析员',
    organization: '国家自然博物馆',
    period: '2025.09 – 2025.10',
    category: 'observation',
    categoryLabel: '用户研究与调研',
    summaryBadge: '国庆万人客流实践',
    situation:
      '博物馆新上线沉浸式 AR 导览硬件设备，恰逢国庆超大客流高峰期，亟需在真实复杂场景中引导观众体验并多维度收集可用性问题。',
    task:
      '负责现场观众引导、操作答疑辅导、突发硬件故障处置，并同步开展全流程的用户体验观察与定量/定性反馈收集。',
    actions: [
      '7 天高强度轮班期间，累计引导服务 1,750+ 位跨年龄观众（涵盖学龄儿童、银发老人、外国游客等），敏捷解决设备佩戴不适、蓝牙断连与画面卡顿；',
      '制定高效率轻量记录表，实时捕捉用户困惑动作与报错频次，整理归纳成 500 份结构化用户反馈档案（按年龄画像、操作用时、高频误触归类）；',
      '结合人机交互人因工程学，提出 3 条关键改进建议（如触控按钮字号放大、交互语音播报降速、佩戴配重提示）。',
    ],
    result:
      '用户调研总结报告获得馆方设备技术组高度认可并直接采纳，核心建议在后续固件与软件更新版本中落地应用。',
    quantMetrics: [
      { label: '7天引导观众', value: '1,750+ 人' },
      { label: '结构化反馈报告', value: '500 份' },
      { label: '改进建议采纳', value: '3 条落地' },
      { label: '用户覆盖', value: '全年龄段' },
    ],
    tags: ['可用性测试', '现场行为观察', '人机交互', '跨人群调研', '结构化分析'],
  },
  {
    id: 'great-wall-info',
    title: '长城小站 · 信息架构优化助理',
    role: '信息架构优化助理（志愿服务）',
    organization: '长城小站（文化遗产保护智库）',
    period: '2025.03 – 2025.05',
    category: 'volunteer',
    categoryLabel: '信息架构与治理',
    summaryBadge: '文献体系重构',
    situation:
      '长城小站沉淀了海量历史文献与考察实录电子化档案，但早期标签系统混乱重叠，导致研究人员与公众检索效率低下。',
    task:
      '协助重构文献多维标签体系与分类目录，建立标准化索引流程，显著提高历史文献资产的查询检索速度。',
    actions: [
      '精读约 20 万字历史文献与田野调查记录，提炼高频实体与语义关键词，搭建三级树状分类层级标签体系；',
      '制定规范化录入操作手册（包含关键词提取规则、多义词消歧规范与冲突解决办法）；',
      '逐条对历史存量数据进行人工校正与双重复核，完成大规模存量档案的重新归类。',
    ],
    result:
      '系统整体文献检索效率提升约 30%，重新录入标注的数据错误率低于 1%（经两轮严谨复核确保零失误）。',
    quantMetrics: [
      { label: '文献精读体量', value: '20 万字' },
      { label: '检索效率提升', value: '~30%' },
      { label: '数据校核错误率', value: '< 1%' },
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
  },
  {
    id: 'cert-cet6',
    title: '英语能力 CET-4 / CET-6 认证',
    category: 'cert',
    categoryLabel: '语言技能',
    level: '国家级认证',
    note: '具备流畅的专业英语文献阅读与学术研讨交流能力',
    iconName: 'Languages',
    highlight: true,
  },
  {
    id: 'cert-ncre',
    title: '全国计算机等级考试 · 二级 MS Office',
    category: 'cert',
    categoryLabel: '专业技能',
    level: '国家级认证',
    note: '熟练进行高级数据表格处理、文案排版与演示文稿制作',
    iconName: 'FileText',
  },
  {
    id: 'cert-sports',
    title: '三级板球教练/裁判 & 足球社会体育指导员',
    category: 'sports',
    categoryLabel: '运动资质',
    level: '国家级资质',
    note: '热爱团队协作与体能训练，具备出色的抗压与现场指导领导力',
    iconName: 'Trophy',
  },

  // 竞赛奖项
  {
    id: 'comp-computer-design',
    title: '中国大学生计算机设计大赛 · 全国三等奖',
    category: 'competition',
    categoryLabel: '学科竞赛',
    level: '国家级',
    note: '动画类赛道：负责脚本撰写、插画分镜与 Premiere 音频后期全流程',
    iconName: 'Award',
    highlight: true,
  },
  {
    id: 'comp-houcan',
    title: '“厚粲杯”全国大学生心理测评挑战赛 · 全国三等奖',
    category: 'competition',
    categoryLabel: '专业竞赛',
    level: '国家级',
    note: '担任项目组长：主导前沿文献检索、量表设计方案编制与团队统筹协调',
    iconName: 'Medal',
    highlight: true,
  },
  {
    id: 'comp-security',
    title: '国家安全教育创业设计大赛 · 三等奖',
    category: 'competition',
    categoryLabel: '双创竞赛',
    level: '国家级/省部级',
    note: '创新设计安全硬件使用与防泄漏交互方案，体现产品思维',
    iconName: 'ShieldCheck',
  },
  {
    id: 'comp-speech',
    title: '“21世纪杯”全国英语演讲比赛 · 三等奖',
    category: 'competition',
    categoryLabel: '演讲表达',
    level: '权威赛事',
    note: '历经七八稿逐字打磨，练习数十次，具备从容优秀的公开表达与临场应变力',
    iconName: 'Mic',
  },
  {
    id: 'comp-video',
    title: '校级“大美中华”英语短视频大赛 · 一等奖',
    category: 'competition',
    categoryLabel: '数字创作',
    level: '校级一等奖',
    note: '独立包办剧本脚本、现场拍摄、双语字幕与后期剪辑制作',
    iconName: 'Video',
  },
  {
    id: 'comp-paper',
    title: '思想政治理论社会实践优秀论文 · 一等奖',
    category: 'honor',
    categoryLabel: '科研实践',
    level: '校级一等奖',
    note: '担任组长：统筹选题分工、严抓调研进度并把控最终学术格式与质量',
    iconName: 'BookOpen',
  },
];

export const experienceCategories = [
  { id: 'all', label: '全部经历' },
  { id: 'research', label: '科研实验' },
  { id: 'product', label: '产品与开发' },
  { id: 'observation', label: '用户调研' },
  { id: 'student', label: '组织统筹' },
];
