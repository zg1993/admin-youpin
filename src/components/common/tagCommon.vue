<template>
  <div>
    <el-tag :type="tagType">{{ tagText }}</el-tag>
  </div>
</template>

<script>
import {
  ApproveStatusEnum,
  ApproveStatusDict,
  PayStatusEnum,
  PayStatusDict,
  CouponStatusDict,
  CouponStatusEnum,
  CouponProcessStatusDict,
  CouponProcessStatusEnum,
  IsRiskDict,
  IsRiskEnum,
  TrackStatusDict,
  TrackStatusEnum,
  CommonWhetherEnum,
  IndustryBlacklistEnum,
  IndustryBlacklistDict,
  GoodsStatusEnum,
  GoodsStatusDict,
} from "@/const/enum.js";
const success = "success"; // green
const info = "info"; // grey
const warning = "warning"; // yellow
const danger = "danger"; // red
const blue = "";

const commonStyle = {
  [CommonWhetherEnum.YES]: success,
  [CommonWhetherEnum.NO]: danger,
};

// state 审批状态
const relation = {
  goodsStatus: [
    GoodsStatusDict,
    {
      [GoodsStatusEnum.MANUSCRIPT]: info,
      [GoodsStatusEnum.SALE]: success,
      [GoodsStatusEnum.STORAGE]: warning,
    },
  ],
  industryBlacklist: [
    IndustryBlacklistDict,
    {
      [IndustryBlacklistEnum.HIT]: danger,
      [IndustryBlacklistEnum.MISS]: success,
      [IndustryBlacklistEnum.UNAUTH]: info,
    },
  ],
  isTrack: [
    TrackStatusDict,
    {
      [TrackStatusEnum.TRACKED]: success,
      [TrackStatusEnum.UNTRACK]: info,
    },
  ],
  isRisk: [
    IsRiskDict,
    {
      [IsRiskEnum.INIT]: info,
      [IsRiskEnum.NOPASS]: danger,
      [IsRiskEnum.PASS]: success,
    },
  ],
  couponProcessStatue: [
    CouponProcessStatusDict,
    {
      [CouponProcessStatusEnum.FAIL]: danger,
      [CouponProcessStatusEnum.RECHARGE]: blue,
      [CouponProcessStatusEnum.SUCCESS]: success,
    },
  ],
  couponStatue: [
    CouponStatusDict,
    {
      [CouponStatusEnum.UP]: success,
      [CouponStatusEnum.DOWN]: info,
    },
  ],
  state: [
    ApproveStatusDict,
    {
      [ApproveStatusEnum.APPROVED]: success,
      [ApproveStatusEnum.REJECTED]: danger,
      [ApproveStatusEnum.PENDING]: blue,
    },
  ],
  payStatus: [
    PayStatusDict,
    {
      [PayStatusEnum.PAYED]: success,
      [PayStatusEnum.PAYFAIL]: danger,
      [PayStatusEnum.PAYING]: blue,
      [PayStatusEnum.UNPAY]: info,
    },
  ],
};

export default {
  props: {
    value: {
      type: [String, Number],
      default: "APPROVED",
    },
    // 后端返回records里的字段名称 （column里prop）
    name: {
      type: String,
      default: "",
      required: true,
    },
    // 直接指定显示文字
    text: {
      type: String,
      default: "",
    },
    // 直接指定颜色
    tagColor: {
      type: String,
      default: "",
    },

    // 不指定则使用该页面配置的
    textDict: {
      // key-字段值 value-对应显示文字
      type: Object,
      default: () => ({}),
    },
    // 不指定则使用该页面配置的 key-字段值 value-tag的type类型
    tagDict: {
      type: Object,
      default: () => ({}),
    },
    // 通用的样式 0 1， 0 danger 1 success 一般这个取dicData
    dicData: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      tagTextDict: {},
      tagColorDict: {},
      // tagType: "info",
      // tagText: "成功",
    };
  },
  mounted() {
    let value = relation[this.name];
    // 通用样式暂时支持 0 和 1
    if (this.dicData.length == 2 && !value) {
      const res = {};
      this.dicData.forEach((item) => {
        res[item.value] = item.label;
      });
      this.tagTextDict = res;
      this.tagColorDict = commonStyle;
    } else {
      if (Object.keys(this.tagDict).length) {
        this.tagTextDict = this.textDict;
        this.tagColorDict = this.tagDict;
      } else {
        this.tagTextDict = value[0];
        this.tagColorDict = value[1];
      }
    }
  },
  watch: {},
  computed: {
    tagText() {
      return this.text || this.tagTextDict[this.value] || this.value;
    },
    tagType() {
      return this.tagColor || this.tagColorDict[this.value] || "";
    },
  },
};
</script>

<style lang="scss" scoped></style>
