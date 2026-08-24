import re

with open('src/components/Footer.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Make the Contact me button bigger and darker
content = content.replace("px-3.5 py-1.5 rounded-sm bg-slate-300 hover:bg-slate-400 text-slate-800 text-xs font-medium transition-colors shadow-2xs", 
                          "px-6 py-2.5 rounded-md bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold transition-colors shadow-md")
content = content.replace("<Mail className=\"w-3.5 h-3.5\" />", "<Mail className=\"w-4 h-4\" />")

with open('src/components/Footer.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
