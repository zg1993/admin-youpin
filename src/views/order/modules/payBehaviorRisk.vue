<template>
  <div class="main">
    <el-card class="progress">
      <div class="progress-wrapper">
        <span class="left-text">{{ label }}</span>
        <el-progress
          class="right-progress"
          :text-inside="true"
          :stroke-width="30"
          :percentage="scorePercentage"
          :format="formatScore"
          :color="colorRanges"
        ></el-progress>
        <!-- <span v-else>未命中</span> -->
      </div>
      <div class="tip-text">
        提示：取值范围：[300，900]，未命中输出-1；分数越高风险越低
      </div>
    </el-card>
    <pay-probe-c :data="data" style="margin-top: 20px"></pay-probe-c>
    <pay-table :data="data" style="margin-top: 20px"></pay-table>
  </div>
</template>

<script>
import PayConfig from "@/config/payType.json";
import payProbeC from "./payProbeC.vue";
import payTable from "./payTable.vue";
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  components: { payProbeC, payTable },
  data() {
    return {
      PayConfig,
      label: "支付行为评分",
      score: 300,
      msg: "",
      colorRanges: [
        { color: "#F56C6C", percentage: 40 },
        { color: "#E6A23C", percentage: 60 },
        { color: "#409EFF", percentage: 80 },
        { color: "#67C23A", percentage: 100 },
      ],
    };
  },
  mounted() {
    console.log("pay mounted: ", this.data, PayConfig["近1个月查贷比"]);
  },
  methods: {
    init() {
      // console.log("score", this.data?.data?.score);
      this.score = this.data?.ppcm_behav_score;
      // this.score = -1;
      // console.log("this.score: ", this.score);
    },
    handlePctThousand(score) {
      return score / 10;
    },
    formatScore(pct) {
      return `${this.score}分`;
    },
    formatScoreThousand(pct) {
      return `${pct * 10}分`;
    },
    // formatScoreEmpty() {
    //   return "暂未查询到相关数据";
    // },
  },
  computed: {
    scorePercentage() {
      return ((this.score - 300) / (900 - 300)) * 100;
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        if (Object.keys(newVal).length) {
          // console.log("---init watch");
          this.init();
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.main {
  min-height: 500px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  .progress {
    flex: 1;
  }
  .tip {
    width: 24%;

    ::v-deep .el-card__body {
      display: flex;
      justify-content: center;
      align-items: center;
      line-height: 1.4;
      color: #999;
      height: 90%;
    }
  }
}

.progress-wrapper + .progress-wrapper {
  margin-top: 20px;
}
.progress-wrapper {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  //   justify-content: center;
  gap: 2px;
  .left-text {
    white-space: nowrap;
    width: 100px;
  }
  .right-progress {
    flex: 1;
  }
}
.tip-text {
  color: #999;
  margin-top: 20px;
}
</style>
