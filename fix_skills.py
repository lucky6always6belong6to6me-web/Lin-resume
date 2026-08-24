import re

with open('src/components/SkillsSection.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace skills descriptions
new_data_processing = """      '使用Python、Jupyter Notebook及MNE处理脑电、音频等非结构化数据。',
      '独立完成180个实验文件清洗，对11,144个音频完成特征提取。',
      '能够将同类方法迁移到用户行为日志、问卷及文本数据的清洗与统计分析。',"""
content = re.sub(r"      '独立编写 Python 脚本，在 Jupyter 环境下完成大规模脑电与音频数据的批量处理。',\s*'精通脏数据清洗、格式统一与无效值剔除，曾主导清洗 180 份高维矩阵文件。',\s*'具备处理上万量级非结构化数据（如 11,144 条音频片段）的自动化脚本研发能力。',", new_data_processing, content, flags=re.DOTALL)

new_product = """      '作为组长负责“情绪网站”项目从0到1的建立。',
      '已完成市场需求调研梳理与核心产品模块定位。',
      '熟练运用AI工具优化交互文案与底层逻辑，正计划使用Github部署上线。',"""
content = re.sub(r"      '具备产品从0到1的全生命周期设计与开发落地经验，熟练撰写 PRD 文档。',\s*'能独立使用 Web 技术栈（HTML/CSS/JS/Python）搭建高保真前端界面与后端逻辑。',\s*'擅长结合心理学干预理论（如认知重评）与 AI 工具（如 Midjourney）优化交互与视觉。',", new_product, content, flags=re.DOTALL)


with open('src/components/SkillsSection.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

