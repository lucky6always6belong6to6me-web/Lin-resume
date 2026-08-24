import re

with open('src/components/anim/FlowingMenu.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Reduce padding to make items fit better (py-6 to py-3)
content = content.replace("py-6", "py-3")

# Reduce font size of standard text (text-xl sm:text-3xl to text-lg sm:text-2xl)
content = content.replace("text-xl sm:text-3xl", "text-lg sm:text-2xl")

# Reduce font size of marquee text (text-2xl sm:text-4xl to text-xl sm:text-3xl)
content = content.replace("text-2xl sm:text-4xl font-black uppercase tracking-wider mx-4", "text-xl sm:text-3xl font-black uppercase tracking-wider mx-4")

with open('src/components/anim/FlowingMenu.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

with open('src/components/previews/ExperiencePreview.tsx', 'r', encoding='utf-8') as f:
    exp = f.read()

# Increase container height from h-[400px] to h-[500px] or h-[600px] (let's do min-h-[500px])
exp = exp.replace("h-[400px]", "h-[450px]")
# Actually let's make it h-[450px] so it has a bit more room

with open('src/components/previews/ExperiencePreview.tsx', 'w', encoding='utf-8') as f:
    f.write(exp)
