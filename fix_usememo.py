import re

with open('src/components/ExperienceSection.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("  }, [selectedCategory, searchTerm]);", "  }, [selectedCategory, searchTerm, activeItemId]);")

with open('src/components/ExperienceSection.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

