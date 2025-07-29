<template>
  <div class="main">
    <el-card class="progress">
      <div
        class="progress-wrapper"
        v-for="(item, index) in processList"
        :key="index"
      >
        <span class="left-text">{{ item.title }}</span>
        <el-progress
          class="right-progress"
          :text-inside="true"
          :stroke-width="18"
          :percentage="item.handlePct(item.score)"
          :format="item.foramtPct"
          :color="colorRanges"
        ></el-progress>
      </div>
    </el-card>
    <el-card class="tip">
      <div slot="header" class="clearfix">
        <span>温馨提示</span>
      </div>
      <div>
        申请准⼊分:1-1000<br />
        申请准⼊置信度:50-100<br />
        贷款⾏为分:1-1000<br />
        贷款⾏为置信度：1-100<br />
        分值越高，用户可信度越高
      </div>
    </el-card>
    <!-- <div class="progress-wrapper">
      <span class="left-text">申请准⼊分：1-1000分</span>
      <el-progress
        class="right-progress"
        :text-inside="true"
        :stroke-width="18"
        :percentage="score / 10"
        :format="formatScore"
      ></el-progress>
    </div>
    <div class="progress-wrapper">
      <span class="left-text">申请准⼊置信度：50-100分</span>
      <el-progress
        class="right-progress"
        :text-inside="true"
        :stroke-width="18"
        :percentage="score / 10"
        :format="formatScore"
      ></el-progress>
    </div>
    <div class="progress-wrapper">
      <span class="left-text">贷款⾏为分：1-1000分</span>
      <el-progress
        class="right-progress"
        :text-inside="true"
        :stroke-width="18"
        :percentage="score / 10"
        :format="formatScore"
      ></el-progress>
    </div>
    <div class="progress-wrapper">
      <span class="left-text">贷款⾏为置信度：1-100分</span>
      <el-progress
        class="right-progress"
        :text-inside="true"
        :stroke-width="18"
        :percentage="score / 10"
        :format="formatScore"
      ></el-progress>
    </div> -->
  </div>
</template>

<script>
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  components: {},
  data() {
    return {
      processList: [],
      colorRanges: [
        { color: "#F56C6C", percentage: 40 },
        { color: "#E6A23C", percentage: 60 },
        { color: "#409EFF", percentage: 80 },
        { color: "#67C23A", percentage: 100 },
      ],
    };
  },
  mounted() {
    // console.log("progress radar mounted: ", this.data);
  },
  methods: {
    reset() {
      this.processList = [];
    },
    initPorcessList() {
      if (this.data.apply_report_detail || this.data.behavior_report_detail) {
        this.processList = [
          {
            title: "申请准⼊分：1-1000分",
            handlePct: this.handlePctThousand,
            foramtPct: this.data.apply_report_detail
              ? this.formatScoreThousand
              : this.formatScoreEmpty,
            score: this.data.apply_report_detail
              ? this.data.apply_report_detail["A22160001"]
              : 0,
          },
          {
            title: "申请准⼊置信度：50-100分",
            handlePct: (s) => s,
            foramtPct: this.data.apply_report_detail
              ? this.formatScore
              : this.formatScoreEmpty,
            score: this.data.apply_report_detail
              ? this.data.apply_report_detail["A22160002"]
              : 0,
          },
          {
            title: "贷款⾏为分：1-1000分",
            handlePct: this.handlePctThousand,
            foramtPct: this.data.behavior_report_detail
              ? this.formatScoreThousand
              : this.formatScoreEmpty,
            score: this.data.behavior_report_detail
              ? this.data.behavior_report_detail["B22170001"]
              : 0,
          },
          {
            title: "贷款⾏为置信度：1-100分",
            handlePct: (s) => s,
            foramtPct: this.data.behavior_report_detail
              ? this.formatScore
              : this.formatScoreEmpty,
            score: this.data.behavior_report_detail
              ? this.data.behavior_report_detail["B22170051"]
              : 0,
          },
        ];
      } else {
        this.reset();
      }
    },
    handlePctThousand(score) {
      return score / 10;
    },
    formatScore(pct) {
      return `${pct}分`;
    },
    formatScoreThousand(pct) {
      return `${pct * 10}分`;
    },
    formatScoreEmpty(pct) {
      return "暂未查询到相关数据";
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        // console.log("watch progressRadar: ", newVal);
        if (Object.keys(newVal).length) {
          this.initPorcessList();
        } else {
          this.reset();
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.main {
  display: flex;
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
  gap: 2px;
  .left-text {
    white-space: nowrap;
    width: 180px;
  }
  .right-progress {
    flex: 1;
  }
}
</style>
