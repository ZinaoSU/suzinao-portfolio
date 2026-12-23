export interface Profile {
  name: string;
  nameZh: string;
  title: string;
  titleZh: string;
  location: string;
  phone: string;
  email: string;
  whatsapp: string;
  mbti: string;
  hobbies: string[];
  summary: string;
  summaryZh: string;
}

export const profile: Profile = {
  name: 'Su Zinao',
  nameZh: '苏梓铙',
  title: 'AI Product & Solutions',
  titleZh: 'AI 产品与解决方案',
  location: 'Hong Kong',
  phone: '18948666031',
  email: 'suzinao.apply@gmail.com',
  whatsapp: '+852 84956448',
  mbti: 'ENTJ',
  hobbies: ['Hiking', 'Swimming', 'Cooking'],
  summary: 'Bridging AI product definition and B2B solution delivery — turning cutting-edge AI into measurable business value.',
  summaryZh: '专注 AI 产品定义与 B 端解决方案落地，把前沿 AI 技术转化为可交付、可衡量的业务价值。',
};
