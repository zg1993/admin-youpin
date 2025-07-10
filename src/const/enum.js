// 通用 1是 0否
const CommonWhetherEnum = {
  YES: 1,
  NO: 0,
};

// 是否通过风控 0未通过 1通过 -1初始状态（用户还未认证）
const IsRiskEnum = {
  INIT: -1,
  PASS: 1,
  NOPASS: 0,
};

const IsRiskDict = {
  [IsRiskEnum.INIT]: "未认证",
  [IsRiskEnum.PASS]: "通过",
  [IsRiskEnum.NOPASS]: "未通过",
};

// '支付宝授权状态 1已授权 2未授权',
const AlipayAuthEnum = {
  AUTH: 1,
  UNAUTH: 2,
};

//'人脸认证 0未认证 1已认证',
const FaceAuthEunm = {
  UNAUTH: 0,
  AUTH: 1,
};

// 实名认证 '0 未认证 1已经认证',
const IsAuthEnum = {
  UNAUTH: 0,
  AUTH: 1,
};

//  最初约定值，后面已修改
//  '行业黑名单：0通过 1不通过'
// const IndustryBlackEnum = {
//   PASS: 0,
//   NOPASS: 1,
// };

//运营管理 添加商品的的类型（app里的首页，商品分类，钱包，我的）
const GoodsAppTypeEnum = {
  HOME: 1, // 首页
  CLASSIFY: 2, // 分类
  WALLET: 3, // 钱包
  MINE: 4, // 我的
  MEMBER: 5, // 会员中心
};

const GoodsAppTypeDict = {
  [GoodsAppTypeEnum.HOME]: "首页",
  // [GoodsAppTypeEnum.CLASSIFY]: "商品分类",
  [GoodsAppTypeEnum.WALLET]: "钱包",
  [GoodsAppTypeEnum.MINE]: "我的",
  [GoodsAppTypeEnum.MEMBER]: "会员中心",
};

const PayTypeEnum = {
  INSTALLMENT: 0,
  FULL: 1,
};
const PayTypeDict = {
  [PayTypeEnum.INSTALLMENT]: "分期订单号",
  [PayTypeEnum.FULL]: "全额支付",
};

const BillApproveTypeEnum = {
  MODIFY: "1",
  DELAY: "2",
  END: "3",
  OFFLINE: "4",
};
const BillApproveTypeDict = {
  [BillApproveTypeEnum.MODIFY]: "修改账单分期金额",
  [BillApproveTypeEnum.DELAY]: "延迟账单到期",
  [BillApproveTypeEnum.END]: "完结账单",
  [BillApproveTypeEnum.OFFLINE]: "线下履约",
};

// state 审批状态
const ApproveStatusEnum = {
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  PENDING: "PENDING",
};
const ApproveStatusDict = {
  [ApproveStatusEnum.APPROVED]: "审批通过",
  [ApproveStatusEnum.REJECTED]: "审批拒绝",
  [ApproveStatusEnum.PENDING]: "待审批",
};

const PayModelEnum = {
  PERIOD: 0,
  FULL: 1,
};
const PayModelDict = {
  [PayModelEnum.PERIOD]: "分期",
  [PayModelEnum.FULL]: "全款",
};
const OrderStatusEnum = {
  APPROVING: 1,
  REJECT: 2,
  SIGNING: 3,
  PAYING: 4,
  SENDING: 5,
  RECEIVING: 6,
  CONTRACTING: 7,
  CANCELED: 8,
};
const OrderStatusDict = {
  [OrderStatusEnum.APPROVING]: "待审核",
  [OrderStatusEnum.REJECT]: "审核拒绝",
  [OrderStatusEnum.SIGNING]: "待签合同",
  [OrderStatusEnum.PAYING]: "待支付",
  [OrderStatusEnum.SENDING]: "待发货",
  [OrderStatusEnum.RECEIVING]: "待收货",
  [OrderStatusEnum.CONTRACTING]: "合约中",
  [OrderStatusEnum.CANCELED]: "已取消",
};
const PayChannelModelEnum = {
  SESAME: 0,
  HFB: 1,
};
const PayChannelModelDict = {
  [PayChannelModelEnum.SESAME]: "芝麻免押",
  [PayChannelModelEnum.HFB]: "汇付宝",
};
const PayStatusEnum = {
  UNPAY: 0,
  PAYING: 1,
  PAYED: 2,
  PAYFAIL: 3,
};
const PayStatusDict = {
  [PayStatusEnum.UNPAY]: "未支付",
  [PayStatusEnum.PAYING]: "支付中",
  [PayStatusEnum.PAYED]: "支付成功",
  [PayStatusEnum.PAYFAIL]: "支付失败",
};
const CouponTypeEnum = {
  DIRECT: "1",
  CARD: "2",
  PHONE: "3",
};
const CouponTypeDict = {
  [CouponTypeEnum.DIRECT]: "直充",
  [CouponTypeEnum.CARD]: "卡密",
  [CouponTypeEnum.PHONE]: "话费",
};
const CouponStatusEnum = {
  UP: 1,
  DOWN: 0,
};
const CouponStatusDict = {
  [CouponStatusEnum.UP]: "上架",
  [CouponStatusEnum.DOWN]: "下架",
};
const CouponProcessStatusEnum = {
  RECHARGE: "recharge",
  SUCCESS: "success",
  FAIL: "fail",
};
const CouponProcessStatusDict = {
  [CouponProcessStatusEnum.RECHARGE]: "处理中",
  [CouponProcessStatusEnum.SUCCESS]: "处理成功",
  [CouponProcessStatusEnum.FAIL]: "失败",
};
const SupportPlatformTypeEnum = {
  IOS: 1,
  ANDROID: 2,
  H5: 3,
  WECHAT: 4,
  ALIAPY: 5,
};
const SupportPlatformTypeDict = {
  [SupportPlatformTypeEnum.IOS]: "IOS",
  [SupportPlatformTypeEnum.ANDROID]: "ANDROID",
  [SupportPlatformTypeEnum.H5]: "H5",
  [SupportPlatformTypeEnum.WECHAT]: "微信小程序",
  [SupportPlatformTypeEnum.ALIAPY]: "支付宝小程序",
};
// 商品的状态
const GoodsStatusEnum = {
  SALE: 1,
  STORAGE: 2,
  MANUSCRIPT: 3,
};
const GoodsStatusDict = {
  [GoodsStatusEnum.SALE]: "销售中",
  [GoodsStatusEnum.STORAGE]: "仓库中",
  [GoodsStatusEnum.MANUSCRIPT]: "草稿",
};
const ChannelStatusEnum = {
  ACTIVE: 1,
  DEACTIVE: 2,
};
const ChannelStatusDict = {
  [ChannelStatusEnum.ACTIVE]: "启用",
  [ChannelStatusEnum.DEACTIVE]: "停用",
};
const TrackStatusEnum = {
  UNTRACK: 0,
  TRACKED: 1,
};
const TrackStatusDict = {
  [TrackStatusEnum.UNTRACK]: "未跟进",
  [TrackStatusEnum.TRACKED]: "已跟进",
};

const NotifyStatusEnum = {
  UNREAD: 1,
  READED: 2,
};
const NofityTypeEnum = {
  TELE: 0, // 电销
  ORDER: 1, // 审核订单
  BANGKOU: 2, // 邦扣相关
};

const IndustryBlacklistEnum = {
  MISS: 0,
  HIT: 1,
  UNAUTH: -1,
};
const IndustryBlacklistDict = {
  [IndustryBlacklistEnum.MISS]: "未命中",
  [IndustryBlacklistEnum.HIT]: "命中",
  [IndustryBlacklistEnum.UNAUTH]: "未认证",
};

const DeviceTypeEnum = {
  WEB: "web",
  APP: "app",
  WECHAT: "wechat",
  MOBILE: "mobile",
  DESKTOP: "desktop",
};
const DeviceTypeDict = {
  [DeviceTypeEnum.WEB]: "APP-H5",
  [DeviceTypeEnum.APP]: "APP",
  [DeviceTypeEnum.WECHAT]: "微信",
  [DeviceTypeEnum.MOBILE]: "移动端",
  [DeviceTypeEnum.DESKTOP]: "桌面",
};
const RisklevelEnum = {
  SS: 1,
  S: 2,
  A: 3,
  B: 4,
  C: 5,
  REJECT: 999,
};
const RisklevelDict = {
  [RisklevelEnum.SS]: "S+",
  [RisklevelEnum.S]: "S",
  [RisklevelEnum.A]: "A",
  [RisklevelEnum.B]: "B",
  [RisklevelEnum.C]: "C",
  [RisklevelEnum.REJECT]: "拒绝",
};
const RiskTextEnum = {
  SS: 1,
  S: 2,
  A: 3,
  B: 4,
  C: 5,
  REJECT: 999,
};
const RiskTextDict = {
  [RiskTextEnum.SS]: "极低风险",
  [RiskTextEnum.S]: "低风险",
  [RiskTextEnum.A]: "正常风险",
  [RiskTextEnum.B]: "高风险",
  [RiskTextEnum.C]: "极高风险",
  [RiskTextEnum.REJECT]: "拒绝",
};

const RisklevelColor = {
  [RisklevelEnum.SS]: "#4CAF50",
  [RisklevelEnum.S]: "#00a680",
  [RisklevelEnum.A]: "#409EFF",
  [RisklevelEnum.B]: "#FFC107",
  [RisklevelEnum.C]: "#F44336",
  [RisklevelEnum.REJECT]: "rgb(240 26 10)",
};
const ContractTypeEnum = {
  AIQIAN: 1,
  FUQIANG: 2,
  YONGCHUAN: 3,
};
const ContractTypeDict = {
  [ContractTypeEnum.AIQIAN]: "爱签",
  [ContractTypeEnum.FUQIANG]: "赋强黄金公证",
  [ContractTypeEnum.YONGCHUAN]: "永川公证",
};
const ExamineStatusEnum = {
  UNASSIGN: 1,
  ASSIGNED: 2,
};
const ExamineStatusDict = {
  [ExamineStatusEnum.UNASSIGN]: "未分配",
  [ExamineStatusEnum.ASSIGNED]: "已分配",
};
const ExamineResultEnum = {
  UNEXAMINE: 1,
  EXAMINED: 2,
};
const ExamineResultDict = {
  [ExamineResultEnum.UNEXAMINE]: "未审核",
  [ExamineResultEnum.EXAMINED]: "已审核",
};
const OperatorResultEnum = {
  CONSISTENT: 1,
  INCONSISTENT: 2,
  NOTFOUND: 3,
};
const OperatorResultDict = {
  [OperatorResultEnum.CONSISTENT]: "一致",
  [OperatorResultEnum.INCONSISTENT]: "不一致",
  [OperatorResultEnum.NOTFOUND]: "未找到",
};
const OperatorTypeEnum = {
  CT: 1,
  CU: 2,
  CM: 3,
  OTHER: 4,
};
const OperatorTypeDict = {
  [OperatorTypeEnum.CT]: "电信",
  [OperatorTypeEnum.CU]: "联通",
  [OperatorTypeEnum.CM]: "移动",
  [OperatorTypeEnum.OTHER]: "其它运营商",
};
export {
  OperatorTypeEnum,
  OperatorTypeDict,
  OperatorResultEnum,
  OperatorResultDict,
  ExamineResultEnum,
  ExamineResultDict,
  ExamineStatusEnum,
  ExamineStatusDict,
  ContractTypeEnum,
  ContractTypeDict,
  RisklevelColor,
  RiskTextEnum,
  RiskTextDict,
  RisklevelEnum,
  RisklevelDict,
  DeviceTypeEnum,
  DeviceTypeDict,
  IndustryBlacklistEnum,
  IndustryBlacklistDict,
  NofityTypeEnum,
  NotifyStatusEnum,
  TrackStatusEnum,
  TrackStatusDict,
  ChannelStatusEnum,
  ChannelStatusDict,
  GoodsStatusEnum,
  GoodsStatusDict,
  SupportPlatformTypeEnum,
  SupportPlatformTypeDict,
  CouponProcessStatusEnum,
  CouponProcessStatusDict,
  CouponStatusEnum,
  CouponStatusDict,
  CouponTypeEnum,
  CouponTypeDict,
  PayStatusEnum,
  PayStatusDict,
  PayChannelModelEnum,
  PayChannelModelDict,
  OrderStatusEnum,
  OrderStatusDict,
  PayModelEnum,
  PayModelDict,
  ApproveStatusEnum,
  ApproveStatusDict,
  BillApproveTypeDict,
  BillApproveTypeEnum,
  PayTypeDict,
  PayTypeEnum,
  GoodsAppTypeDict,
  GoodsAppTypeEnum,
  CommonWhetherEnum,
  IsRiskEnum,
  IsRiskDict,
  AlipayAuthEnum,
  FaceAuthEunm,
  IsAuthEnum,
  // IndustryBlackEnum,
};
