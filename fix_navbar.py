import re

with open('src/components/HeaderNavbar.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

import_str = "import StrokeText from './StrokeText';\n"
if "import StrokeText" not in content:
    content = content.replace("import { ViewState } from '../App';", import_str + "import { ViewState } from '../App';")

old_button = """          <button
            onClick={onOpenContact}
            className="ink-border flex items-center gap-1.5 px-4 py-1.5 rounded-sm text-sm font-bold bg-slate-300 text-slate-800 transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>联系我 / Contact</span>
          </button>"""

new_button = """          <button
            onClick={onOpenContact}
            className="ink-border flex items-center justify-center px-4 py-1.5 rounded-sm text-sm font-bold bg-slate-300 text-slate-800 transition-all"
          >
            <div className="flex items-center gap-2" style={{ width: '60px', height: '20px' }}>
              <StrokeText
                text="联系我"
                fontSize={14}
                strokeColor="#1e293b"
                fillColor="#1e293b"
                strokeWidth={0.5}
                trigger="loop"
              />
            </div>
          </button>"""

content = content.replace(old_button, new_button)

# Also mobile button
old_mobile = """          <button
            onClick={onOpenContact}
            className="ink-border px-2.5 py-1.5 rounded-sm text-xs font-bold bg-slate-300 text-slate-800"
          >
            联系
          </button>"""

new_mobile = """          <button
            onClick={onOpenContact}
            className="ink-border px-2.5 py-1.5 rounded-sm text-xs font-bold bg-slate-300 text-slate-800"
          >
            <div className="flex items-center justify-center" style={{ width: '30px', height: '16px' }}>
              <StrokeText
                text="联系"
                fontSize={12}
                strokeColor="#1e293b"
                fillColor="#1e293b"
                strokeWidth={0.5}
                trigger="loop"
              />
            </div>
          </button>"""

content = content.replace(old_mobile, new_mobile)

with open('src/components/HeaderNavbar.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
