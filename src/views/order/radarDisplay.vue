<template>
  <div class="main">
    <div class="header">
      <div class="header-title">全景雷达报告</div>
      <!-- <div class="header-date">报告生成时间：{{ updateTime }}</div> -->
    </div>
    <div class="subtitle">多头查询报告</div>
    <progress-radar :data="data" class="region"></progress-radar>
    <div class="subtitle">信用现状报告</div>
    <query-report class="region" :data="data"></query-report>
    <credit-report class="region" :data="data"></credit-report>
    <loan-table class="region" :data="data"></loan-table>
    <div class="subtitle">行为雷达报告详情</div>
    <behavior-report class="region" :data="data"></behavior-report>
  </div>
</template>

<script>
import behaviorReport from "./modules/behaviorReport.vue";
import creditReport from "./modules/creditReport.vue";
import loanTable from "./modules/loanTable.vue";
import progressRadar from "./modules/progressRadar.vue";
import queryReport from "./modules/queryReport.vue";
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
    updateTime: { type: String },
  },
  components: {
    behaviorReport,
    creditReport,
    loanTable,
    progressRadar,
    queryReport,
  },
  data() {
    return {};
  },
  mounted() {
    // console.log("radar: ", this.data);
  },
  methods: {},
  watch: {},
};
</script>

<style lang="scss" scoped>
.region {
  margin-bottom: 20px;
}
.header {
  display: flex;
  &-title {
    color: #303133;
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 10px;
  }
  &-date {
    color: #999;
    margin-left: 10px;
  }
}
.subtitle {
  color: #333;
  text-align: center;
  margin: 16px 0;
}
</style>
