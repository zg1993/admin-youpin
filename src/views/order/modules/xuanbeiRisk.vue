<template>
  <div class="main">
    <el-card class="progress">
      <el-descriptions title="轩贝分数" :column="2" border>
        <el-descriptions-item label="score1_1">{{
          scoreData.score1_1
        }}</el-descriptions-item>
        <el-descriptions-item label="score1_2">{{
          scoreData.score1_2
        }}</el-descriptions-item>
        <el-descriptions-item label="score2_2_3">
          {{ scoreData.score2_2_3 }}
        </el-descriptions-item>
        <el-descriptions-item label="score2_2_4">{{
          scoreData.score2_2_4
        }}</el-descriptions-item>
      </el-descriptions>
    </el-card>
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
      scoreData: {
        score2_2_3: 0,
        score2_2_4: 0,
        score1_2: 0,
        score1_1: 0,
      },
      msg: "",
    };
  },
  mounted() {
    // console.log("progress radar mounted: ", this.data);
  },
  methods: {
    init() {
      //       {
      //     "code": 200,
      //     "msg": null,
      //     "meta": {
      //         "sn": "MTc0NjQzMjYzODgwNjUyNzY2",
      //         "flag": 1
      //     },
      //     "data": {
      //         "score2_2_3": 0.2444,
      //         "score2_2_4": 0.3444,
      //         "score1_2": 0.3444,
      //         "score1_1": 0.2444
      //     }
      // }

      let code = this.data?.code;
      if (200 == code) {
        this.scoreData = this.data.data;
      } else if (code == 4001) {
        this.msg = this.data?.msg;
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
        if (Object.keys(newVal).length) {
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
    width: 80px;
  }
  .right-progress {
    flex: 1;
  }
}
</style>
