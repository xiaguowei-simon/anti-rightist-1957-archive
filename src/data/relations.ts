import type { GraphNode, GraphEdge } from '../types/archive';

export const RELATION_NODES: GraphNode[] = [
  {
    id: 'mao-zedong',
    name: '毛泽东',
    role: '中共中央主席、国家主席',
    group: '中共领导层',
    x: 500,
    y: 80,
    briefNote: '1956年提出“双百”方针、1957年2月发表《正处》讲话并主导发动整风，5月中旬起判断形势变化，亲自起草《事情正在起变化》及6月8日反击指示，主导反右派斗争全局。'
  },
  {
    id: 'zhou-enlai',
    name: '周恩来',
    role: '国务院总理、全国政协主席',
    group: '中共领导层',
    x: 240,
    y: 145,
    briefNote: '1956年1月作《关于知识分子问题的报告》；1957年反右期间统筹国务院及统战系统事务，在一届人大四次会议作政府工作报告反击右派，同时在执行中尽力保护了一批顶尖自然科学家。'
  },
  {
    id: 'deng-xiaoping',
    name: '邓小平',
    role: '中共中央总书记、中央反右领导小组组长',
    group: '中共领导层',
    x: 755,
    y: 145,
    briefNote: '1957年具体负责中共中央整风与反右派斗争的日常领导工作，9月在中共八届三中全会作《关于整风运动的报告》；1978年后支持改正错划右派，同时主导1981年《历史决议》定性。'
  },
  {
    id: 'lu-dingyi',
    name: '陆定一',
    role: '中共中央宣传部部长',
    group: '中共领导层',
    x: 500,
    y: 215,
    briefNote: '1956年5月发表《百花齐放，百家争鸣》著名讲话阐释双百方针；1957年反右启动后领导宣传、新闻与文教系统开展对资产阶级右派的舆论批判。'
  },
  {
    id: 'zhang-bojun',
    name: '章伯钧',
    role: '交通部长、民盟副主席、《光明日报》社长',
    group: '民主党派与无党派',
    x: 185,
    y: 345,
    personDossierId: 'zhang-bojun',
    briefNote: '提出“政治设计院”，推荐储安平出任《光明日报》总编，被定为“章罗联盟”核心，不予改正。'
  },
  {
    id: 'luo-longji',
    name: '罗隆基',
    role: '森林工业部长、民盟副主席',
    group: '民主党派与无党派',
    x: 345,
    y: 365,
    personDossierId: 'luo-longji',
    briefNote: '提出设立“平反委员会”，与章伯钧同任民盟副主席但私下分歧甚深，仍被并案定为“章罗联盟”，不予改正。'
  },
  {
    id: 'chu-anping',
    name: '储安平',
    role: '《光明日报》总编辑、九三学社成员',
    group: '民主党派与无党派',
    x: 155,
    y: 495,
    personDossierId: 'chu-anping',
    briefNote: '1957年4月经章伯钧推荐出任《光明日报》总编，6月1日发表“党天下”发言，划右不予改正，1966年秋失踪。'
  },
  {
    id: 'fei-xiaotong',
    name: '费孝通',
    role: '社会学家、民盟中央常委',
    group: '民主党派与无党派',
    x: 390,
    y: 505,
    personDossierId: 'fei-xiaotong',
    briefNote: '《知识分子的早春天气》作者，参与6月6日六教授座谈会，被划右派，1980年获改正并重建社会学。'
  },
  {
    id: 'qian-weichang',
    name: '钱伟长',
    role: '清华大学副校长、力学家、民盟成员',
    group: '文艺与科学界',
    x: 560,
    y: 495,
    personDossierId: 'qian-weichang',
    briefNote: '参与起草民盟科学体制意见及六教授会议，被划右派，1979年改正后任上海大学校长。'
  },
  {
    id: 'lin-xiling',
    name: '林希翎',
    role: '中国人民大学法律系学生',
    group: '高校与青年',
    x: 840,
    y: 345,
    personDossierId: 'lin-xiling',
    briefNote: '1957年5月在北大、人大发表激昂演讲，被定为极右分子并判刑十五年，未获正式改正。'
  },
  {
    id: 'ding-ling',
    name: '丁玲',
    role: '著名作家、原中国作协党组书记',
    group: '文艺与科学界',
    x: 695,
    y: 445,
    personDossierId: 'ding-ling',
    briefNote: '1957年被定为“丁玲、陈企霞反党集团”主犯划右，下放北大荒十二年、囚禁秦城五年，1979年平反。'
  },
  {
    id: 'ai-qing',
    name: '艾青',
    role: '著名诗人、中国作协理事',
    group: '文艺与科学界',
    x: 845,
    y: 505,
    personDossierId: 'ai-qing',
    briefNote: '因与丁玲交往密切且在作协批判会上拒绝落井下石，1958年初被划为右派，流放北大荒与新疆二十一年。'
  },
  {
    id: 'wang-meng',
    name: '王蒙',
    role: '青年作家（《组织部新来的青年人》）',
    group: '文艺与科学界',
    x: 650,
    y: 305,
    personDossierId: 'wang-meng',
    briefNote: '1957年初其小说曾获毛泽东口头保护，1958年初仍被补划为右派，赴新疆生活十六年，1979年改正。'
  }
];

export const RELATION_EDGES: GraphEdge[] = [
  {
    id: 'e-mao-deng',
    from: 'mao-zedong',
    to: 'deng-xiaoping',
    type: '政策执行关系',
    label: '中央反右决策与日常主持',
    year: '1957',
    evidence: '1957年中共中央成立中央反右领导小组（五人小组），由中共中央总书记邓小平任组长，具体贯彻毛泽东关于整风与反右派斗争的指示部署（据《中国共产党历史》第二卷及邓小平八届三中全会报告）。'
  },
  {
    id: 'e-mao-zhou',
    from: 'mao-zedong',
    to: 'zhou-enlai',
    type: '政治工作关系',
    label: '党政核心协作与统战落实',
    year: '1956—1957',
    evidence: '周恩来作为国务院总理主持1956年1月知识分子问题会议，1957年负责国务院部委、统战与科研系统的政策衔接与具体善后（据《周恩来年谱（1949—1976）》）。'
  },
  {
    id: 'e-mao-lu',
    from: 'mao-zedong',
    to: 'lu-dingyi',
    type: '政策执行关系',
    label: '“双百”阐释与舆论转向执行',
    year: '1956—1957',
    evidence: '中宣部部长陆定一受中央委托于1956年5月作《百花齐放，百家争鸣》报告；1957年6月起执行中央反右宣传部署（据《建国以来重要文献选编》）。'
  },
  {
    id: 'e-zhou-zhang',
    from: 'zhou-enlai',
    to: 'zhang-bojun',
    type: '政治工作关系',
    label: '国务院总理与交通部长上下级及政协协作',
    year: '1949—1957',
    evidence: '章伯钧自1949年起任政务院/国务院交通部长，在周恩来领导下开展交通行政与全国政协统战工作，1958年1月被免去部长职务（据国务院任免公报）。'
  },
  {
    id: 'e-zhou-luo',
    from: 'zhou-enlai',
    to: 'luo-longji',
    type: '政治工作关系',
    label: '旧政协统战交往与国务院工作关系',
    year: '1946—1957',
    evidence: '1946年国共和谈及政协会议期间周恩来与罗隆基频密接触（见1946年公开历史合影）；1956年起罗隆基任国务院森林工业部长，隶属国务院序列。'
  },
  {
    id: 'e-zhang-luo',
    from: 'zhang-bojun',
    to: 'luo-longji',
    type: '民主党派关系',
    label: '同任民盟中央副主席（素有分歧却被并称“章罗联盟”）',
    year: '1941—1957',
    evidence: '二人同为中国民主同盟核心领导人兼副主席，但历史档案与民盟同事回忆均证实二人长期存在人事与领导权矛盾；1957年6月起在官方批判中被定性为“章罗联盟”（据《人民日报》1957年7月报道及朱正、沈志华考证）。'
  },
  {
    id: 'e-zhang-chu',
    from: 'zhang-bojun',
    to: 'chu-anping',
    type: '同事关系',
    label: '《光明日报》社长与总编辑（推荐任用）',
    year: '1957',
    evidence: '1957年春，作为《光明日报》社长的章伯钧力荐储安平出任总编辑，经中共中央统战部同意后储安平于4月1日上任并推行改版（据《光明日报》社史及谢泳研究）。'
  },
  {
    id: 'e-zhang-fei',
    from: 'zhang-bojun',
    to: 'fei-xiaotong',
    type: '民主党派关系',
    label: '民盟中央同事与“六教授会议”关联',
    year: '1957年6月6日',
    evidence: '费孝通为民盟中央常委；1957年6月6日章伯钧在南河沿政协文化俱乐部召集曾昭抡、钱伟长、费孝通、陶大镛、吴景超、黄药眠六位教授座谈高校局势，随后成为反右重点批判事件（据1957年《人民日报》公开记录）。'
  },
  {
    id: 'e-zhang-qian',
    from: 'zhang-bojun',
    to: 'qian-weichang',
    type: '历史事件关联',
    label: '民盟科学规划小组与6月6日六教授会议',
    year: '1957年5—6月',
    evidence: '钱伟长为民盟成员及民盟中央科学规划小组成员，应章伯钧之邀出席1957年6月6日六教授座谈会，事后被指为“章罗联盟在科技高教界骨干”（据《钱伟长自传》及1957年报刊档案）。'
  },
  {
    id: 'e-fei-qian',
    from: 'fei-xiaotong',
    to: 'qian-weichang',
    type: '同事关系',
    label: '清华大学老同事、同属民盟且同涉“六教授会议”',
    year: '1940s—1957',
    evidence: '费孝通与钱伟长早年均就读并执教于清华大学，同为中国民主同盟成员，1957年均因参加6月6日座谈会而遭集中批判，后又同于1979—1980年获改正（据清华大学校史及两人传记）。'
  },
  {
    id: 'e-lu-chu',
    from: 'lu-dingyi',
    to: 'chu-anping',
    type: '历史事件关联',
    label: '中宣部舆论整肃与“党天下”批判',
    year: '1957年6月',
    evidence: '储安平6月1日发表“党天下”发言后，中宣部主管下的《人民日报》等全国媒体迅速展开集中批判，终止《光明日报》改版方向（据1957年6—7月《人民日报》档案）。'
  },
  {
    id: 'e-lu-ding',
    from: 'lu-dingyi',
    to: 'ding-ling',
    type: '政策执行关系',
    label: '中宣部与作协批判“丁陈反党集团”',
    year: '1955—1957',
    evidence: '陆定一主管的中宣部及周扬领导的作协党组在1957年夏季主导了对“丁玲、陈企霞反党集团”的全国性批判与定性（据《人民日报》1957年8月公开报道及《丁玲传》）。'
  },
  {
    id: 'e-ding-ai',
    from: 'ding-ling',
    to: 'ai-qing',
    type: '同事关系',
    label: '延安老战友、中国作协同事与同遭划右牵连',
    year: '1941—1958',
    evidence: '丁玲与艾青自延安时期即为文艺界战友，建国后同在中国作协共事；1957年批判丁玲期间，艾青因拒绝落井下石并与其交往密切而被一并定为右派，两人次年皆下放黑龙江北大荒（据《丁玲传》与高瑛《我和艾青的故事》）。'
  },
  {
    id: 'e-mao-wang',
    from: 'mao-zedong',
    to: 'wang-meng',
    type: '历史事件关联',
    label: '1957年初口头保护小说《组织部新来的青年人》',
    year: '1957年2—3月',
    evidence: '1957年2—3月间毛泽东多次在高层讲话中提及并肯定青年作家王蒙的反官僚主义小说《组织部新来的青年人》，反对一棍子打死；但在1958年基层反右扩大化中王蒙仍被补划为右派（据《毛泽东年谱》及王蒙《半生多事》）。'
  },
  {
    id: 'e-deng-lin',
    from: 'deng-xiaoping',
    to: 'lin-xiling',
    type: '历史事件关联',
    label: '高校整风反右重点批判对象',
    year: '1957年夏—秋',
    evidence: '林希翎作为北京高校鸣放核心学生辩手，在中央反右领导小组统筹的高校反右斗争中被列为全国知名“极右分子”典型并在报刊公开批判（据1957年《人民日报》及邓小平八届三中全会报告背景）。'
  }
];
