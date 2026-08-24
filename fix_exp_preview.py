import re

with open('src/components/previews/ExperiencePreview.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

new_item = "  { id: 'xinjiang-volunteer', link: '#', text: '新疆支教', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' },\n  { id: 'class-secretary', link: '#', text: '班级团支书', image: 'https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=600&h=400&fit=crop&sat=-100&auto=format' }"
content = re.sub(r"  \{ id: 'class-secretary'.*?\},", new_item, content)

with open('src/components/previews/ExperiencePreview.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
