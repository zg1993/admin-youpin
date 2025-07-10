<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    class="detail-court"
    width="80%"
    append-to-body="true"
    :before-close="handleClose"
  >
    <el-descriptions
      class="margin-top"
      title=""
      :column="2"
      :size="size"
      border
    >
      <el-descriptions-item>
        <template slot="label"> 标题 </template>
        {{ formData.title || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> ID </template>
        {{ formData.zxggId || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 立案时间 </template>
        {{ formData.sortTimeString || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 被执行人姓名 </template>
        {{ formData.pname || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 身份证号 </template>
        {{ formData.idcardNo || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 执行法院名称 </template>
        {{ formData.court || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 申请人 </template>
        {{ formData.proposer || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 案号 </template>
        {{ formData.caseNo || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 案件状态 </template>
        {{ formData.caseState || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 执行标的(单位：元) </template>
        {{ formatMoney(formData.execMoney) || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label"> 内容概要 </template>
        {{ formData.body || "--" }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          匹配度(0~1。值越大，表示匹配程度越高)
        </template>
        {{ formData.matchRatio || "--" }}
      </el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>
<script>
import { DataTypeCourt } from "@/config/enums.js";
import { formatMoney } from "@/util/util.js";
export default {
  props: {
    data: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      formData: {},
      title: "",
      DataTypeCourt,
      dialogVisible: false,
      formatMoney,
    };
  },
  mounted() {
    this.onLoad();
  },
  methods: {
    onLoad() {},
    open(data) {
      Object.assign(this.formData, data);
      this.title = this.DataTypeCourt[data.dataType];
      this.dialogVisible = true;
    },
    handleClose(done) {
      this.formData = {};
      done();
    },
  },
  watch: {},
};
</script>
<style scoped lang="scss">
.detail-court {
}
</style>
