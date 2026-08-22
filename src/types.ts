export interface ProfileInfo {
  name: string;
  title: string;
  subtitle: string;
  school: string;
  major: string;
  degree: string;
  enrollmentDate: string;
  ranking: string;
  phone: string;
  email: string;
  availability: string;
  location: string;
  summary: string;
  highlights: {
    label: string;
    value: string;
    sublabel: string;
    icon: string;
  }[];
}

export interface SkillItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'interview' | 'data' | 'product' | 'management';
  description: string;
  tags: string[];
  keyMetric: string;
  metricLabel: string;
  iconName: string;
  details: string[];
}

export interface StarExperience {
  id: string;
  title: string;
  role: string;
  organization: string;
  period: string;
  category: 'research' | 'product' | 'observation' | 'volunteer' | 'student';
  categoryLabel: string;
  summaryBadge: string;
  situation: string;
  task: string;
  actions: string[];
  result: string;
  quantMetrics: { label: string; value: string }[];
  tags: string[];
  featured?: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  category: 'cert' | 'competition' | 'honor' | 'sports';
  categoryLabel: string;
  level?: string;
  date?: string;
  note?: string;
  iconName: string;
  highlight?: boolean;
  imageUrl?: string;
  detailedContent?: string;
}
