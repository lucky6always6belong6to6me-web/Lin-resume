import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Phone,
  Mail,
  Copy,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  CalendarCheck,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { profileData } from '../data/resumeData';
import confetti from 'canvas-confetti';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<number>(0);

  const templates = [
    {
      title: '实习面试邀请',
      subject: `【面试邀请】关于杨钰琳同学实习生岗位的沟通邀请`,
      body: `杨钰琳同学你好：

我们在你的个人简历中关注到你在应用心理学、用户访谈（150+被试/FACS微表情）以及Python数据清洗方面的扎实经验，非常契合我们团队正在寻找的实习岗位需求。

希望能与你约定一次线上沟通/面试：
- 沟通时间：[建议时间，如本周内]
- 沟通形式：腾讯会议 / 电话沟通
- 期待到岗周期：与你填写的可连续到岗4个月以上匹配

期待你的回复！`,
    },
    {
      title: '科研/项目合作沟通',
      subject: `【项目交流】关于心理学实验/数据分析与产品原型的探讨`,
      body: `杨钰琳同学你好：

我们了解到了你在中科院心理所课题组的实验主试经历以及情绪干预Web产品的全栈开发实践，非常认可你的跨学科实践能力。

希望能与你探讨相关课题或项目合作机会，期待进一步交流！`,
    },
  ];

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    onShowToast(`已复制${label}`);
    confetti({
      particleCount: 35,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#0284c7', '#bae6fd'],
    });
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  const handleSendEmail = (templateIndex: number) => {
    const t = templates[templateIndex];
    const mailto = `mailto:${profileData.email}?subject=${encodeURIComponent(
      t.subject
    )}&body=${encodeURIComponent(t.body)}`;
    window.location.href = mailto;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden z-10 my-8"
        >
          {/* Top header accent */}
          <div className="bg-sky-50 border-b border-sky-100 p-5 sm:p-6 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium bg-sky-100 text-sky-800 mb-2">
              <CalendarCheck className="w-3 h-3" />
              <span>可连续到岗 4 个月以上 · 寻找实习机会</span>
            </div>
            <h3 className="text-xl font-light tracking-tight text-sky-900">与杨钰琳取得联系</h3>
            <p className="text-xs text-sky-700 mt-1">
              欢迎沟通实习机会、用户研究、数据清洗及跨学科产品原型相关工作
            </p>
          </div>

          <div className="p-6 space-y-6">
            {/* Direct Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Phone Card */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Phone className="w-3.5 h-3.5 text-sky-600" />
                      电话联系
                    </span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      随时可拨打
                    </span>
                  </div>
                  <div className="font-mono font-semibold text-slate-800 text-sm sm:text-base">
                    {profileData.phone}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={`tel:${profileData.phone}`}
                    className="flex-1 text-center py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium rounded-lg transition-colors"
                  >
                    立即呼叫
                  </a>
                  <button
                    onClick={() => handleCopy(profileData.phone, '手机号')}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                    title="复制手机号"
                  >
                    {copiedField === '手机号' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Mail className="w-3.5 h-3.5 text-sky-600" />
                      电子邮箱
                    </span>
                    <span className="text-[10px] text-sky-600 bg-sky-50 px-1.5 py-0.5 rounded">
                      24h内回复
                    </span>
                  </div>
                  <div className="font-mono font-bold text-slate-800 text-xs sm:text-sm truncate">
                    {profileData.email}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex-1 text-center py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium rounded-lg transition-colors truncate"
                  >
                    发送邮件
                  </a>
                  <button
                    onClick={() => handleCopy(profileData.email, '邮箱地址')}
                    className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium rounded-lg transition-colors flex items-center gap-1"
                    title="复制邮箱"
                  >
                    {copiedField === '邮箱地址' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Invitation Template */}
            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
                  快捷邮件与沟通模板
                </span>
                <div className="flex gap-1 text-xs">
                  {templates.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTemplate(idx)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                        activeTemplate === idx
                          ? 'bg-sky-100 text-sky-800 font-semibold'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 font-mono whitespace-pre-wrap max-h-36 overflow-y-auto leading-relaxed">
                {templates[activeTemplate].body}
              </div>

              <div className="mt-3 flex items-center justify-end gap-2">
                <button
                  onClick={() =>
                    handleCopy(
                      `${templates[activeTemplate].subject}\n\n${templates[activeTemplate].body}`,
                      '沟通模板'
                    )
                  }
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>复制模板内容</span>
                </button>
                <button
                  onClick={() => handleSendEmail(activeTemplate)}
                  className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>唤起邮箱发送</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
