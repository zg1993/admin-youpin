<template>
  <div class="home">
    <!-- <el-descriptions title="探针C" direction="vertical" :column="4" border>
      <el-descriptions-item
        :label="item.label"
        v-for="(item, index) in arrProbeC1"
        :key="index"
        ><span class="red">{{
          item.value != "" ? item.value : "/"
        }}</span></el-descriptions-item
      >
    </el-descriptions> -->
    <el-descriptions title="" :column="3" border style="width: 100%">
      <el-descriptions-item
        :label="item.label"
        v-for="(item, index) in arrProbeC2"
        :key="index"
        ><span class="red">{{
          item.value != ""
            ? item.value ?? "/"
            : PayConfig[item.label]
            ? data[PayConfig[item.label]] != -1
              ? data[PayConfig[item.label]]
              : "/"
            : "/"
        }}</span></el-descriptions-item
      >
    </el-descriptions>
  </div>
</template>
<script>
import PayConfig from "@/config/payType.json";

// 1： 成功 ；2： 失败 ；-1：  未命中
const PayStatus = {
  1: "成功",
  2: "失败",
  "-1": "未命中",
};
// 1:(0,7];2:(7,15];3:(15,30];4:(30,60];5:(60,90];6:(90,120];7:(120,150];8:(150,180];9:(180,360];10:(360,+);-1：未命中
const DateRange = {
  1: "(0,7]",
  2: "(7,15]",
  3: "(15,30]",
  4: "(30,60]",
  5: "(60,90]",
  6: "(90,120]",
  7: "(120,150]",
  8: "(150,180]",
  9: "(180,360]",
  10: "(360,+)",
};
export default {
  name: "PayTable",
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  data() {
    return {
      PayConfig,
      arr: [],
      arrProbeC1: [],
      arrProbeC2: [],
    };
  },
  mounted() {
    // this.init();
  },
  computed: {},
  methods: {
    init() {
      this.arrProbeC1 = [
        { label: "探查结果", value: "" },
        { label: "最大逾期金额", value: "" },
        { label: "最长逾期天数", value: "" },
        { label: "最近逾期时间", value: "" },
        {
          label: "当前逾期机构数",
          value: this.data[PayConfig["近2年总还款失败机构数"]],
        },
        {
          label: "当前履约机构数",
          value: this.data[PayConfig["近2年总还款成功机构数"]],
        },
        {
          label: "异常还款机构数",
          value: this.data[PayConfig["近2年总还款失败机构数"]],
        },
        { label: "睡眠机构数", value: "" },
        { label: "最近履约时间", value: "" },
        {
          label: "履约笔数",
          value: this.data[PayConfig["近2年总还款成功次数"]],
        },
        { label: "最大履约金额", value: "" },
        { label: "", value: " " },
      ];
      this.arrProbeC2 = [
        {
          label: "最近一次信用卡还款成功距今天数",
          value:
            DateRange[this.data[PayConfig["最近一次信用卡还款成功距今天数"]]],
        },
        { label: "历史持有银行卡数", value: "" },
        {
          label: "最近一次借款距今天数",
          value: DateRange[this.data[PayConfig["最近一次借款距今天数"]]],
        },
        {
          label: "最近一次信用卡还款失败距今天数",
          value:
            DateRange[this.data[PayConfig["最近一次信用卡还款失败距今天数"]]],
        },
        { label: "当前活跃银行卡数", value: "" },
        {
          label: "最近一次还款成功距今天数",
          value: DateRange[this.data[PayConfig["最近一次还款成功距今天数"]]],
        },
        {
          label: "当前最后一笔还款状态",
          value: PayStatus[this.data[PayConfig["当前最后一笔还款状态"]]],
        },
        { label: "历史持有手机号数", value: "" },
        {
          label: "最近一次还款失败距今天数",
          value: DateRange[this.data[PayConfig["最近一次还款失败距今天数"]]],
        },
        {
          label: "最近一次查验距今天数",
          value: DateRange[this.data[PayConfig["最近一次查验距今天数"]]],
        },
        { label: "当前活跃手机号数", value: "" },
        { label: "", value: " " },
      ];
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        // console.log("watchProbeC----");
        if (Object.keys(newVal).length) {
          this.init();
        } else {
          this.reset();
        }
      },
    },
  },
};
</script>
<style scoped lang="scss">
.red {
  color: red;
}
.green {
  color: green;
}
.blue {
  color: blue;
}
</style>
