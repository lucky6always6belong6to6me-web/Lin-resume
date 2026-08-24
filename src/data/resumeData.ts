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
    role: '脑电实验研究助理',
    organization: '中国科学院心理研究所',
    period: '2025.10 – 2026.07',
    category: 'research',
    categoryLabel: '科研实验',
    summaryBadge: '脑电数据处理',
    situation:
      '参与儿童脑发育及青老年认知研究，需要大规模收集并处理高质量的行为学及脑电（EEG）实验数据。',
    task:
      '负责多群体被试招募统筹、行为学数据清洗与面部动作定性分析，保障实验数据的有效性。',
    actions: [
      '被试统筹：根据实验条件筛选被试，协调 200 余人测试排期，通过双人交叉核验，将数据异常与流失率严格控制在 1% 以内；',
      '数据分析与清洗：针对实验产生的 180 个非结构化文件和 11,144 个音频样本，编写 Python 脚本完成自动化清洗与特征提取，使人工处理耗时缩减 80% 以上；',
      '定性行为研究：结合 FACS 微表情识别体系与 Action Units 编码，累计完成 630+ 次面部动作深度拆解，辅助团队进行情绪波动的定性判断。',
    ],
    result:
      '显著提升了实验数据的预处理效率与准确率，输出的标准化数据集直接被课题组用于后续核心模型分析。',
    quantMetrics: [
      { label: '被试统筹测试', value: '200+ 人' },
      { label: '音频特征提取', value: '11,144 条' },
      { label: '面部动作拆解', value: '630+ 次' },
      { label: '错误率控制', value: '< 1%' },
    ],
    tags: ['被试统筹', 'Python数据清洗', 'FACS微表情', '定性研究', '实验心理学'],
    featured: true,
  },
  {
    id: 'emotion-web-startup',
    title: '情绪数字化平台 · 大学生创业训练项目',
    role: '项目总负责人',
    organization: '大学生创业训练创新项目',
    period: '2026.04 – 至今',
    category: 'product',
    categoryLabel: '产品与开发',
    summaryBadge: '从0到1产品落地',
    situation:
      '团队致力于打造一款“情绪记录 + 调节反馈”轻量级互动产品，需从零开始完成需求验证、原型设计与部署上线。',
    task:
      '作为项目总负责人，统筹项目全生命周期，将用户情绪干预需求转化为可实际运行的高保真系统。',
    actions: [
      '市场调研：设计并回收 108 份有效问卷，使用 SPSS 进行描述统计与交叉分析，识别出用户在情绪记录与正向激励方面的核心诉求，为功能设计提供数据依据；',
      '产品设计：主导设计“掩埋-激励-预警”三大核心业务模块，借助 Gemini 等 AI 工具梳理底层逻辑，协同团队产出高保真前端原型；',
      '项目管理与开发：把控开发进度，通过 Netlify 成功部署并测试 6 个迭代版本，推动项目顺利通过校级立项评审，目前正引入 p5.js 优化动态交互。',
    ],
    result:
      '成功完成产品从0到1的立项与开发落地，验证了核心业务模块的可行性，正稳步推进下一阶段内测运营。',
    quantMetrics: [
      { label: '有效问卷调研', value: '108 份' },
      { label: '核心业务模块', value: '3 大模块' },
      { label: '产品迭代部署', value: '6 个版本' },
    ],
    tags: ['产品设计', '市场调研', '敏捷迭代', 'SPSS数据分析', '项目统筹'],
  },

  {
    id: 'museum-ar-observer',
    title: '国家自然博物馆 · AR眼镜导览现场支持',
    role: '现场支持与引导员',
    organization: '国家自然博物馆',
    period: '2025.10 (国庆假期)',
    category: 'observation',
    categoryLabel: '用户服务',
    summaryBadge: '大规模用户引导',
    situation:
      '国庆节假期期间，国家自然博物馆客流量激增。馆内引入了 AR 导览眼镜，但大量游客缺乏设备使用经验，急需现场支持。',
    task:
      '在极高人流量的真实展馆环境下，负责 AR 导览眼镜的派发、佩戴教学，并迅速响应游客在使用过程中的各类突发问题。',
    actions: [
      '用户设备引导：在国庆客流高峰期，负责指导约 1700 余名游客正确佩戴和操作 AR 导览眼镜，保障现场发放与回收的高效运转；',
      '突发异常排障：快速应对并解决游客在游览过程中遇到的设备故障、画面卡顿或交互疑问，提供即时的操作指导；',
      '一线需求响应：面对庞杂的游客群体，保持耐心与高沟通效率，收集并解答游客对自然展品的疑问，展现了出色的临场应变能力。',
    ],
    result:
      '在假期高压环境下，成功保障了千余名游客的 AR 导览顺畅体验，现场零投诉。',
    quantMetrics: [
      { label: '现场服务游客', value: '1700+ 人' },
      { label: '问题响应速度', value: '即时' },
      { label: '假期高压支持', value: '国庆档' },
    ],
    tags: ['用户引导', '现场统筹', '临场应变', '沟通协调', '突发处理'],
  },
  {
    id: 'great-wall-info',
    title: '长城小站 · 古籍文献数字化整理',
    role: '信息架构优化志愿者',
    organization: '长城小站',
    period: '2025.03 – 2025.05',
    category: 'product',
    categoryLabel: '数据整理',
    summaryBadge: '古籍数字化',
    situation:
      '长城小站正在进行历史文化古籍归档工作，但早期文献分散、缺乏规范标签，导致历史学者与爱好者的检索效率极低。',
    task:
      '负责对 20 万字海量古籍文献进行结构化转录、标签分类编码与数据入库，提升数据库整体检索效率。',
    actions: [
      '信息标签入库：针对文献分散痛点，对 20 万字纸质文献进行精准转录与标签分类编码，建立多维度结构化标签体系；',
      '流程优化与质检：针对海量文本录入易出错的问题，制定文献处理 SOP 及多轮交叉核验流程，在保障进度的前提下严控数据质量；',
      '检索效率提升：完成大量非结构化古籍向电子数据库的转化，配合开发端优化关联检索，使特定词条的平均检索耗时大幅下降 30%。',
    ],
    result:
      '高质量完成了 20 万字文献的标签化与入库工作，贴标错误率降至 1% 以内，显著提升了长城小站数据库的可用性。',
    quantMetrics: [
      { label: '处理古籍文献', value: '20 万字' },
      { label: '检索耗时下降', value: '-30%' },
      { label: '录入错误率', value: '< 1%' },
    ],
    tags: ['数据录入', '信息架构', 'SOP制定', '质量把控', '分类标签'],
  },
  {
    id: 'xinjiang-volunteer',
    title: '新疆基层支教 · 足球指导员',
    role: '足球指导员',
    organization: '新疆支教项目',
    period: '2025.07 – 2025.08',
    category: 'sports',
    categoryLabel: '志愿服务',
    summaryBadge: '趣味体育教育',
    situation:
      '赴新疆进行基层支教，面对 70 多名基础薄弱、部分缺乏纪律意识的学生，传统的枯燥训练难以激发运动热情与团队意识。',
    task:
      '担任 70 余名学生的足球指导员，创新教学方案，在保障安全的前提下，提升学生的体育素养与规则意识。',
    actions: [
      '趣味课程设计：践行“玩中学”理念，针对 70 余名学生的注意力特征，自创设计了“五子棋踢足球”、“足球保龄球”等趣味性训练项目；',
      '柔性班级管理：面对部分不服从管理的学生，摒弃传统说教，通过分组积分对抗等游戏化机制，潜移默化地引导其建立规则意识与集体荣誉感；',
      '现场安全统筹：制定完善的户外运动安全规范，密切关注多动学生的训练状态，保障了 70 余名学生在长期户外教学中的零安全事故。',
    ],
    result:
      '成功通过游戏化教学调动了 70 余名学生的运动积极性，改善了班级纪律，增强了当地学生的身体素质与团队精神。',
    quantMetrics: [
      { label: '负责指导学生', value: '70+ 名' },
      { label: '创新趣味项目', value: '2+ 项' },
      { label: '安全事故率', value: '0 起' },
    ],
    tags: ['游戏化教学', '班级管理', '新疆支教', '户外安全统筹', '团队建设'],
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
    title: '中国大学生计算机设计大赛 · 校级三等奖',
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
    title: '“厚粲杯”全国大学生心理测评挑战赛 · 校级三等奖',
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
