import re

with open('src/components/LetterMenu.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace Y
content = content.replace("word: 'STORY',", "word: '玉林',")
content = content.replace("meaning: '个人简介 / Profile',", "meaning: '个人简介',")

# Replace A
content = content.replace("meaning: '获奖荣誉 / Awards',", "meaning: '获奖荣誉',")

# Replace N
content = content.replace("meaning: '实践经历 / Experience',", "meaning: '实践经历',")

# Replace G
content = content.replace("meaning: '核心技能 / Skills',", "meaning: '核心技能',")

with open('src/components/LetterMenu.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
