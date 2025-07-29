<template>
  <el-table :data="tableData" style="width: 100%" border>
    <el-table-column prop="title" label=""> </el-table-column>
    <el-table-column prop="one" label="1k及以下"> </el-table-column>
    <el-table-column prop="three" label="1-3k"> </el-table-column>
    <el-table-column prop="ten" label="3-10k"> </el-table-column>
    <el-table-column prop="many" label="1W以上">
      <template slot-scope="scope">
        <span :style="{ color: '#ff0000' }">{{ scope.row.many }}</span>
      </template>
    </el-table-column>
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
    };
  },
  mounted() {},
  methods: {
    reset() {
      this.tableData = [];
    },
    initData() {
      if (this.data.behavior_report_detail) {
        this.tableData = [
          {
            title: "近12个月贷款金额范围内的贷款笔数",
            one: this.data.behavior_report_detail["B22170012"],
            three: this.data.behavior_report_detail["B22170013"],
            ten: this.data.behavior_report_detail["B22170014"],
            many: this.data.behavior_report_detail["B22170015"],
          },
        ];
      }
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

<style lang="scss" scoped></style>
