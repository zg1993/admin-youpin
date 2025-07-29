<template>
  <div class="main">
    <div class="card" v-for="(item, index) in arr" :key="index">
      <div class="card-title">{{ item.text }}</div>
      <div :class="item.class">{{ item.value }}</div>
    </div>
  </div>
</template>

<script>
import { RiskInfo } from "@/config/enums";
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  components: {},
  data() {
    return {
      RiskInfo,
      arr: [],
      // 已放款贷款笔数 可能需要计算
      // 贷款已结清订单数
      // 信用贷款时长
      // 最近⼀次贷款放款时间
      // 最近⼀次履约距今天数
      // 正常还款订单数占贷款总订单数⽐例
      // 近6个⽉M0+逾期贷款笔数
      // 近12个⽉M0+逾期贷款笔数
      // 近24个⽉M0+逾期贷款笔数
      // 近6个⽉M1+逾期贷款笔数
      // 近12个⽉M1+逾期贷款笔数
      // 近24个⽉M1+逾期贷款笔数
      // 近6个⽉累计逾期⾦额
      // 近12个⽉累计逾期⾦额
      // 近24个⽉累计逾期⾦额
      keyList: [
        { key: "B22170006", text: "已放款贷款笔数" }, //近24个月贷款笔数
        { key: "B22170052" },
        { key: "B22170053" },
        { key: "B22170054" },
        { key: "B22170050" },
        { key: "B22170034" },
        { key: "B22170025", color: "red" },
        { key: "B22170026", color: "red" },
        { key: "B22170027", color: "red" },
        { key: "B22170028", color: "red" },
        { key: "B22170029", color: "red" },
        { key: "B22170030", color: "red" },
        { key: "B22170031", color: "red" },
        { key: "B22170032", color: "red" },
        { key: "B22170033", color: "red" },
      ],
    };
  },
  mounted() {},
  methods: {
    reset() {
      this.arr = [];
    },
    initData() {
      let arr = [];
      for (let item of this.keyList) {
        let key = item.key;
        let text = this.RiskInfo[key];
        if (item.text) {
          text = item.text;
        }
        if (this.data.behavior_report_detail) {
          let value = this.data.behavior_report_detail[key];
          let element = { text, value };
          if (item.color) {
            element["class"] = item.color;
          }
          arr.push(element);
        }
      }
      this.arr = arr;
      // console.log(this.arr);
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        if (newVal?.behavior_report_detail) {
          this.initData();
        } else {
          this.reset();
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped>
$color-blue: #419eff;
$color-red: #ff0000;
$color-bg: #f6f6f6;
$color-title: #333;
$box-space: 18px;
.main {
  // width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-left: calc(-1 *#{$box-space}/ 2);
  margin-right: calc(-1 *#{$box-space}/ 2);

  .card {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 0 0 calc(33.333% - #{$box-space});
    margin: 0 calc(#{$box-space}/ 2) $box-space calc(#{$box-space}/ 2);
    background-color: $color-bg;
    padding: 20px;
    border-radius: 2px;
    box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.1);
    &-title {
      margin-bottom: 10px;
    }
    .red {
      color: $color-red;
    }
  }
}
</style>
