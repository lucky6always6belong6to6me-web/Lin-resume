import re

with open('src/components/LetterMenu.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(
    'z-20 opacity-70 hover:opacity-100 transition-opacity duration-500 pointer-events-none',
    'z-0 opacity-40 pointer-events-none'
)
content = content.replace('textColor="#475569"', 'textColor="#cbd5e1"')

with open('src/components/LetterMenu.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
