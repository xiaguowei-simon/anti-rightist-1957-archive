import type { ResearchModule } from '../types/archive';
import { MODULES_PART_1 } from './modulesPart1';
import { MODULES_PART_2 } from './modulesPart2';
import { DATA_MODULE_SUMMARY } from './statistics';

export const ALL_TWELVE_MODULES_INDEX: {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  period: string;
  summary: string;
  target: 'module-reader' | 'people' | 'relations' | 'data' | 'documents' | 'perspectives' | 'books';
  moduleId?: string;
}[] = [
  {
    id: 'mod-01-background',
    number: '01',
    shortTitle: '历史背景',
    title: '历史背景：1950年代的中国',
    period: '1949—1956',
    summary: '土改、一五计划、三大改造、中共八大与苏共二十大、波匈事件的国内外张力。',
    target: 'module-reader',
    moduleId: 'mod-01-background'
  },
  {
    id: 'mod-02-hundred-flowers',
    number: '02',
    shortTitle: '双百方针',
    title: '百花齐放与百家争鸣',
    period: '1956.04—1957.05',
    summary: '双百提出、党内分歧、知识分子“早春天气”与高校/民主党派/新闻界的鸣放浪潮。',
    target: 'module-reader',
    moduleId: 'mod-02-hundred-flowers'
  },
  {
    id: 'mod-03-campaign',
    number: '03',
    shortTitle: '发动与发展',
    title: '反右运动的发动与发展',
    period: '1957.04—1959',
    summary: '整风启动、6月8日急转、文本演变、六条标准、扩大化机制与1958—1959年后续处理。',
    target: 'module-reader',
    moduleId: 'mod-03-campaign'
  },
  {
    id: 'mod-04-people',
    number: '04',
    shortTitle: '核心人物',
    title: '核心历史人物与普通群体档案',
    period: '1957—1980s',
    summary: '章伯钧、罗隆基、储安平、林希翎、费孝通、钱伟长、王蒙、丁玲、艾青及普通右派知识分子十组完整档案。',
    target: 'people'
  },
  {
    id: 'mod-05-relations',
    number: '05',
    shortTitle: '人物关系图谱',
    title: '重点人物关系图谱',
    period: '1946—1958',
    summary: '基于可靠史料构建的 13 位关键人物交互式关系网络，每条连线均附原始出处证据。',
    target: 'relations'
  },
  {
    id: 'mod-06-social-life',
    number: '06',
    shortTitle: '社会生活',
    title: '反右运动中的社会生活',
    period: '1957—1978',
    summary: '十类社会群体的劳改迁徙、工资住房、婚姻家庭、子女教育及地域差异实录。',
    target: 'module-reader',
    moduleId: 'mod-06-social-life'
  },
  {
    id: 'mod-07-data',
    number: '07',
    shortTitle: '分类与数据',
    title: '右派分类与历史数据',
    period: '1957—1981',
    summary: '六条划定标准、六类组织处分，以及 552,973 人官方档案口径与学者估算口径并列对照。',
    target: 'data'
  },
  {
    id: 'mod-08-documents',
    number: '08',
    shortTitle: '历史文献馆',
    title: '重要历史文献档案馆',
    period: '1956—1981',
    summary: '12 份核心原始文件与社论可搜索数据库，支持背景、版本对照、注释与个人笔记。',
    target: 'documents'
  },
  {
    id: 'mod-09-rehabilitation',
    number: '09',
    shortTitle: '改正与平反',
    title: '1978年后的改正与平反',
    period: '1978—1981',
    summary: '从全部摘帽到《中发〔1978〕55号》、552,877 人改正、不予改正遗留问题与 1981 年决议。',
    target: 'module-reader',
    moduleId: 'mod-09-rehabilitation'
  },
  {
    id: 'mod-10-impact',
    number: '10',
    shortTitle: '历史影响',
    title: '反右运动的历史影响',
    period: '1957—当代',
    summary: '从知识界、大学、新闻、科研、公共信任到后续政治运动的多维度分析，区分事实与评价。',
    target: 'module-reader',
    moduleId: 'mod-10-impact'
  },
  {
    id: 'mod-11-perspectives',
    number: '11',
    shortTitle: '史料与观点对照',
    title: '不同史料与历史观点对照',
    period: '多源史料方法论',
    summary: 'A—F 六类史料优缺点剖析，以及四大史学核心争议的证据强弱并列对照。',
    target: 'perspectives'
  },
  {
    id: 'mod-12-books',
    number: '12',
    shortTitle: '延伸阅读书目',
    title: '历史参考资料与延伸阅读',
    period: '权威书目导览',
    summary: '14 部涵盖政治史、知识分子史、新闻史、教育史、回忆录与海外汉学的精选研究书目。',
    target: 'books'
  }
];

export const ESSAY_MODULES: ResearchModule[] = [
  ...MODULES_PART_1,
  ...MODULES_PART_2,
  DATA_MODULE_SUMMARY
];

export function getEssayModuleById(id: string): ResearchModule | undefined {
  return ESSAY_MODULES.find((m) => m.id === id);
}
