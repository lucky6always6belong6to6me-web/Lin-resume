import re

with open('src/data/resumeData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix certs
content = content.replace(
    "id: 'cert-facs',\n    title: 'FACS 微表情识别专业证书',\n    category: 'cert',\n    categoryLabel: '专业认证',\n    level: '校级'",
    "id: 'cert-facs',\n    title: 'FACS 微表情识别专业证书',\n    category: 'cert',\n    categoryLabel: '专业认证',\n    level: '专业认证'"
)
content = content.replace(
    "id: 'cert-cet6',\n    title: '英语能力 CET-4 / CET-6 认证',\n    category: 'cert',\n    categoryLabel: '语言技能',\n    level: '校级'",
    "id: 'cert-cet6',\n    title: '英语能力 CET-4 / CET-6 认证',\n    category: 'cert',\n    categoryLabel: '语言技能',\n    level: '国家级'"
)
content = content.replace(
    "id: 'cert-ncre',\n    title: '全国计算机等级考试 · 二级 MS Office',\n    category: 'cert',\n    categoryLabel: '专业技能',\n    level: '校级'",
    "id: 'cert-ncre',\n    title: '全国计算机等级考试 · 二级 MS Office',\n    category: 'cert',\n    categoryLabel: '专业技能',\n    level: '国家级'"
)
content = content.replace(
    "id: 'cert-sports',\n    title: '三级板球教练/裁判 & 足球社会体育指导员',\n    category: 'sports',\n    categoryLabel: '运动资质',\n    level: '校级'",
    "id: 'cert-sports',\n    title: '三级板球教练/裁判 & 足球社会体育指导员',\n    category: 'sports',\n    categoryLabel: '运动资质',\n    level: '国家资质'"
)

# Fix comps
content = content.replace(
    "title: '中国大学生计算机设计大赛 · 三等奖'",
    "title: '中国大学生计算机设计大赛 · 校级三等奖'"
)
content = content.replace(
    "title: '“厚粲杯”全国大学生心理测评挑战赛 · 三等奖'",
    "title: '“厚粲杯”全国大学生心理测评挑战赛 · 校级三等奖'"
)
content = content.replace(
    "title: '国家安全文创作品设计大赛 · 三等奖'",
    "title: '国家安全文创作品设计大赛 · 校级三等奖'"
)
content = content.replace(
    "title: '“21世纪杯”全国英语演讲比赛 · 三等奖'",
    "title: '“21世纪杯”全国英语演讲比赛 · 校级三等奖'"
)
content = content.replace(
    "title: '校级“大美中华”英语短视频大赛 · 一等奖'",
    "title: '“大美中华”英语短视频大赛 · 校级一等奖'"
)

with open('src/data/resumeData.ts', 'w', encoding='utf-8') as f:
    f.write(content)

