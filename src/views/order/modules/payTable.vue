<template>
  <div class="main">
    <el-table
      :data="arr1"
      border
      style="width: 100%"
      :span-method="spanMethod1"
      :cell-style="cellStyle1"
      :row-style="rowStyle1"
      :header-cell-style="centerStyle"
    >
      <el-table-column
        align="center"
        :prop="`row${index + 1}`"
        :label="item.label"
        :minWidth="item.width ?? '100'"
        v-for="(item, index) in table1"
        :key="index"
      >
      </el-table-column>
    </el-table>
    <el-table
      :data="arr2"
      border
      style="width: 100%"
      :span-method="spanMethod2"
      :cell-style="cellStyle2"
      :row-style="rowStyle1"
      :header-cell-style="centerStyle"
    >
      <el-table-column
        align="center"
        :prop="`row${index + 1}`"
        :label="item.label"
        :minWidth="item.width ?? '100'"
        v-for="(item, index) in table1"
        :key="index"
      >
      </el-table-column>
    </el-table>
    <el-table
      :data="arr3"
      border
      style="width: 100%"
      :span-method="spanMethod3"
      :cell-style="cellStyle3"
      :row-style="rowStyle1"
      :header-cell-style="centerStyle"
    >
      <el-table-column
        align="center"
        :prop="`row${index + 1}`"
        :label="item.label"
        :minWidth="item.width ?? '100'"
        v-for="(item, index) in table1"
        :key="index"
      >
      </el-table-column>
    </el-table>
    <el-table
      :data="arr4"
      border
      style="width: 100%"
      :span-method="spanMethod4"
      :cell-style="cellStyle4"
      :row-style="rowStyle1"
      :header-cell-style="centerStyle"
    >
      <el-table-column
        align="center"
        :prop="`row${index + 1}`"
        :label="item.label"
        :minWidth="item.width ?? '100'"
        v-for="(item, index) in table1"
        :key="index"
      >
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
import PayConfig from "@/config/payType.json";
// 1(0,200)2 [200,400)、3 [400,600)4 [600,800)、5 [800,1000)6 [1000, 1500)7 [1500,2000)8 [2000,2500)9[2500,3000)10 [3000,3500)11[3500,4000)12[4000,4500)
// 13[4500,5000)14 [5000,6000)15 [6000,7000)16 [7000,8000)17 [8000,9000)18 [9000,10000)
// 19 [10000,20000)
// 20[20000,30000)
// 21 [30000,40000)
// 22 [40000,50000)
// 23[50000.+

const LevelRepay = {
  1: "(0,200)",
  2: "[200,400)",
  3: "[400,600)",
  4: "[600,800)",
  5: "[800,1000)",
  6: "[1000, 1500)",
  7: "[1500,2000)",
  8: "[2000,2500)",
  9: "[2500,3000)",
  10: "[3000,3500)",
  11: "[3500,4000)",
  12: "[4000,4500)",
  13: "[4500,5000)",
  14: "[5000,6000)",
  15: "[6000,7000)",
  16: " [7000,8000)",
  17: "[8000,9000)",
  18: "[9000,10000)",
  19: "[10000,20000)",
  20: "[20000,30000)",
  21: "[30000,40000)",
  22: "[40000,50000)",
  23: "[50000.+)",
};

export default {
  name: "PayTable",
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  data() {
    return {
      centerStyle: { textAlign: "center" },
      PayConfig,
      // arr1: [{row1: '', row2: '', row3: '', row4: '', row5:'',row6:'', row7:'',row8:'',row9:""}],
      arr1: [],
      arr2: [],
      arr3: [],
      arr4: [],

      table1: [
        { label: "一级类目", key: "" },
        { label: "二级类目", key: "", width: 140 },
        { label: "详情", key: "", width: 200 },
        { label: "近7天", key: "" },
        { label: "近1个月", key: "" },
        { label: "近3个月", key: "" },
        { label: "近6个月", key: "" },
        { label: "近1年", key: "" },
        { label: "近2年", key: "" },
      ],
      row3Arr2: [
        "总还款机构数",
        "总新增还款机构数",
        "在银行的还款成功机构数",
        "在消费金融的还款成功机构数",
        "在其他机构的还款成功机构数",
        "总还款成功机构数",
        "总新增还款成功机构数",
        "在银行的还款失败机构数",
        "在消费金融的还款失败机构数",
        "在其他机构的还款失败机构数",
        "总还款失败机构数",
        "总新增还款失败机构数",
        "在银行的还款成功等级",
        "在消费金融的还款成功等级",
        "在其他机构的还款成功等级",
        "还款成功等级",
        "在银行的还款失败等级",
        "在消费金融的还款失败等级",
        "在其他机构的还款失败等级",
        "还款失败等级",
        "最大还款成功等级",
        "最大还款失败等级",
      ],
      row3Arr1: [
        "在银行的查验次数",
        "在消费金融的查验次数",
        "在其他机构的查验次数",
        "总查验次数",
        "在银行的查验机构数",
        "在消费金融的查验机构数",
        "在其他机构的查验机构数",
        "总查验机构数",
        "总查验天数",
        "在银行的还款成功次数",
        "在消费金融的还款成功次数",
        "在其他机构的还款成功次数",
        "总还款成功次数",
        "在银行的还款失败次数",
        "在消费金融的还款失败次数",
        "在其他机构的还款失败次数",
        "总还款失败次数",
        "在银行的还款失败-余额不足次数占比",
        "在消费金融的还款失败-余额不足次数占比",
        "在其他机构的还款失败-余额不足次数占比",
        "总还款失败-余额不足次数占比",
      ],
      row3Arr3: [
        "在银行的借款次数",
        "在消费金融的借款次数",
        "在其他机构的借款次数",
        "总借款次数",
        "月均借款次数",
        "在银行的借款机构数",
        "在消费金融的借款机构数",
        "在其他机构的借款机构数",
        "总借款机构数",
        "总新增借款机构数",
        "在银行的借款等级",
        "在消费金融的借款等级",
        "在其他机构的借款等级",
        "借款等级",
        "最大借款等级",
        "总借款天数",
        "信用卡还款成功次数",
        "信用卡还款失败次数",
        "信用卡还款成功等级",
        "信用卡还款失败等级",
        "信用卡还款机构数",
        "信用卡还款成功机构数",
        "信用卡还款失败机构数",
        "信用卡新增还款机构数",
        "信用卡新增还款成功机构数",
        "信用卡新增还款失败机构数",
      ],
      row3Arr4: [
        "总逾期次数",
        "总逾期机构数",
        "逾期等级",
        "逾期天数30天及以内的逾期等级",
        "逾期天数30-60天的逾期等级",
        "逾期天数60-90天的逾期等级",
        "逾期天数90天以上的逾期等级", // 6
        "在银行的还款成功次数/近2年在银行的还款成功次数",
        "在消费金融的还款成功次数/近2年在消费金融的还款成功次数",
        "在其他机构的还款成功次数/近2年在其他机构的还款成功次数",
        "总还款成功次数/近2年总还款成功次数",
        "在银行的还款失败次数/近2年在银行的还款失败次数",
        "在消费金融的还款失败次数/近2年在消费金融的还款失败次数",
        "在其他机构的还款失败次数/近2年在其他机构的还款失败次数",
        "总还款失败次数/近2年总还款失败次数",
        // "在银行的借款次数/近1年在银行的借款次数",
        // "在银行的还款成功次数/近2年在银行的还款成功次数",
        // "在消费金融的还款成功次数/近2年在消费金融的还款成功次数",
        // "在其他机构的还款成功次数/近2年在其他机构的还款成功次数",
        // "总还款成功次数/近2年总还款成功次数",
        // "在银行的还款失败次数/近2年在银行的还款失败次数",
        // "在消费金融的还款失败次数/近2年在消费金融的还款失败次数",
        // "在其他机构的还款失败次数/近2年在其他机构的还款失败次数",
        // "总还款失败次数/近2年总还款失败次数",
        "在银行的借款次数/近1年在银行的借款次数",
        "在消费金融的借款次数/近1年在消费金融的借款",
        "在其他机构的借款次数/近1年在其他机构的借款",
        "总借款次数/近1年总借款次数",
        "查贷比",
        "信贷活跃频次 全部事件数", // 29
      ],
      table2: [],
    };
  },
  mounted() {
    // this.generateData();
    // this.init();
  },
  computed: {},
  methods: {
    reset() {
      this.arr1 = [];
      this.arr2 = [];
      this.arr3 = [];
      this.arr4 = [];
      this.arr5 = [];
    },
    cellStyle4({ row, rowIndex, columnIndex }) {
      if (columnIndex > 2) {
        if (
          rowIndex == 0 ||
          rowIndex == 1 ||
          rowIndex == 10 ||
          rowIndex == 14 ||
          rowIndex == 18 ||
          rowIndex == 19
        ) {
          return { color: "red" };
        } else if (rowIndex == 2 || rowIndex == 20) {
          return { color: "blue" };
        } else {
          return { color: "green" };
        }
      } else if (columnIndex == 2) {
        if (
          row.row3 == "总逾期机构数" ||
          row.row3 == "逾期天数30天及以内的逾期等级" ||
          row.row3 == "总还款成功次数/近2年总还款成功次数" ||
          row.row3 == "总还款失败次数/近2年总还款失败次数" ||
          row.row3 == "总借款次数/近1年总借款次数" ||
          row.row3 == "信贷活跃频次 全部事件数"
        ) {
          return { background: "#f2f9ec" };
        } else if (
          row.row3 == "总逾期次数" ||
          row.row3 == "逾期等级" ||
          row.row3 == "查贷比"
        ) {
          return { background: "#fcf5e8" };
        }
      }
    },
    cellStyle3({ row, rowIndex, columnIndex }) {
      if (columnIndex > 2) {
        if (
          rowIndex == 3 ||
          rowIndex == 8 ||
          rowIndex == 10 ||
          rowIndex == 16 ||
          rowIndex == 20 ||
          rowIndex == 22
        ) {
          return { color: "red" };
        } else if (
          rowIndex == 5 ||
          rowIndex == 10 ||
          rowIndex == 15 ||
          rowIndex == 18 ||
          rowIndex == 22 ||
          rowIndex == 24 ||
          rowIndex == 16
        ) {
          return { color: "blue" };
        } else {
          return { color: "green" };
        }
      } else if (columnIndex == 2) {
        if (
          row.row3 == "月均借款次数" ||
          row.row3 == "总新增借款机构数" ||
          row.row3 == "借款等级" ||
          row.row3 == "总借款天数" ||
          row.row3 == "信用卡新增还款机构数" ||
          row.row3 == "信用卡新增还款失败机构数" ||
          row.row3 == "信用卡还款成功机构数"
        ) {
          return { background: "#f2f9ec" };
        } else if (
          row.row3 == "总借款次数" ||
          row.row3 == "总借款机构数" ||
          row.row3 == "最大借款等级" ||
          row.row3 == "信用卡还款机构数" ||
          row.row3 == "信用卡还款失败机构数" ||
          row.row3 == "信用卡新增还款成功机构数"
        ) {
          return { background: "#fcf5e8" };
        }
      }
    },
    cellStyle2({ row, rowIndex, columnIndex }) {
      if (columnIndex > 2) {
        if (
          rowIndex == 0 ||
          rowIndex == 5 ||
          rowIndex == 10 ||
          rowIndex == 15 ||
          rowIndex == 20
        ) {
          return { color: "red" };
        } else if (
          rowIndex == 1 ||
          rowIndex == 6 ||
          rowIndex == 11 ||
          rowIndex == 19 ||
          rowIndex == 21
        ) {
          return { color: "blue" };
        } else {
          return { color: "green" };
        }
      } else if (columnIndex == 2) {
        if (
          row.row3 == "总新增还款机构数" ||
          row.row3 == "总新增还款成功机构数" ||
          row.row3 == "总新增还款失败机构数" ||
          row.row3 == "还款成功等级" ||
          row.row3 == "最大还款成功等级-余额不足次数占比"
        ) {
          return { background: "#f2f9ec" };
        } else if (
          row.row3 == "总还款机构数" ||
          row.row3 == "总还款成功机构数" ||
          row.row3 == "总还款失败机构数" ||
          row.row3 == "还款失败等级" ||
          row.row3 == "最大还款失败等级"
        ) {
          return { background: "#fcf5e8" };
        }
      }
    },
    cellStyle1({ row, rowIndex, columnIndex }) {
      if (columnIndex > 2) {
        if (
          rowIndex == 3 ||
          rowIndex == 7 ||
          rowIndex == 12 ||
          rowIndex == 16 ||
          rowIndex == 20
        ) {
          return { color: "red" };
        } else if (rowIndex == 8) {
          return { color: "blue" };
        } else {
          return { color: "green" };
        }
      } else if (columnIndex == 2) {
        if (
          row.row3 == "总查验次数" ||
          row.row3 == "总查验天数" ||
          row.row3 == "总还款成功次数" ||
          row.row3 == "总还款失败次数" ||
          row.row3 == "总还款失败-余额不足次数占比"
        ) {
          return { background: "#f2f9ec" };
        } else if (row.row3 == "总查验机构数") {
          return { background: "#fcf5e8" };
        }
      }
    },
    spanMethod4({ rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        if (rowIndex == 0) {
          return [7, 1];
        } else if (rowIndex == 7) {
          return [23, 1];
        } else {
          return [0, 0];
        }
      } else if (columnIndex == 1) {
        if (rowIndex == 0) {
          return [1, 1];
        } else if (rowIndex == 1) {
          return [1, 1];
        } else if (rowIndex == 2) {
          return [5, 1];
        } else if (rowIndex == 7) {
          return [8, 1];
        } else if (rowIndex == 15) {
          return [4, 1];
        } else if (rowIndex == 19) {
          return [1, 1];
        } else if (rowIndex == 20) {
          return [1, 1];
        } else {
          return [0, 0];
        }
      }
    },
    spanMethod3({ rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        if (rowIndex == 0) {
          return [16, 1];
        } else if (rowIndex == 16) {
          return [10, 1];
        } else {
          return [0, 0];
        }
      } else if (columnIndex == 1) {
        if (rowIndex == 0) {
          return [5, 1];
        } else if (rowIndex == 5) {
          return [5, 1];
        } else if (rowIndex == 10) {
          return [5, 1];
        } else if (rowIndex == 15) {
          return [1, 1];
        } else if (rowIndex == 16) {
          return [2, 1];
        } else if (rowIndex == 18) {
          return [2, 1];
        } else if (rowIndex == 20) {
          return [6, 1];
        } else {
          return [0, 0];
        }
      }
    },
    spanMethod2({ rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        if (rowIndex == 0) {
          return [this.row3Arr2.length, 1];
        } else {
          return [0, 0];
        }
      } else if (columnIndex == 1) {
        if (rowIndex == 0) {
          return [12, 1];
        } else if (rowIndex == 12) {
          return [10, 1];
        } else {
          return [0, 0];
        }
      }
    },
    spanMethod1({ rowIndex, columnIndex }) {
      if (columnIndex == 0) {
        if (rowIndex == 0) {
          return [9, 1];
        } else if (rowIndex == 9) {
          return [12, 1];
        } else {
          return [0, 0];
        }
      } else if (columnIndex == 1) {
        if (rowIndex == 0) {
          return [4, 1];
        } else if (rowIndex == 4) {
          return [4, 1];
        } else if (rowIndex == 8) {
          return [1, 1];
        } else if (rowIndex == 9) {
          return [12, 1];
        } else {
          return [0, 0];
        }
      }
    },
    generateData() {
      this.row3Arr1.forEach((text, row) => {
        let ele = {};
        this.table1.forEach((item, col) => {
          let headerTitle = item.label;
          let key = `row${col + 1}`;
          if (col == 0) {
            if (row < 9) {
              ele[key] = "贷前查验";
            } else {
              ele[key] = "信贷还款";
            }
          } else if (col == 1) {
            if (row < 4) {
              ele[key] = "查验次数";
            } else if (row < 8) {
              ele[key] = "查验机构数";
            } else if (row == 8) {
              ele[key] = "查验天数";
            } else {
              ele[key] = "还款次数";
            }
          } else if (col == 2) {
            ele[key] = text;
          } else {
            let textKey = headerTitle + text;
            ele[key] = PayConfig[textKey]
              ? this.data[PayConfig[textKey]] != -1
                ? this.data[PayConfig[textKey]]
                : "/"
              : "×";
            if (
              textKey.endsWith("占比") &&
              ele[key] != "×" &&
              ele[key] != "/"
            ) {
              ele[key] = `${(ele[key] * 100).toFixed(2)}%`;
            }
          }
        });
        this.arr1.push(ele);
      });
      this.row3Arr2.forEach((text, row) => {
        let ele = {};
        this.table1.forEach((item, col) => {
          let headerTitle = item.label;
          let key = `row${col + 1}`;
          if (col == 0) {
            ele[key] = "信贷还款";
          } else if (col == 1) {
            if (row < 11) {
              ele[key] = "还款机构数";
            } else {
              ele[key] = "还款等级";
            }
          } else if (col == 2) {
            ele[key] = text;
          } else {
            let textKey = headerTitle + text;
            ele[key] = PayConfig[textKey]
              ? this.data[PayConfig[textKey]] != -1
                ? this.data[PayConfig[textKey]]
                : "/"
              : "×";

            if (
              textKey.endsWith("等级") &&
              ele[key] != "×" &&
              ele[key] != "/"
            ) {
              ele[key] = LevelRepay[ele[key]];
            }
          }
        });
        this.arr2.push(ele);
      });
      // console.log("ssssss: ", this.arr2);
      this.row3Arr3.forEach((text, row) => {
        let ele = {};
        this.table1.forEach((item, col) => {
          let headerTitle = item.label;
          let key = `row${col + 1}`;
          if (col == 0) {
            console.log("key: ", key);
            if (row < 16) {
              ele[key] = "信贷放款";
            } else {
              ele[key] = "信用卡还款";
            }
          } else if (col == 1) {
            if (row < 5) {
              ele[key] = "借款次数";
            } else if (row < 10) {
              ele[key] = "借款机构数";
            } else if (row < 15) {
              ele[key] = "借款等级";
            } else if (row == 15) {
              ele[key] = "借款天数";
            } else if (row < 18) {
              ele[key] = "信用卡还款次数";
            } else if (row < 20) {
              ele[key] = "信用卡还款等级";
            } else {
              ele[key] = "信用卡还款机构数";
            }
          } else if (col == 2) {
            ele[key] = text;
          } else {
            let textKey = headerTitle + text;
            ele[key] = PayConfig[textKey]
              ? this.data[PayConfig[textKey]] != -1
                ? this.data[PayConfig[textKey]]
                : "/"
              : "×";
            if (
              textKey.endsWith("等级") &&
              ele[key] != "×" &&
              ele[key] != "/"
            ) {
              ele[key] = LevelRepay[ele[key]];
            }
          }
        });
        this.arr3.push(ele);
      });

      this.row3Arr4.forEach((text, row) => {
        let ele = {};
        this.table1.forEach((item, col) => {
          let headerTitle = item.label;
          let key = `row${col + 1}`;
          if (col == 0) {
            console.log("key: ", key);
            if (row < 6) {
              ele[key] = "信用恶化";
            } else {
              ele[key] = "客群活跃趋势";
            }
          } else if (col == 1) {
            if (row < 1) {
              ele[key] = "逾期次数";
            } else if (row < 2) {
              ele[key] = "逾期机构数";
            } else if (row < 7) {
              ele[key] = "逾期等级";
            } else if (row < 15) {
              ele[key] = "客群活跃趋势_还款次数";
            } else if (row < 19) {
              ele[key] = "客群活跃趋势_借款次数";
            } else if (row < 20) {
              ele[key] = "查验贷款比例";
            } else {
              ele[key] = "信贷活跃频次";
            }
          } else if (col == 2) {
            ele[key] = text;
          } else {
            let textKey = headerTitle + text;
            ele[key] = PayConfig[textKey]
              ? this.data[PayConfig[textKey]] != -1
                ? this.data[PayConfig[textKey]]
                : "/"
              : "×";
            if (
              textKey.endsWith("等级") &&
              ele[key] != "×" &&
              ele[key] != "/"
            ) {
              ele[key] = LevelRepay[ele[key]];
            }
            if (
              (textKey.includes("/") || textKey.includes("查贷比")) &&
              ele[key] != "×" &&
              ele[key] != "/"
            ) {
              ele[key] = `${(ele[key] * 100).toFixed(2)}%`;
            }
          }
        });
        this.arr4.push(ele);
      });
    },
    init() {
      this.arr1 = [];
      this.arr2 = [];
      this.arr3 = [];
      this.arr4 = [];

      this.generateData();
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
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
<style scoped lang="scss"></style>
