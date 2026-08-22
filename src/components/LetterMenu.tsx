import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ArrowUpRight, ExternalLink, Palette, Check } from 'lucide-react';

interface LetterConfig {
  letter: string;
  word: string;
  meaning: string;
  targetId: string;
  targetUrl: string;
  color: string;
  gradient: string;
  badgeBg: string;
  description: string;
}

const YANG_CONFIG: LetterConfig[] = [
  {
    letter: 'Y',
    word: 'YULIN',
    meaning: '个人简介 / 档案陈述',
    description: '基本信息 · 应用心理学背景 · 学术排名前3%',
    targetId: 'hero',
    targetUrl: '#hero',
    color: 'text-sky-600',
    gradient: 'from-sky-500 to-sky-700',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    letter: 'A',
    word: 'AWARDS',
    meaning: '获奖荣誉 / 资质认证',
    description: '三好学生 · 心理普查科研主试 · 跨学科技能认证',
    targetId: 'awards',
    targetUrl: '#awards',
    color: 'text-amber-600',
    gradient: 'from-amber-500 to-amber-700',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    letter: 'N',
    word: 'NEXT',
    meaning: '项目实践 / STAR经历',
    description: '中科院心理所实验 · 情绪干预产品 · 敏捷研发迭代',
    targetId: 'experience',
    targetUrl: '#experience',
    color: 'text-indigo-600',
    gradient: 'from-indigo-500 to-indigo-700',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    letter: 'G',
    word: 'GROWTH',
    meaning: '核心技能 / 能力矩阵',
    description: '用户研究洞察 · Python/SPSS清洗 · 敏捷原型落地',
    targetId: 'skills',
    targetUrl: '#skills',
    color: 'text-emerald-600',
    gradient: 'from-emerald-500 to-emerald-700',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

type FontStyle = 'cinzel' | 'playfair' | 'abril';

interface LetterMenuProps {
  onNavigate?: (targetId: string) => void;
}

export const LetterMenu: React.FC<LetterMenuProps> = ({ onNavigate }) => {
  const [hoveredLetter, setHoveredLetter] = useState<string | null>(null);
  const [clickedLetter, setClickedLetter] = useState<string | null>(null);
  const [fontStyle, setFontStyle] = useState<FontStyle>('cinzel');
  const [isSandboxModalOpen, setIsSandboxModalOpen] = useState(false);

  const getFontFamilyClass = (style: FontStyle) => {
    switch (style) {
      case 'cinzel':
        return "font-['Cinzel_Decorative',_Georgia,_serif]";
      case 'playfair':
        return "font-['Playfair_Display',_Georgia,_serif] italic";
      case 'abril':
        return "font-['Abril_Fatface',_cursive]";
      default:
        return "font-['Cinzel_Decorative',_Georgia,_serif]";
    }
  };

  // Instant navigation on click (no 5s delay)
  const handleInstantClick = (item: LetterConfig) => {
    setClickedLetter(item.letter);

    // Instant smooth jump
    if (onNavigate) {
      onNavigate(item.targetId);
    } else {
      const el = document.getElementById(item.targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        try {
          if (window.top) {
            window.top.location.href = item.targetUrl;
          } else {
            window.location.href = item.targetUrl;
          }
        } catch {
          window.location.href = item.targetUrl;
        }
      }
    }

    // Brief click feedback reset
    setTimeout(() => {
      setClickedLetter(null);
    }, 400);
  };

  return (
    <div className="no-print my-6 bg-white rounded-2xl border border-sky-100 p-5 sm:p-6 shadow-xs relative overflow-hidden">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-sky-50 text-sky-700 flex items-center justify-center border border-sky-200/60">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-800">
              Y-A-N-G 艺术艺术字交叉互动导航
            </span>
            <span className="hidden sm:inline-block ml-2 text-[11px] text-slate-400">
              (Codrops Crossword · 点击即刻直达对应章节)
            </span>
          </div>
        </div>

        {/* Action Controls & Font Style Switcher */}
        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          {/* Artistic Font Selector */}
          <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200/80 text-[11px]">
            <Palette className="w-3 h-3 text-slate-400 ml-1" />
            <button
              onClick={() => setFontStyle('cinzel')}
              className={`px-2 py-0.5 rounded transition-all font-semibold ${
                fontStyle === 'cinzel'
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Cinzel Decorative 艺术古典花体"
            >
              古典花体
            </button>
            <button
              onClick={() => setFontStyle('playfair')}
              className={`px-2 py-0.5 rounded transition-all font-serif italic ${
                fontStyle === 'playfair'
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Playfair Display 意式奢华衬线"
            >
              奢华衬线
            </button>
            <button
              onClick={() => setFontStyle('abril')}
              className={`px-2 py-0.5 rounded transition-all ${
                fontStyle === 'abril'
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Abril Fatface 艺术粗黑体"
            >
              艺术粗体
            </button>
          </div>

          <button
            onClick={() => setIsSandboxModalOpen(true)}
            className="text-[11px] text-sky-700 hover:text-sky-900 bg-sky-50 hover:bg-sky-100 px-2.5 py-1 rounded-lg border border-sky-200/70 flex items-center gap-1 transition-colors"
          >
            <span>Google Sites 嵌入代码</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Artistic Crossword Interactive Matrix */}
      <div className="flex justify-center items-center py-5 overflow-x-auto">
        <div className="flex items-start gap-4 sm:gap-8 md:gap-14 min-h-[210px]">
          {YANG_CONFIG.map((item) => {
            const isHovered = hoveredLetter === item.letter;
            const isClicked = clickedLetter === item.letter;
            const lettersArray = item.word.split('');

            return (
              <div
                key={item.letter}
                className="flex flex-col items-center cursor-pointer select-none group"
                onMouseEnter={() => setHoveredLetter(item.letter)}
                onMouseLeave={() => setHoveredLetter(null)}
                onClick={() => handleInstantClick(item)}
              >
                {/* Vertical Artistic Letters Column */}
                <div className="flex flex-col items-center gap-1.5">
                  {lettersArray.map((char, charIdx) => {
                    const isBaseLetter = charIdx === 0;

                    return (
                      <motion.div
                        key={charIdx}
                        initial={false}
                        animate={{
                          opacity: isBaseLetter ? 1 : isHovered ? 1 : 0,
                          scale: isBaseLetter
                            ? isClicked
                              ? 0.92
                              : isHovered
                              ? 1.12
                              : 1
                            : isHovered
                            ? 1
                            : 0.3,
                          y: isBaseLetter
                            ? 0
                            : isHovered
                            ? 0
                            : -16 * charIdx,
                          height: isBaseLetter ? 52 : isHovered ? 38 : 0,
                          rotate: isBaseLetter
                            ? isHovered
                              ? item.letter === 'Y'
                                ? -3
                                : item.letter === 'A'
                                ? 2
                                : item.letter === 'N'
                                ? -2
                                : 3
                              : 0
                            : 0,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 22,
                          delay: isBaseLetter ? 0 : charIdx * 0.03,
                        }}
                        className={`flex items-center justify-center tracking-normal transition-colors relative ${
                          isBaseLetter
                            ? `w-12 sm:w-14 h-12 sm:h-14 rounded-2xl text-2xl sm:text-3xl font-bold shadow-xs border ${
                                getFontFamilyClass(fontStyle)
                              } ${
                                isClicked
                                  ? 'bg-sky-700 text-white scale-95 ring-4 ring-sky-200'
                                  : isHovered
                                  ? `bg-gradient-to-br ${item.gradient} text-white border-transparent shadow-md shadow-sky-900/15 ring-2 ring-sky-200`
                                  : 'bg-white text-slate-800 border-slate-200/90 hover:border-sky-300'
                              }`
                            : `w-9 sm:w-10 rounded-xl text-sm font-semibold border overflow-hidden font-serif ${
                                isHovered
                                  ? 'bg-sky-50/90 text-sky-900 border-sky-200/80 shadow-2xs'
                                  : 'bg-white text-slate-500 border-slate-100'
                              }`
                        }`}
                      >
                        <span>{char}</span>
                        {/* Little corner jump indicator on hover */}
                        {isBaseLetter && isHovered && (
                          <div className="absolute top-1 right-1 text-white/80">
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Subtitle / Meaning Info */}
                <motion.div
                  animate={{
                    opacity: isHovered ? 1 : 0.75,
                    y: isHovered ? 6 : 2,
                  }}
                  className="mt-3.5 text-center flex flex-col items-center"
                >
                  <div
                    className={`text-xs font-bold tracking-wide transition-colors ${
                      isHovered ? item.color : 'text-slate-800'
                    }`}
                  >
                    {item.word}
                  </div>
                  <div className="text-[10px] text-slate-500 max-w-[100px] truncate mt-0.5 font-medium">
                    {item.meaning}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Click feedback notification pill */}
      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5 text-[11px]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>已启用即刻平滑跳转（0 延时），点击任意字母立即滚动至目标板块</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-400">
          <span>Y $\to$ 简介</span>
          <span>A $\to$ 获奖</span>
          <span>N $\to$ 实践</span>
          <span>G $\to$ 技能</span>
        </div>
      </div>

      {/* Google Sites Single-File Embed Code Modal */}
      <AnimatePresence>
        {isSandboxModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 flex flex-col max-h-[85vh]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
                    GS
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">
                      Google Sites / 独立网页嵌入版代码（艺术字体 + 即时跳转）
                    </h3>
                    <p className="text-xs text-slate-500">
                      包含 Google Fonts (Cinzel Decorative) + 交叉伸展 + window.top 即时跳转
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSandboxModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-4 overflow-y-auto flex-1 bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs leading-relaxed">
                <pre className="whitespace-pre-wrap">{`<!-- 复制以下代码并直接粘贴到 Google Sites 的【嵌入 -> 嵌入代码】中 -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Playfair+Display:ital,wght@0,600;1,600&display=swap" rel="stylesheet">

<div class="yang-crossword-nav">
  <div class="letter-col" data-target="#hero">
    <div class="letter-char base">Y</div>
    <div class="letter-char">U</div>
    <div class="letter-char">L</div>
    <div class="letter-char">I</div>
    <div class="letter-char">N</div>
    <span class="label">个人简介</span>
  </div>
  <div class="letter-col" data-target="#awards">
    <div class="letter-char base">A</div>
    <div class="letter-char">W</div>
    <div class="letter-char">A</div>
    <div class="letter-char">R</div>
    <div class="letter-char">D</div>
    <div class="letter-char">S</div>
    <span class="label">获奖认证</span>
  </div>
  <div class="letter-col" data-target="#experience">
    <div class="letter-char base">N</div>
    <div class="letter-char">E</div>
    <div class="letter-char">X</div>
    <div class="letter-char">T</div>
    <span class="label">实践经历</span>
  </div>
  <div class="letter-col" data-target="#skills">
    <div class="letter-char base">G</div>
    <div class="letter-char">R</div>
    <div class="letter-char">O</div>
    <div class="letter-char">W</div>
    <div class="letter-char">T</div>
    <div class="letter-char">H</div>
    <span class="label">技能矩阵</span>
  </div>
</div>

<style>
  .yang-crossword-nav {
    display: flex;
    justify-content: center;
    gap: 28px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 24px;
    background: #ffffff;
    border-radius: 16px;
  }
  .letter-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    user-select: none;
  }
  .letter-char {
    width: 42px;
    height: 0;
    opacity: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    background: #f8fafc;
    color: #475569;
    border-radius: 8px;
    margin-bottom: 3px;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .letter-char.base {
    height: 52px;
    opacity: 1;
    font-family: 'Cinzel Decorative', 'Playfair Display', Georgia, serif;
    font-size: 24px;
    font-weight: bold;
    background: linear-gradient(135deg, #0284c7, #0369a1);
    color: #ffffff;
    border-radius: 14px;
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.2);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .letter-col:hover .letter-char.base {
    transform: translateY(-3px) scale(1.06);
    box-shadow: 0 8px 18px rgba(2, 132, 199, 0.3);
  }
  .letter-col:hover .letter-char {
    height: 34px;
    opacity: 1;
  }
  .label {
    font-size: 11px;
    color: #64748b;
    margin-top: 8px;
    font-weight: 500;
  }
</style>

<script>
  document.querySelectorAll('.letter-col').forEach(col => {
    col.addEventListener('click', function() {
      const target = this.getAttribute('data-target');
      
      // 即刻平滑跳转（0 延时）并突破沙盒 iframe
      try {
        if (window.top && window.top.document.querySelector(target)) {
          window.top.document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
        } else if (window.top) {
          window.top.location.href = target;
        } else {
          window.location.href = target;
        }
      } catch(e) {
        window.location.href = target;
      }
    });
  });
</script>`}</pre>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsSandboxModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium"
                >
                  关闭
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
