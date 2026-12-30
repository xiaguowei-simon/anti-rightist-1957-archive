export type SourceLayer = '1957原始材料' | '1978年后官方文件' | '当代学术研究' | '当事人回忆与口述';

export interface ReferenceItem {
  id: string;
  citation: string;
  layer: SourceLayer;
  url?: string;
  note?: string;
}

export interface MediaAsset {
  src: string;
  caption: string;
  year: string;
  source: string;
  license: string;
}

export interface ChapterSubsection {
  id: string;
  indexLabel: string;
  title: string;
  period?: string;
  paragraphs: string[];
  keyInsight?: string;
  sourceDistinction?: {
    fact1957: string;
    post1978Official?: string;
    scholarship: string;
  };
  quotes?: {
    text: string;
    speaker: string;
    date: string;
    source: string;
    verificationNote?: string;
  }[];
  relatedDocIds?: string[];
  relatedPersonIds?: string[];
}

export interface ResearchModule {
  id: string;
  number: string; // "01" - "12"
  shortTitle: string;
  title: string;
  subtitle: string;
  period: string;
  readingMinutes: number;
  coreQuestion: string;
  leadSummary: string;
  media?: MediaAsset;
  subsections: ChapterSubsection[];
  references: ReferenceItem[];
  navTarget: 'events' | 'people' | 'documents' | 'timeline' | 'data' | 'relations' | 'perspectives' | 'books';
}

export interface TimelineEvent {
  id: string;
  year: string;
  date: string;
  phase: '前史与酝酿' | '整风与鸣放' | '政策急转与反击' | '扩大化与处理' | '延续与后续' | '改正与历史定性';
  title: string;
  summary: string;
  significance: string;
  isTurningPoint?: boolean;
  turningPointAnalysis?: string;
  moduleId: string;
  relatedDocId?: string;
  relatedPersonIds?: string[];
  source: string;
}

export interface PersonDossier {
  id: string;
  name: string;
  lifespan: string;
  category: '民主党派领袖' | '新闻与知识界' | '青年学生' | '学者与科学家' | '作家与诗人' | '普通知识分子群体';
  roleIn1957: string;
  rehabilitationStatus: '不予改正（维持原案）' | '1979—1980年改正' | '1978—1979年平反/改正' | '历史群体（多数于1978—1981年改正）';
  portrait?: MediaAsset;
  summary: string;
  biography: string;
  familyAndEducation: string;
  ideasAndViews: string;
  pre1957Experience: string;
  eventsIn1957: string;
  reasonsForCriticism: string;
  postDesignationLife: string;
  rehabilitationAndAfter: string;
  historicalEvaluation: string;
  unverifiedWarning?: string;
  keyDocuments: string[];
  references: ReferenceItem[];
}

export type RelationType =
  | '政治工作关系'
  | '民主党派关系'
  | '师生关系'
  | '同事关系'
  | '历史事件关联'
  | '政策执行关系';

export interface GraphNode {
  id: string;
  name: string;
  role: string;
  group: '中共领导层' | '民主党派与无党派' | '高校与青年' | '文艺与科学界';
  x: number; // 0-1000
  y: number; // 0-620
  personDossierId?: string; // links to PersonDossier if exists
  briefNote: string;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  type: RelationType;
  label: string;
  evidence: string;
  year: string;
}

export interface SocialGroupStudy {
  id: string;
  index: string;
  groupName: string;
  impactSummary: string;
  workAndLabor: string;
  livelihoodAndWages: string;
  familyAndChildren: string;
  regionalVariation: string;
  documentedMemoir: {
    title: string;
    author: string;
    excerpt: string;
    source: string;
  };
}

export interface StatComparisonItem {
  id: string;
  label: string;
  valueDisplay: string;
  numericValue: number;
  maxReference: number;
  category: '官方档案口径' | '改正统计口径' | '学者估算与广义口径' | '分系统与高校案例';
  statTime: string;
  scope: string;
  definition: string;
  source: string;
  note: string;
}

export interface HistoricalDocument {
  id: string;
  archiveCode: string;
  title: string;
  authorOrAgency: string;
  date: string;
  year: string;
  category: '中共中央文件' | '领袖讲话与文章' | '报刊社论' | '鸣放发言与文章' | '改正与历史决议';
  sourceLayer: SourceLayer;
  originalSource: string;
  background: string;
  mainContent: string[];
  significance: string;
  textAvailability: '核验关键原文摘录' | '核验公开文本节录与版本对照' | '核心要点与出处摘要';
  excerpts: {
    heading: string;
    content: string;
    annotation?: string;
  }[];
  versionNote?: string;
  annotations: { term: string; explanation: string }[];
  externalLinks: { label: string; url: string }[];
  relatedModuleId: string;
  relatedPersonIds?: string[];
}

export interface MapLocation {
  id: string;
  name: string;
  province: string;
  x: number; // SVG 0-800
  y: number; // SVG 0-620
  roleTag: string;
  period: string;
  summary: string;
  localDetails: string[];
  keyInstitutions: string[];
  relatedPersonIds: string[];
  source: string;
}

export interface SourceCategoryDef {
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  title: string;
  description: string;
  strengths: string;
  limitations: string;
  examples: string[];
}

export interface HistoriographicalDebate {
  id: string;
  topic: string;
  context: string;
  evidenceAssessment: string;
  perspectives: {
    sourceCode: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    stanceTitle: string;
    argument: string;
    evidence: string;
    limitation: string;
    credibilityNote: string;
  }[];
}

export interface ReadingBook {
  id: string;
  title: string;
  author: string;
  year: string;
  publisher: string;
  category:
    | '反右运动专题研究'
    | '1950年代中国政治史'
    | '中国知识分子史'
    | '中国当代新闻史'
    | '中国当代教育史'
    | '人物传记与回忆录'
    | '海外学术研究';
  synopsis: string;
  recommendedChapters: string;
  accessNote: string;
  lookupUrl: string;
}

export interface UserNote {
  id: string;
  targetType: 'module' | 'person' | 'document' | 'general';
  targetId: string;
  targetTitle: string;
  content: string;
  isQuestion: boolean;
  folder: string;
  createdAt: number;
  updatedAt: number;
}

export interface BookmarkItem {
  id: string; // `${type}:${targetId}`
  targetType: 'module' | 'person' | 'document';
  targetId: string;
  title: string;
  subtitle: string;
  folder: string;
  savedAt: number;
}

export interface ReadingRecord {
  id: string; // `${type}:${targetId}`
  targetType: 'module' | 'person' | 'document';
  targetId: string;
  title: string;
  subtitle: string;
  completed: boolean;
  progress: number; // 0-100
  lastVisitedAt: number;
}
