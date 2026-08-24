import re

with open('src/data/resumeData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. CAS Psychology
cas_new = """  {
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
  },"""
content = re.sub(r"  \{\s*id: 'cas-psychology'.*?featured: true,\s*\},", cas_new, content, flags=re.DOTALL)

# 2. Emotion Web Startup
emotion_new = """  {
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
  },"""
content = re.sub(r"  \{\s*id: 'emotion-web-startup'.*?tags: \['全栈开发', 'Python/Web', 'Banana', '认知重评', '产品MVP'\],\s*\},", emotion_new, content, flags=re.DOTALL)

# 3. Museum AR
museum_new = """  {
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
  },"""
content = re.sub(r"  \{\s*id: 'museum-ar-observer'.*?tags: \['现场统筹', '用户引导', 'AR设备支持', '临场应变', '沟通能力'\],\s*\},", museum_new, content, flags=re.DOTALL)

# 4. Great Wall Info
great_wall_new = """  {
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
  },"""
content = re.sub(r"  \{\s*id: 'great-wall-info'.*?tags: \['数据录入', '结构化整理', '信息转录', '细节把控', '古籍数字化'\],\s*\},", great_wall_new, content, flags=re.DOTALL)


# 5. Xinjiang
xinjiang_new = """  {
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
  },"""
content = re.sub(r"  \{\s*id: 'xinjiang-volunteer'.*?tags: \['足球教学', '团队协作', '新疆支教', '户外安全管理', '志愿服务'\],\s*\},", xinjiang_new, content, flags=re.DOTALL)

with open('src/data/resumeData.ts', 'w', encoding='utf-8') as f:
    f.write(content)

