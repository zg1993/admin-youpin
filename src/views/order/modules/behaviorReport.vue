<template>
  <el-table
    :data="tableData"
    style="width: 100%"
    border
    :row-class-name="tableRowClassName"
  >
    <el-table-column prop="title" label="详情"> </el-table-column>
    <el-table-column prop="one" label="近1个月"> </el-table-column>
    <el-table-column prop="three" label="近3个月"> </el-table-column>
    <el-table-column prop="six" label="近6个月"> </el-table-column>
    <el-table-column prop="twelve" label="近12个月"> </el-table-column>
    <el-table-column prop="twentyFour" label="近24个月"> </el-table-column>
  </el-table>
</template>

<script>
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  components: {},
  data() {
    return {
      tableData: [],
      tableLayout: [
        [
          "贷款笔数",
          "B22170002",
          "B22170003",
          "B22170004",
          "B22170005",
          "B22170006",
        ],
        [
          "贷款总金额",
          "B22170007",
          "B22170008",
          "B22170009",
          "B22170010",
          "B22170011",
        ],
        [
          "贷款机构数",
          "B22170016",
          "B22170017",
          "B22170018",
          "B22170019",
          "B22170020",
        ],

        [
          "履约贷款总金额", // 还款成功总金额
          "B22170040",
          "B22170041",
          "B22170042",
          "B22170043",
          "B22170044",
        ],
        [
          "履约贷款次数", // 成功扣款笔数
          "B22170045",
          "B22170046",
          "B22170047",
          "B22170048",
          "B22170049",
        ],
        [
          "失败扣款笔数",
          "B22170035",
          "B22170036",
          "B22170037",
          "B22170038",
          "B22170039",
        ],
      ],
    };
  },
  mounted() {},
  methods: {
    reset() {
      this.tableData = [];
    },
    tableRowClassName({ row, rowIndex }) {
      // console.log("rowIndex: ", rowIndex);
      if (3 == rowIndex || 4 == rowIndex) {
        return "blue-row";
      } else if (5 == rowIndex) {
        return "red-row";
      }
    },
    initData() {
      if (this.data.behavior_report_detail) {
        let arr = [];
        for (let row of this.tableLayout) {
          let cell = {
            title: row[0],
            one: this.data.behavior_report_detail[row[1]],
            three: this.data.behavior_report_detail[row[2]],
            six: this.data.behavior_report_detail[row[3]],
            twelve: this.data.behavior_report_detail[row[4]],
            twentyFour: this.data.behavior_report_detail[row[5]],
          };
          arr.push(cell);
        }
        this.tableData = arr;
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

.el-table ::v-deep .red-row {
  color: $color-red;
}
.el-table ::v-deep .blue-row {
  color: $color-blue;
}
</style>
