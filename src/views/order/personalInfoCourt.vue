<template>
  <div class="court">
    <el-descriptions
      class="desc"
      title="法院风险信息"
      :column="3"
      :size="size"
      border
    >
      <el-descriptions-item>
        <template slot="label"> 风险建议 </template>
        <el-tag :type="TipColorCourtDick[InfoVer?.final_decision || '']">
          {{
            InfoVer?.final_decision
              ? CourtFinallyDecision[InfoVer?.final_decision] || "--"
              : "--"
          }}</el-tag
        >
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 最终决策权重 </template>
        {{ InfoVer?.final_weight || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 依赖子产品的code详情 </template>
        <!-- {{ data.resultMsg }} -->
        <!-- {{ codeDetail?.CourtDetail || "--" }} -->
        {{
          codeDetail?.CourtDetail ? formatMoney(codeDetail.CourtDetail) : "--"
        }}
      </el-descriptions-item>
    </el-descriptions>
    <!-- 执行公告 -->
    <el-table
      :header-cell-style="{ 'background-color': '#f5f5f5', color: '#666' }"
      :data="list"
      style="width: 100%"
      v-if="list.length"
    >
      <el-table-column type="index" label="序号" width="60"></el-table-column>
      <el-table-column prop="sortTimeString" label="审结日期" width="180">
      </el-table-column>
      <el-table-column prop="dataType" label="类型" width="120">
        <template #default="{ row }">{{
          DataTypeCourt[row.dataType] || row.datatype
        }}</template>
      </el-table-column>
      <el-table-column
        prop="matchRatio"
        label="匹配度"
        width="120"
      ></el-table-column>
      <el-table-column prop="body" label="摘要说明" show-overflow-tooltip>
      </el-table-column>

      <el-table-column fixed="right" label="操作" width="120">
        <template slot-scope="scope">
          <el-button @click="showDetail(scope.row)" type="text" size="small"
            >查看</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <el-empty description="暂无法院风险信息" size="100" v-else></el-empty>

    <!-- <el-dialog
      title="title"
      :visible.sync="dialogVisible"
      class="detailCourt"
    ></el-dialog> -->
    <court-detail-dialog ref="detailRef"></court-detail-dialog>
  </div>
</template>

<script>
import {
  RuleCCourtdetail,
  DataTypeCourt,
  CourtFinallyDecision,
  TipColorCourtDick,
} from "@/config/enums";
import courtDetailDialog from "./courtDetailDialog.vue";
import { formatMoney } from "@/util/util";
export default {
  props: {
    courtData: { type: Object, required: true, default: () => ({}) },
  },
  components: { courtDetailDialog },
  data() {
    return {
      formatMoney,
      list: [], //执行公告列表
      InfoVer: {}, // 信息验证
      codeDetail: {}, //依赖子产品的 code 详情
      DataTypeCourt,
      RuleCCourtdetail,
      CourtFinallyDecision,
      TipColorCourtDick,
      dialogVisible: false,
    };
  },
  mounted() {
    this.onLoad();
  },
  methods: {
    onLoad() {
      // console.log("法院信息", this.courtData);
      // console.log("法院信息", this.courtData.CourtDetail);
      // console.log(this.courtData.CourtDetail.entryList);
      // this.list = this.courtData.CourtDetail.entryList;
    },
    showDetail(item) {
      console.log("item: ", item);
      this.$refs.detailRef.open(item);
      // this.dialogVisible = true;
    },
  },
  watch: {
    clientId: function () {},
    courtData: {
      deep: true,
      immediate: true,
      handler(val) {
        // console.log("法院信息watch：", val);
        this.list = val.CourtDetail?.entryList || [];
        this.InfoVer = val.InfoVerification;
        this.codeDetail = val.code_detail;
        // console.log(this.list);
        // console.log(this.InfoVer);
        // console.log(this.codeDetail);
      },
    },
  },
};
</script>

<style scoped lang="scss">
.court {
  margin-bottom: 20px;
}
.desc {
  margin-bottom: 10px;
}
</style>
