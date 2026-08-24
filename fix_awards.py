import re

with open('src/data/resumeData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix Computer Design Contest
content = re.sub(r"title: '中国大学生计算机设计大赛 · 全国三等奖',", r"title: '中国大学生计算机设计大赛 · 校级三等奖',", content)
content = re.sub(r"title: '中国大学生计算机设计大赛 · 三等奖',", r"title: '中国大学生计算机设计大赛 · 校级三等奖',", content)
content = re.sub(r"在高校计算机赛事中，", r"在校级计算机赛事中，", content)
content = re.sub(r"在全国顶尖的高级计算机赛事中，", r"在校级计算机赛事中，", content)

# Fix Houcan Cup
content = re.sub(r"title: '“厚粲杯”全国大学生心理测评挑战赛 · 全国三等奖',", r"title: '“厚粲杯”全国大学生心理测评挑战赛 · 校级三等奖',", content)
content = re.sub(r"title: '“厚粲杯”全国大学生心理测评挑战赛 · 三等奖',", r"title: '“厚粲杯”全国大学生心理测评挑战赛 · 校级三等奖',", content)

with open('src/data/resumeData.ts', 'w', encoding='utf-8') as f:
    f.write(content)
