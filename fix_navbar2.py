import re

with open('src/components/HeaderNavbar.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Add import for TextPressure
if "import TextPressure" not in content:
    content = content.replace("import StrokeText from './StrokeText';", "import StrokeText from './StrokeText';\nimport TextPressure from './TextPressure';")

# Replace YANG text
old_yang = """            <span className="text-xl font-black tracking-tight text-slate-800 uppercase">
              YANG
            </span>"""

new_yang = """            <div className="w-24 h-8 flex items-center overflow-hidden pt-1">
              <TextPressure text="YANG" flex={false} stroke={false} textColor="#1e293b" minFontSize={24} />
            </div>"""

content = content.replace(old_yang, new_yang)

# Remove Print button
old_print = """          <button
            onClick={onPrint}
            className="ink-border flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-sm text-sm font-bold text-slate-800 transition-all"
            title="Export / Print PDF"
          >
            <Printer className="w-4 h-4" />
            <span>导出 / Print</span>
          </button>"""

content = content.replace(old_print, "")

# Make the Contact me button bigger with more letter spacing
old_contact = """          <button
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

new_contact = """          <button
            onClick={onOpenContact}
            className="ink-border flex items-center justify-center px-6 py-2.5 rounded-sm font-bold bg-slate-300 hover:bg-slate-400 text-slate-900 transition-all shadow-md transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2" style={{ width: '90px', height: '24px' }}>
              <StrokeText
                text="联系我"
                fontSize={18}
                strokeColor="#0f172a"
                fillColor="#0f172a"
                strokeWidth={0.6}
                letterSpacing={6}
                trigger="loop"
              />
            </div>
          </button>"""

content = content.replace(old_contact, new_contact)

# Make mobile contact button bigger
old_mobile = """          <button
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

new_mobile = """          <button
            onClick={onOpenContact}
            className="ink-border px-4 py-2 rounded-sm font-bold bg-slate-300 hover:bg-slate-400 text-slate-900 shadow-sm"
          >
            <div className="flex items-center justify-center" style={{ width: '50px', height: '20px' }}>
              <StrokeText
                text="联系"
                fontSize={16}
                strokeColor="#0f172a"
                fillColor="#0f172a"
                strokeWidth={0.5}
                letterSpacing={4}
                trigger="loop"
              />
            </div>
          </button>"""

content = content.replace(old_mobile, new_mobile)

with open('src/components/HeaderNavbar.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
