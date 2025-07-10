<template>
  <div class="main">
    <el-card class="progress">
      <div class="progress-wrapper">
        <span class="left-text">{{ label }}</span>
        <el-progress
          class="right-progress"
          :text-inside="true"
          :stroke-width="30"
          :percentage="score"
          :format="formatScore"
          :color="colorRanges"
        ></el-progress>
      </div>
    </el-card>
    <!-- <el-card class="tip">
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
    </el-card> -->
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
      label: "分数",
      score: "10",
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
    // console.log("progress radar mounted: ", this.data);
  },
  methods: {
    init() {
      //         {
      //     "msg": null,
      //     "code": 200,
      //     "data": {  //存放关键信息
      //         "score": "43.6" // code 200时显示分数， 其它的时候不确定
      //     },
      //     "meta": {
      //         "sn": "MTc0NjM0NTUzNTEyODg3NzAw",
      //         "flag": 1
      //     }
      // }
      let code = this.data?.code;
      // console.log("score", this.data?.data?.score);
      if (200 == code) {
        this.score = this.data?.data?.score;
        // this.score = 60;
      } else if (code == 4001) {
        this.msg = this.data?.msg;
      }
      // console.log("this.score: ", this.score);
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
