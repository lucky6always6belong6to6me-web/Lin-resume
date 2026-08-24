import re

with open('src/data/resumeData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace emotion-web-startup
new_emotion = """  {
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
      '作为团队负责人，主导产品原型设计与开发落地，将情绪干预机制转化为可实际运行的高保真 Web 系统。',
    actions: [
      '需求分析与开发：主导情绪干预原型系统的全流程设计，撰写产品需求文档（PRD），并使用 Python 独立完成核心交互逻辑与界面搭建；',
      '视觉素材生成：利用 Banana 生成高质量的情绪引导插画素材，提升了原型的视觉体验与用户的交互共鸣；',
      '服务部署与内测：完成前后端搭建与服务器部署上线，并在小范围内测中收集用户反馈，验证系统可行性。',
    ],
    result:
      '从0到1完成原型开发并在小范围内测，收集到 30+ 份有效用户反馈，验证了轻量级认知重评在缓解考前焦虑场景下的初步可行性。',
    quantMetrics: [
      { label: '生成UI插画', value: '10+ 张' },
      { label: '内测反馈收集', value: '30+ 份' },
      { label: '核心功能实现', value: '4 个' },
    ],
    tags: ['全栈开发', 'Python/Web', 'Banana', '认知重评', '产品MVP'],
  },"""

# Replace museum-ar-observer
new_museum = """  {
    id: 'museum-ar-observer',
    title: '国家自然博物馆 · AR眼镜导览现场支持',
    role: '现场支持与引导员',
    organization: '国家自然博物馆',
    period: '2025.10 (国庆假期)',
    category: 'observation',
    categoryLabel: '用户服务',
    summaryBadge: '大规模用户引导',
    situation:
      '国庆节假期期间，国家自然博物馆客流量激增。为提升游客参观体验，馆内引入了 AR 导览眼镜，但大量游客缺乏设备使用经验。',
    task:
      '在极高人流量、嘈杂的真实展馆环境下，负责 AR 导览眼镜的派发、佩戴教学，并迅速响应游客在使用过程中遇到的各类突发问题。',
    actions: [
      '用户设备引导：在国庆客流高峰期，负责指导约 1700-1800 名游客正确佩戴和操作 AR 导览眼镜，保障现场发放与回收效率；',
      '突发异常处理：快速应对并解决游客在游览过程中遇到的设备故障、画面卡顿或交互疑问，提供即时的现场排障与操作指导；',
      '一线需求响应：面对庞杂的游客群体，保持耐心与高沟通效率，收集游客对导览内容的实时反馈，展现了出色的临场应变与情绪管理能力。',
    ],
    result:
      '在假期高压环境下，成功保障了千余名游客的 AR 导览顺畅体验，现场零投诉，有效提升了自然博物馆数字导览的落地效果。',
    quantMetrics: [
      { label: '现场服务游客', value: '1700+ 人' },
      { label: '问题响应速度', value: '即时' },
      { label: '假期高压支持', value: '国庆档' },
    ],
    tags: ['现场统筹', '用户引导', 'AR设备支持', '临场应变', '沟通能力'],
  },"""

# Replace great-wall-info
new_great_wall = """  {
    id: 'great-wall-info',
    title: '长城小站 · 古籍文献数字化整理',
    role: '数据录入与整理',
    organization: '长城小站',
    period: '2025.11 – 2026.01',
    category: 'product',
    categoryLabel: '数据整理',
    summaryBadge: '古籍数字化',
    situation:
      '长城小站正在进行大规模的长城历史文化古籍文献数字化归档工作，需要将大量的纯古籍纸质照片转化为结构化的电子数据库。',
    task:
      '负责将海量、繁杂的古籍文献照片中的文字内容进行精准提取、转录，并按统一规范整理到 Excel 数据库中。',
    actions: [
      '古籍图像转录：处理大量的长城历史古籍照片，精准辨认并提取繁杂文字内容，初步汇总至 Word 文档中；',
      '结构化数据映射：将 Word 中的纯文本内容，按照特定的字段要求，逐条拆解并精准录入至 Excel 对应的单元格中；',
      '细节校对把控：在大量、重复的数据处理工作中保持极高的专注度，严格核对每一条文献的原文与录入内容，确保基础数据的100%准确无误。',
    ],
    result:
      '高效完成了大批量的非结构化图片向结构化 Excel 数据的转化工作，为长城小站后续的文献检索与学术研究打下了坚实的底层数据基础。',
    quantMetrics: [
      { label: '图片转录清洗', value: '多批次' },
      { label: '结构化归档', value: 'Excel' },
      { label: '录入准确度', value: '极高' },
    ],
    tags: ['数据录入', '结构化整理', '信息转录', '细节把控', '古籍数字化'],
  },"""

new_xinjiang = """  {
    id: 'xinjiang-volunteer',
    title: '新疆基层支教 · 足球指导员',
    role: '足球指导员',
    organization: '新疆支教项目',
    period: '2025.07 – 2025.08',
    category: 'sports',
    categoryLabel: '志愿服务',
    summaryBadge: '体育教育',
    situation:
      '赴新疆进行基层支教，当地学校学生对足球运动充满热情，但缺乏科学的训练体系、专业的体育指导与团队协作规范。',
    task:
      '担任足球指导员，负责制定契合当地学生体能基础的训练计划，组织足球活动，提升学生的体育素养与团队意识。',
    actions: [
      '基础技能教学：针对不同年龄段学生的体能基础，设计并开展阶梯式的足球基础技能（传接球、带球、射门）训练课程；',
      '团队意识培养：通过组织分组对抗赛和协作游戏，在实践中培养学生的规则意识、抗压能力与集体荣誉感；',
      '现场安全管理：制定完善的户外运动安全预案，规范训练场地的使用标准，保障教学过程中的零安全事故。',
    ],
    result:
      '成功在支教期间完成了预期的足球教学任务，不仅增强了当地学生的身体素质，更通过体育运动传递了积极向上的生活态度与团队精神。',
    quantMetrics: [
      { label: '教学覆盖', value: '跨年级' },
      { label: '专项训练策划', value: '体系化' },
      { label: '安全事故率', value: '0 起' },
    ],
    tags: ['足球教学', '团队协作', '新疆支教', '户外安全管理', '志愿服务'],
  },"""

# Use regex to replace the sections.
pattern1 = re.compile(r"  {\s*id: 'emotion-web-startup'.*?tags: \['全栈开发', 'Python/Web', 'Midjourney', '认知重评', '产品MVP'\],\s*},", re.DOTALL)
pattern2 = re.compile(r"  {\s*id: 'museum-ar-observer'.*?tags: \['用户访谈', '隐蔽式观察', 'AR交互体验', '数据提炼', '定性研究'\],\s*},", re.DOTALL)
pattern3 = re.compile(r"  {\s*id: 'great-wall-info'.*?tags: \['信息架构', '标签树搭建', '数据质量管理', '文献挖掘', '分类标准制定'\],\s*},", re.DOTALL)

content = pattern1.sub(new_emotion, content)
content = pattern2.sub(new_museum, content)
content = pattern3.sub(new_great_wall + '\n' + new_xinjiang, content)

with open('src/data/resumeData.ts', 'w', encoding='utf-8') as f:
    f.write(content)

