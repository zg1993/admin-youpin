// 用户表共用列和一些共用样式

import { formatMoney } from "@/util/util";
import store from "@/store/index";
import { DeviceTypeDict } from "@/const/enum";

export function cellStyle({ row, column }) {
  if (column.property == "rejectReason" && row.rejectReason == "三要素不匹配") {
    return { color: "red" };
  }
  // directPurchase0rderHm
  if (
    column.property === "placeOrder" &&
    (row.directPurchaseOrderNum > 0 || row.periodizationOrderNum > 0)
  ) {
    return {
      color: "red",
    };
  }
  return {};
}

export const userColumn = [
  {
    label: "渠道",
    prop: "channelName",
    search: true,
    searchSpan: 4,
    formatter: ({ channelName }) => channelName || "平台",

    rules: [
      {
        message: "请输入渠道名称",
        trigger: "blur",
      },
    ],
    type: "select",
    // dicUrl: "/api/blade-channel/channel/dict/list",
    dicData: store.getters.channelList,
    props: {
      label: "name",
      value: "code",
    },
  },
  {
    label: "用户姓名",
    search: true,
    searchSpan: 4,
    clearable: true,
    prop: "realName",
  },
  {
    label: "性别",
    minWidth: 60,
    prop: "sex",
  },
  {
    label: "年龄",
    minWidth: 60,
    prop: "age",
  },

  {
    label: "手机型号",
    prop: "deviceModel",
  },
  {
    label: "设备名称",
    prop: "deviceName",
  },
  {
    label: "设备环境",
    prop: "deviceType",
    searchSpan: 4,
    search: true,
    type: "select",
    dicUrl: "/api/blade-client/client/getDeviceTypeList",
    dicFormatter: (res) => {
      return res?.data?.map((item) => ({
        label: DeviceTypeDict[item] || item,
        value: item,
      }));
    },
  },
  {
    label: "手机号码",
    prop: "phone",
    search: true,
    searchSpan: 4,
    clearable: true,
    slot: true,
    copy: true,
    minWidth: 110,
    rules: [
      {
        message: "请输入手机号码",
        trigger: "blur",
      },
    ],
  },

  {
    label: "创建时间",
    prop: "createTime",
    editDisplay: false,
    minWidth: 90,
    rules: [
      {
        required: false,
        message: "请输入创建时间",
        trigger: "blur",
      },
    ],
  },

  {
    label: "",
    // label: "客户信息",
    prop: "clientExtendInfo",
    children: [
      {
        label: "公司名称",
        minWidth: 120,
        prop: "companyName",

        rules: [{ required: true, message: "请输入公司名称" }],
        bind: "clientExtendInfo.companyName",
      },
      {
        label: "家庭住址",
        minWidth: 140,
        prop: "familyAddress",

        bind: "clientExtendInfo.familyAddress",
      },
      {
        label: "雇佣时间",
        minWidth: 80,
        prop: "employTime",
        bind: "clientExtendInfo.employTime",
      },
      {
        label: "常驻城市",
        minWidth: 120,
        prop: "residentCity",
        bind: "clientExtendInfo.residentCity",
      },
      {
        label: "产权房",
        minWidth: 130,
        prop: "residenceHouse",
        bind: "clientExtendInfo.residenceHouse",
        overHidden: true,
        showOverflowTooltip: true,
      },
      {
        label: "京东白条",
        minWidth: 80,
        prop: "jdWhiteBar",
        bind: "clientExtendInfo.jdWhiteBar",
      },
      {
        label: "花呗",
        minWidth: 80,
        prop: "aliTokio",
        bind: "clientExtendInfo.aliTokio",
      },
      {
        label: "逾期记录",
        minWidth: 80,
        prop: "overdueRecord",
        bind: "clientExtendInfo.overdueRecord",
        type: "select",
        dicData: [
          {
            label: "否",
            value: "0",
          },
          {
            label: "是",
            value: "1",
          },
        ],
      },
    ],
  },
  {
    label: "芝麻分",
    minWidth: 80,
    prop: "sesameSeeds",
  },

  // {
  //   label: "审核通过时间",
  //   minWidth: 100,
  //   prop: "authTime",
  //   editDisplay: false,
  //   rules: [
  //     {
  //       required: false,
  //       message: "请输入审核通过时间",
  //       trigger: "blur",
  //     },
  //   ],
  // },
  {
    label: "实名认证",
    prop: "isAuth",
    type: "select",
    editDisplay: false,
    search: true,
    searchSpan: 4,
    clearable: true,
    slot: true,
    dicData: [
      {
        label: "未认证",
        value: 0,
      },
      {
        label: "已认证",
        value: 1,
      },
    ],
  },

  // {
  //   label: "状态",
  //   prop: "isDisabled",
  //   type: "select",
  //   search: false,
  //   editDisplay: false,
  //   dicData: [
  //     {
  //       label: "正常",
  //       value: 0,
  //     },
  //     {
  //       label: "拉黑",
  //       value: 1,
  //     },
  //   ],
  // },
  {
    label: "人脸认证",
    prop: "faceAuth",
    type: "select",
    search: true,
    searchSpan: 4,
    clearable: true,
    editDisplay: false,
    slot: true,
    dicData: [
      {
        label: "未认证",
        value: 0,
      },
      {
        label: "已认证",
        value: 1,
      },
    ],
  },
  // {
  //   label: "行业黑名单",
  //   prop: "industryBlacklist",
  //   minWidth: 90,
  //   type: "select",
  //   search: true,
  //   searchSpan: 4,
  //   clearable: true,
  //   editDisplay: false,
  //   slot: true,
  //   dicData: [
  //     { label: "未命中", value: 0 },
  //     { label: "命中", value: 1 },
  //     { label: "未认证", value: -1 },
  //   ],
  // },
  {
    label: "风控结果",
    prop: "isRisk",
    type: "select",
    search: true,
    searchSpan: 4,
    clearable: true,
    editDisplay: false,
    slot: true,
    dicData: [
      { label: "通过", value: 1 },
      { label: "未通过", value: 0 },
      { label: "未认证", value: -1 },
    ],
  },
  {
    label: "命中规则",
    prop: "rejectReason",
    slot: true,
    copy: true,
    minWidth: 120,
    overHidden: true,
    showOverflowTooltip: true,
    editDisplay: false,
    viewDisplay: false,
  },
  // {
  //   label: "账号状态",
  //   prop: "status",
  //   // slot: true,
  //   type: "select",
  //   disabled: true,
  //   dicData: [
  //     { label: "正常", value: 1 },
  //     { label: "已注销", value: -1 },
  //   ],
  // },
];
