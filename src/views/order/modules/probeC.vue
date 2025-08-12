<template>
  <div class="main">
    <div v-if="Object.keys(data).length">
      <div class="report">
        探针C查询结果：<span :class="`result${data.result_code}`">{{
          resultDic[data.result_code] || "无"
        }}</span>
      </div>
      <el-row :gutter="20">
        <el-col
          v-for="(item, index) in arr"
          :key="index"
          :span="item.span ?? 8"
        >
          <div class="item">
            <div class="item-header">{{ item.text }}</div>
            <div
              class="item-content"
              :class="{ 'item-color': item.value !== null }"
            >
              {{ item.value == null ? "无" : item.value + item.unit }}
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <el-empty description="未获取探针C信息" size="100" v-else></el-empty>
  </div>
</template>
<script>
export default {
  name: "probeC",
  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      arr: [],
      resultDic: {
        1: "逾期未还款",
        2: "正常履约",
        3: "逾期又还款",
        4: "无法确认",
      },
    };
  },
  mounted() {},
  computed: {},
  methods: {
    reset() {
      this.arr = [];
    },
    init() {
      const probeInfo = [
        { text: "最大逾期金额", value: this.data.max_overdue_amt, unit: "元" },
        { text: "最长逾期天数", value: this.data.max_overdue_days, unit: "天" },
        {
          text: "最近逾期时间",
          value: this.data.latest_overdue_time,
          unit: "",
        },
        {
          text: "最大履约金额",
          value: this.data.max_performance_amt,
          unit: "元",
        },
        {
          text: "最近履约时间",
          value: this.data.latest_performance_time,
          unit: "",
        },
        { text: "履约笔数", value: this.data.count_performance, unit: "" },
        {
          text: "当前逾期机构数",
          value: this.data.currently_overdue,
          unit: "个",
          span: 6,
        },
        {
          text: "当前履约机构数",
          value: this.data.currently_performance,
          unit: "个",
          span: 6,
        },
        {
          text: "异常还款机构数",
          value: this.data.acc_exc,
          unit: "个",
          span: 6,
        },
        { text: "睡眠机构数", value: this.data.acc_sleep, unit: "个", span: 6 },
      ];
      this.$set(this, "arr", probeInfo);
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        if (Object.keys(newVal).length) {
          console.log("watch: newvaleu", newVal);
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
.report {
  line-height: 1.5;
  font-size: 16px;
  .result1 {
    color: #ff0000;
  }
  .result2 {
    color: #40bf9c;
  }
  .result3 {
    color: #419eff;
  }
}
.item {
  text-align: center;
  padding: 16px;
  line-height: 1.5;
  background: #f6f6f6;
  border-radius: 2px;
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.1);
  margin-top: 12px;
  font-size: 20px;
  &-header {
    font-weight: blod;
    color: #333;
  }
  &-color {
    color: #419eff;
  }
}
</style>
