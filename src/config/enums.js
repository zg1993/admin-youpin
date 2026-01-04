//风控信息的字段含义

export const RiskLevelTag = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
};

export const RiskType = {
  BAIRONG: "bairong", //百融
  XINYAN: "xinyan", //新颜
  TIANCHUANG: "tianchuang", //天创⼤福分
  XUANBEI: "xuanbeilease", // 轩贝租赁信息
  // BILL: "waterBill", // 流水报告
  // CREDIT: "creditauth", // 征信报告

  // LIST: "tsmd",
  TZC: "tzc",
  XY: "xb",
  PAY: "zfxw", // zfxw  支付行为
  FY: "fy",
  SYS: "yys",
  ONLINE: "online",
};

export const RiskTypeDict = {
  [RiskType.XY]: "新颜",
  [RiskType.FY]: "法院",
  [RiskType.SYS]: "三要素",
  [RiskType.ONLINE]: "在网时长",
  [RiskType.TZC]: "探针C",
  [RiskType.PAY]: "支付行为",
};

export const RiskInfo = {
  //申请雷达报告详情 apply_report_detail
  A22160001: "申请准入分", // 0-1000
  A22160002: "申请准入置信度", // 50-100
  A22160003: "申请命中机构数", //0/1/2/3/4/….
  A22160004: "申请命中消金类机构数", //0/1/2/3/4/….
  A22160005: "申请命中网络贷款类机构数", //0/1/2/3/4/….
  A22160006: "机构总查询次数", //0/1/2/3/4/….
  A22160007: "最近一次查询时间", //yyyy-mm示例值:2024-01
  A22160008: "近1个月机构总查询笔数", //0/1/2/3/4/….
  A22160009: "近3个月机构总查询笔数", //0/1/2/3/4/….
  A22160010: "近6个月机构总查询笔数", //0/1/2/3/4/….

  //行为雷达报告详情 behavior_report_detail
  B22170001: "贷款行为分", //380-880
  B22170002: "近1个月贷款笔数", // 0/1/2/3/4/….
  B22170003: "近3个月贷款笔数",

  // 0/1/2/3/4/….
  B22170004: "近6个月贷款笔数",

  //0/1/2/3/4/….
  B22170005: "近12个月贷款笔数",

  //0/1/2/3/4/….
  B22170006: "近24个月贷款笔数",

  //0/1/2/3/4/….
  B22170007: "近1个月贷款总金额",

  B22170008: "近3个月贷款总金额",

  B22170009: "近6个月贷款总金额",

  B22170010: "近12个月贷款总金额",

  B22170011: "近24个月贷款总金额",

  B22170012: "近12个月贷款金额在1k及以下的笔数",

  B22170013: "近12个月贷款金额在1k-3k的笔数",

  B22170014: "近12个月贷款金额在3k-10k的笔数",

  B22170015: "近12个月贷款金额在1w以上的笔数",

  B22170016: "近1个月贷款机构数",

  B22170017: "近3个月贷款机构数",

  B22170018: "近6个月贷款机构数",

  B22170019: "近12个月贷款机构数",

  B22170020: "近24个月贷款机构数",

  B22170021: "近12个月消金类贷款机构数",

  B22170022: "近24个月消金类贷款机构数",

  B22170023: "近12个月网贷类贷款机构数",

  B22170024: "近24个月网贷类贷款机构数",

  B22170025: "近6个月M0+逾期贷款笔数",

  B22170026: "近12个月M0+逾期贷款笔数",

  B22170027: "近24个月M0+逾期贷款笔数",

  B22170028: "近6个月M1+逾期贷款笔数",

  B22170029: "近12个月M1+逾期贷款笔数",

  B22170030: "近24个月M1+逾期贷款笔数",

  B22170031: "近6个月累计逾期金额",

  B22170032: "近12个月累计逾期金额",

  B22170033: "近24个月累计逾期金额",

  B22170034: "正常还款订单数占贷款总订单数比例",

  B22170035: "近1个月失败扣款笔数",

  B22170036: "近3个月失败扣款笔数",

  B22170037: "近6个月失败扣款笔数",

  B22170038: "近12个月失败扣款笔数",

  B22170039: "近24个月失败扣款笔数",

  B22170040: "近1个月履约贷款总金额",

  B22170041: "近3个月履约贷款总金额",

  B22170042: "近6个月履约贷款总金额",

  B22170043: "近12个月履约贷款总金额",

  B22170044: "近24个月履约贷款总金额",

  B22170045: "近1个月履约贷款次数",

  B22170046: "近3个月履约贷款次数",

  B22170047: "近6个月履约贷款次数",

  B22170048: "近12个月履约贷款次数",

  B22170049: "近24个月履约贷款次数",

  B22170050: "最近一次履约距今天数",

  B22170051: "贷款行为置信度",

  //50-100
  B22170052: "贷款已结清订单数",

  B22170053: "信用贷款时长",

  B22170054: "最近一次贷款放款时间",

  //yyyy-mm

  //网贷授信额度 current_report_detail
  C22180001: "网贷授信额度",

  C22180002: "网贷额度置信度",

  C22180003: "网络贷款类机构数",

  C22180004: "网络贷款类产品数",

  C22180005: "网络贷款机构最大授信额度",

  C22180006: "网络贷款机构平均授信额度",

  C22180007: "消金贷款类机构数",

  C22180008: "消金贷款类产品数",

  C22180009: "消金贷款类机构最大授信额度",

  C22180010: "消金贷款类机构平均授信额度",

  C22180011: "消金建议授信额度",

  C22180012: "消金额度置信度",
};

export const RuleCCourtdetail = {
  FAL001: "申请人在法院信息中含有案件流程",
  FAL002: "申请人在法院信息中含有裁判文书",
  FAL003: "申请人在法院信息中含有法院公告",
  FAL004: "申请人在法院信息中含有开庭公告",
  FAL005: "申请人在法院信息中含有曝光台",
  FAL006: "申请人在法院信息中含有网贷黑名单",
  FAL007: "申请人在法院信息中含有执行公告",
  FAL008: "申请人在法院信息中含有失信公告",
  FAL009: "申请人在法院信息中疑似含有案件流程",
  FAL010: "申请人在法院信息中疑似含有裁判文书",
  FAL011: "申请人在法院信息中疑似含有法院公告",
  FAL012: "申请人在法院信息中疑似含有开庭公告",
  FAL013: "申请人在法院信息中疑似含有曝光台",
  FAL014: "申请人在法院信息中疑似含有网贷黑名单",
  FAL015: "申请人在法院信息中疑似含有执行公告",
  FAL016: "申请人在法院信息中疑似含有失信公告",
};

export const DataTypeCourtEnum = {
  ZXGG: "zxgg",
  SHIXIN: "shixin",
  CPWS: "cpws",
  FYGG: "fygg",
  BGT: "bgt",
  KTGG: "ktgg",
  AJLC: "ajlc",
  WDHMD: "wdhmd",
};

export const DataTypeCourt = {
  zxgg: "执行公告",
  shixin: "失信公告",
  cpws: "裁判文书",
  fygg: "法院公告",
  bgt: "曝光台",
  ktgg: "开庭公告",
  ajlc: "案件流程",
  wdhmd: "网贷黑名单",
};

//最终决策结果；策略结果取决于规则、反欺诈风险识别
export const CourtFinallyDecision = {
  Reject: "拒绝",
  "": "无建议",
  Review: "复议",
  Accept: "通过",
};

// export const ColorStatus = {
//   green: "#07c160",
//   red: "#ff4d4f",
//   blue: "#1890ff",
//   gray: "#d7d7d7",
// };

export const TipColorCourtDick = {
  Reject: "danger",
  Accept: "success",
  Review: "warning",
  "": "info",
};

//策略使用事件类型；借款：lend，注册：register，登录：login，提现：cash
export const SceneTypeRiskStrategy = {
  lend: "借款",
  register: "注册",
  login: "登录",
  cash: "提现",
};

//  策略产品类型；返回对应具体编号：100081：线上现金分期；100082：线下现金分期；100084：信用卡（类信用卡）；100085：线上小额现金贷；100086：汽车金融；100087：线下消费分期；100099：其他
export const ProduceTypeRiskStrategy = {
  100081: "线上现金分期",
  100082: "线下现金分期",
  100084: "信用卡（类信用卡）",
  100085: "线上小额现金贷",
  100086: "汽车金融",
  100087: "线下消费分期",
  100099: "其他",
};

//特殊名单
export const TimeListStr = {
  m1: "近1个月",
  m3: "近3个月",
  m6: "近6个月",
  m12: "近12个月",
  m36: "近36个月",
};

export const ListPlatformType = {
  nbank_risk: "非银(含全部非银类型)风险",
  all_risk_cnt: "所有特殊名单",
  all_risk_orgnum: "所有申请机构数量",
  court_bad: "法院失信人",
  court_executed: "法院被执行人",
  bank_bad: "银行(含信用卡)中风险",
  bank_overdue: "银行(含信用卡)一般风险",
  bank_lost: "银行(含信用卡)高风险",
  nbank_bad: "非银(含全部非银类型)中风险",
  nbank_overdue: "非银(含全部非银类型)一般风险",
  nbank_lost: "非银(含全部非银类型)高风险",
  nbank_nsloan_bad: "非银-持牌网络小贷中风险",
  nbank_nsloan_overdue: "非银-持牌网络小贷一般风险",
  nbank_nsloan_lost: "非银-持牌网络小贷高风险",
  nbank_sloan_bad: "非银-持牌小贷中风险",
  nbank_sloan_overdue: "非银-持牌小贷一般风险",
  nbank_sloan_lost: "非银-持牌小贷高风险",
  nbank_cons_bad: "非银-持牌消费金融中风险",
  nbank_cons_overdue: "非银-持牌消费金融一般风险",
  nbank_cons_lost: "非银-持牌消费金融高风险",
  nbank_finlea_bad: "非银-持牌融资租赁中风险",
  nbank_finlea_overdue: "非银-持牌融资租赁一般风险",
  nbank_finlea_lost: "非银-持牌融资租赁高风险",
  nbank_autofin_bad: "非银-持牌汽车金融中风险",
  nbank_autofin_overdue: "非银-持牌汽车金融一般风险",
  nbank_autofin_lost: "非银-持牌汽车金融高风险",
  nbank_other_bad: "非银-其他中风险",
  nbank_other_overdue: "非银-其他一般风险",
  nbank_other_lost: "非银-其他高风险",
};

export const ListType = {
  Rule_name_odr0000331: "近两年命中法院失信人",
  Rule_weight_odr0000331: "近两年命中法院失信人权重",
  Rule_name_odr0000332: "两年前命中法院失信人",
  Rule_weight_odr0000332: "两年前命中法院失信人权重",
  Rule_name_odr0000333: "近两年命中法院被执行人",
  Rule_weight_odr0000333: "近两年命中法院被执行人权重",
  Rule_name_odr0000334: "两年前命中法院被执行人",
  Rule_weight_odr0000334: "两年前命中法院被执行人权重",
  Rule_name_odr0000335: "近两年命中银行高风险",
  Rule_weight_odr0000335: "近两年命中银行高风险权重",
  Rule_name_odr0000336: "两年前命中银行高风险",
  Rule_weight_odr0000336: "两年前命中银行高风险权重",
  Rule_name_odr0000337: "近两年命中银行中风险",
  Rule_weight_odr0000337: "近两年命中银行中风险权重",
  Rule_name_odr0000338: "两年前命中银行中风险",
  Rule_weight_odr0000338: "两年前命中银行中风险权重",
  Rule_name_odr0000339: "近两年命中银行一般风险",
  Rule_weight_odr0000339: "近两年命中银行一般风险权重",
  Rule_name_odr0000340: "两年前命中银行一般风险",
  Rule_weight_odr0000340: "两年前命中银行一般风险权重",
  Rule_name_odr0000341: "近两年命中非银高风险",
  Rule_weight_odr0000341: "近两年命中非银高风险权重",
  Rule_name_odr0000342: "两年前命中非银高风险",
  Rule_weight_odr0000342: "两年前命中非银高风险权重",
  Rule_name_odr0000343: "近两年命中非银中风险",
  Rule_weight_odr0000343: "近两年命中非银中风险权重",
  Rule_name_odr0000344: "两年前命中非银中风险",
  Rule_weight_odr0000344: "两年前命中非银中风险权重",
  Rule_name_odr0000345: "近两年命中非银一般风险",
  Rule_weight_odr0000345: "近两年命中非银一般风险权重",
  Rule_name_odr0000346: "两年前命中非银一般风险",
  Rule_weight_odr0000346: "两年前命中非银一般风险权重",
  Rule_name_odr0000347: "命中银行中风险次数较多",
  Rule_weight_odr0000347: "命中银行中风险次数较多权重",
  Rule_name_odr0000348: "命中银行一般风险次数较多",
  Rule_weight_odr0000348: "命中银行一般风险次数较多权重",
  Rule_name_odr0000349: "命中非银中风险次数较多",
  Rule_weight_odr0000349: "命中非银中风险次数较多权重",
  Rule_name_odr0000350: "命中非银一般风险次数较多",
  Rule_weight_odr0000350: "命中非银一般风险次数较多权重",
};

// ApplyLoanStr 可疑行为 反欺诈规则-借贷意向验证相关字段含义
//['d7', 'm1', 'm3', 'm6', 'd15', 'fst', 'lst', 'm12']
export const TimeLoanStr = {
  d7: "近7天",
  d15: "近15天",
  m1: "近1个月",
  m3: "近3个月",
  m6: "近6个月",
  m12: "近12个月",
  fst: "距最早",
  lst: "距最近",
};

export const TimeLoanStr3C = {
  d3: "近3天",
  d7: "近7天",
  d14: "近14天",
  m1: "近1个月",
  m3: "近3个月",
  m6: "近6个月",
  m12: "近12个月",
};

export const QueryType = {
  id: "身份证",
  cell: "手机号",
};

export const PlatformType = {
  // serviceType 业务类型
  rel: "信用卡（类信用卡）",
  caon: "线上现金分期",
  caoff: "线下现金分期",
  pdl: "线上小额现金贷", // 按身份证号查询，近7天申请线上小额现金贷的次数
  af: "汽车金融",
  coon: "线上消费分期",
  cooff: "线下消费分期",
  oth: "其他的", // 按身份证号查询，近7天申请其他的次数
  //
  bank: "银行机构", // BackType 待补充
  nbank: "非银机构", // NBackType 待补充
};
// console.log(Object.keys(PlatformType));

export const NumToOrgBankMap = {
  allnum: "orgnum",
  tra_allnum: "tra_orgnum",
  ret_allnum: "ret_orgnum",
  week_allnum: "week_orgnum",
  night_allnum: "night_orgnum",
  ca_allnum: "ca_orgnum",
  cf_allnum: "cf_orgnum",
  oth_allnum: "oth_orgnum",
  // 3c
  weekend_allnum: "weekend_orgnum",
  // night_allnum: "night_orgnum",
};

function swapKeyAndVal(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[value] = key;
    return acc;
  }, {});
}
Object.assign(NumToOrgBankMap, swapKeyAndVal(NumToOrgBankMap));

// export const BankClientType = {

// };
export const ClientNBankRowsMap = {
  nbank: "非银汇总",

  sloan: "持牌小贷",
  nsloan: "持牌网络小贷",
  cons: "持牌消费金融",
  finlea: "持牌融资租赁",
  autofin: "持牌汽车金融",
  else: "其他",
};

export const ClientBankRowsMap = {
  bank: "银行汇总",
  tra: "传统银行",
  ret: "网络零售银行",
};

// export const ClientRowsMap = {
//   // bank: "银行汇总",
//   bank: "银行汇总",
//   "bank-tra": "传统银行",
//   "bank-ret": "网络零售银行",
//   nbank: "非银汇总",
//   // nbank: "非银汇总",
//   "nbank-sloan": "持牌小贷",
//   "nbank-nsloan": "持牌网络小贷",
//   "nbank-cons": "持牌消费金融",
//   "nbank-finlea": "持牌融资租赁",
//   "nbank-autofin": "持牌汽车金融",
//   "nbank-else": "其他",
// };

export const BankType = {
  selfnum: "(本机构为银行)申请次数", // 6 single
  allnum: "申请次数", // 1
  tra_allnum: "-传统银行申请次数", // 2
  ret_allnum: "-网络零售银行申请次数", //3
  orgnum: "申请机构数", //1
  tra_orgnum: "-传统银行申请机构数", // 2
  ret_orgnum: "-网络零售银行申请机构数", //3
  tot_mons: "有申请记录月份数", // 7 single
  avg_monnum: "平均每月申请次数(有申请月份平均)", // 8single
  max_monnum: "最大月申请次数", // 9single
  min_monnum: "最小月申请次数", // 10single
  max_inteday: "申请最大间隔天数",
  min_inteday: "申请最小间隔天数",
  week_allnum: "周末申请次数", //4
  week_orgnum: "周末申请机构数", //4
  night_allnum: "夜间申请次数", //5
  night_orgnum: "夜间申请机构数", //5

  // nback 待补充
  ca_allnum: "-现金类分期机构申请次数", //9
  ca_orgnum: "-现金类分期机构申请机构数", //9
  cf_allnum: "-消费类分期机构申请次数", //10
  cf_orgnum: "消费类分期机构申机构数", //10
  oth_allnum: "-其他申请次数", //11
  oth_orgnum: "其他申请机构数", //12
  cons_allnum: "-持牌消费金融机构申请次数", //13
  cons_orgnum: "持牌消费金融机构申请机构数", //13
  // else_allnum: "-其他申请次数", // 文档上有两个相同的（?）
  // else_orgnum: "其他申请机构数",
  finlea_allnum: "", // 暂定 先跳过
  finlea_orgnum: "", //
  nsloan_allnum: "", //
  nsloan_orgnum: "", //
};

// 据最早和最近
export const DayInterval = {
  inteday: "", // 距最早在银行机构申请的间隔天数
  csinteday: "", // 最近开始在银行机构连续申请的持续天数
};

export const NBankType = {};

//3C机构的申请行为
export const COrgMap = {
  tot_mons: "有申请记录月份数",
  avg_monnum: "平均每月申请次数（有申请月份平均）",
  max_monnum: "最大月申请次数",
  min_monnum: "最小月申请次数",
  // 新增
  weekend_allnum: "周末申请次数",
  weekend_orgnum: "周末申请机构数",
  night_allnum: "夜间申请次数",
  night_orgnum: "夜间申请机构数",
};

export const CRowsType = {
  tot_mons: "申请记录月份",
  avg_monnum: "平均每月申请",
  max_monnum: "最大月申请",
  min_monnum: "最小月申请",
};

export const Time3CRowtype = {
  "": "申请汇总",
  weekend: "周末申请",
  night: "夜间申请",
};

export const AbnormalTimetype = {
  "bank-night": "夜间银行",
  "nbank-night": "夜间非银行",
  "bank-week": "周末银行",
  "nbank-week": "周末非银行",
};
// console.log(Object.keys(CRowsType));
