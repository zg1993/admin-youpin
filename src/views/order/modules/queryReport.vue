<template>
  <div class="main">
    <div class="header card">
      <div class="header-sum">
        机构总查询次数 <span class="title-unit">{{ total }}</span>
      </div>
      <el-divider></el-divider>
      <div class="header-frequency">
        <el-statistic
          :value="parseInt(item.num)"
          :title="item.text"
          v-for="(item, index) in queryFrequencyList"
          :key="index"
        >
          <template slot="suffix">
            <span class="like"> 次 </span>
          </template>
        </el-statistic>
      </div>
    </div>

    <div class="card" v-for="(item, index) in arr" :key="index">
      <div class="header-sum">{{ item.text }}</div>
      <el-divider></el-divider>
      <div class="header-frequency">
        <span class="title-unit">{{ item.num }}</span>
      </div>
    </div>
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
      total: 0,
      arr: [
        // { text: "查询机构数", num: "4家" },
        // { text: "查询消费金融类机构费", num: "1次" },
        // { text: "查询网贷类机构数", num: "0家" },
      ],
      queryFrequencyList: [],
    };
  },
  mounted() {},
  methods: {
    reset() {
      this.total = 0;
      this.arr = [];
      this.queryFrequencyList = [];
    },
    initData() {
      if (this.data?.apply_report_detail) {
        this.total = this.data.apply_report_detail["A22160006"];
        this.queryFrequencyList = [
          {
            text: "最近一个月",
            num: this.data.apply_report_detail["A22160008"],
          },
          {
            text: "最近三个月",
            num: this.data.apply_report_detail["A22160009"],
          },
          {
            text: "最近六个月",
            num: this.data.apply_report_detail["A22160010"],
          },
        ];
        this.arr = [
          {
            text: "查询机构数",
            num: this.data.apply_report_detail["A22160003"] + "家",
          },
          {
            text: "查询消费金融类机构费",
            num: this.data.apply_report_detail["A22160004"] + "次",
          },
          {
            text: "查询网贷类机构数",
            num: this.data.apply_report_detail["A22160005"] + "家",
          },
        ];
      } else {
        this.reset();
      }
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        if (Object.keys(newVal).length) {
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
.main {
  display: flex;
  justify-content: center;
  text-align: center;
  color: $color-title;
  font-size: 24px;
  .card + .card {
    margin-left: 20px;
  }
  .card {
    width: calc((100% - 400px - 60px) / 3);
    background-color: $color-bg;
    padding: 20px;
    border-radius: 2px;
    box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.1);
  }
  display: flex;
  .header {
    width: 400px !important;
    display: flex;
    align-items: center;
    flex-direction: column;
    // gap: 20px;
    &-frequency {
      font-size: 16px;
      gap: 40px;
      display: flex;
      justify-content: center;
      ::v-deep .el-statistic {
        .head {
          color: $color-title;
          // font-size: 16px;
        }
        .con {
          color: $color-blue;
        }
        // font-size: 16px;
        // color: $color-title;
      }
    }
  }
}
.title-unit {
  color: $color-blue;
  font-size: 24px;
}
</style>
