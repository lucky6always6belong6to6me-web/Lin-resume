import re

with open('src/components/previews/ExperiencePreview.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

new_items = """const experienceItems = [
  { id: 'cas-psychology', link: '#', text: '中科院心理所', image: 'https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'emotion-web-startup', link: '#', text: '情绪干预产品', image: 'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'museum-ar-observer', link: '#', text: 'AR导览观察员', image: 'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'great-wall-info', link: '#', text: '信息架构优化', image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'xinjiang-volunteer', link: '#', text: '新疆支教项目', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },
  { id: 'class-secretary', link: '#', text: '班级团支书', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' }
];"""

content = re.sub(r"const experienceItems = \[.*?\];", new_items, content, flags=re.DOTALL)

with open('src/components/previews/ExperiencePreview.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

# Fix VerticalWord
with open('src/components/VerticalWord.tsx', 'r', encoding='utf-8') as f:
    vw_content = f.read()

vw_content = vw_content.replace("word = 'STORY';", "word = 'YULIN';")
vw_content = vw_content.replace("splitIndex = 4;", "splitIndex = 0;")

with open('src/components/VerticalWord.tsx', 'w', encoding='utf-8') as f:
    f.write(vw_content)

