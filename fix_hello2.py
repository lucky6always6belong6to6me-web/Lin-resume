import re

with open('src/components/LetterMenu.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('z-0 opacity-40 pointer-events-none', 'z-0 opacity-60 pointer-events-none')
content = content.replace('textColor="#cbd5e1"', 'textColor="#94a3b8"')

with open('src/components/LetterMenu.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
