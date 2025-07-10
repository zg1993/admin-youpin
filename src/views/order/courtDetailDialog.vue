<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    class="detail-court"
    width="60%"
    append-to-body="true"
    :before-close="handleClose"
  >
    <el-descriptions
      class="margin-top"
      title=""
      :column="6"
      :size="size"
      labelStyle="width: 110px"
      border
    >
      <el-descriptions-item :span="2">
        <template slot="label"> 法院名称 </template>
        {{ formData.court || "--" }}
      </el-descriptions-item>

      <el-descriptions-item :span="2">
        <template slot="label"> 案号 </template>
        {{ formData.caseNo || "--" }}
      </el-descriptions-item>

      <el-descriptions-item :span="2">
        <template slot="label"> 匹配度 </template>
        {{ formData.matchRatio || "--" }}
      </el-descriptions-item>
      <el-descriptions-item
        v-for="item in descArr"
        :key="item.key"
        :label="item.label"
        :span="item.span ? item.span : 2"
        >{{
          item.format
            ? item.format(formData[item.key])
            : formData[item.key] || "--"
        }}</el-descriptions-item
      >
      <!-- <el-descriptions-item :span="2">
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
      </el-descriptions-item> -->
    </el-descriptions>
  </el-dialog>
</template>
<script>
import { DataTypeCourt, DataTypeCourtEnum } from "@/config/enums.js";
import { formatMoney } from "@/util/util.js";

const descDict = {
  [DataTypeCourtEnum.SHIXIN]: [
    { label: "立案时间", key: "sortTimeString", span: 2 },
    { label: "被执行人姓名", key: "pname", span: 2 },
    { label: "身份证号/组织机构代码", key: "idcardNo", span: 2 },

    { label: "执行依据文号", key: "", span: 2 }, //
    { label: "做出执行依据单位", key: "", span: 2 }, //
    { label: "被执行人的履行情况", key: "", span: 2 }, //
    { label: "内容概要", key: "body", span: 6 },
  ],
  // end
  [DataTypeCourtEnum.ZXGG]: [
    { label: "标题", key: "title", span: 6 },
    { label: "立案时间", key: "sortTimeString", span: 2 },
    { label: "被执行人姓名", key: "pname", span: 2 },
    { label: "身份证号/组织机构代码", key: "idcardNo", span: 2 },
    { label: "案件状态", key: "caseState", span: 2 },
    { label: "执行标的(元)", key: "execMoney", span: 4, format: formatMoney },
    { label: "内容概要", key: "body", span: 6 },
  ],
  // end ---
  [DataTypeCourtEnum.CPWS]: [
    { label: "标题", key: "title", span: 6 },
    { label: "审判员", key: "judge", span: 6 },
    { label: "审判时间", key: "sortTimeString", span: 2 }, //
    { label: "文书类型（案件类型）", key: "caseType", span: 2 }, //
    { label: "审理程序", key: "trialProcedure", span: 2 }, //
    { label: "裁判结果", key: "judgeResult", span: 6 }, //
    { label: "依据", key: "yiju", span: 6 }, //
    { label: "案由", key: "caseCause", span: 6 }, //
    { label: "内容概要", key: "body", span: 6 }, //
  ],
  // end
  [DataTypeCourtEnum.KTGG]: [
    { label: "标题", key: "title", span: 6 },
    { label: "开庭时间", key: "sortTimeString", span: 2 }, //
    { label: "原告", key: "plaintiff", span: 2 }, //
    { label: "被告", key: "defendant", span: 2 }, //
    { label: "案由", key: "caseCause", span: 6 }, //
    { label: "内容概要", key: "body", span: 6 }, //
  ],

  [DataTypeCourtEnum.FYGG]: [
    { label: "发布时间", key: "sortTimeString", span: 2 }, //
    { label: "原告", key: "plaintiff", span: 2 }, //
    { label: "被告", key: "defendant", span: 2 }, //
    { label: "版面", key: "", span: 2 }, //
    { label: "公告类型 ", key: "", span: 4 }, //
    { label: "内容概要", key: "body", span: 6 }, //
  ],

  [DataTypeCourtEnum.AJLC]: [
    { label: "立案时间", key: "sortTimeString", span: 2 }, //
    { label: "原告", key: "plaintiff", span: 2 }, //
    { label: "被告", key: "defendant", span: 2 }, //

    { label: "案件类别", key: "", span: 2 }, //
    { label: "审理程序", key: "trialProcedure", span: 2 }, //
    { label: "执行状态", key: "", span: 2 }, //

    { label: "案件状态", key: "caseState", span: 2 }, //
    { label: "诉讼标的", key: "", span: 2 }, //
    { label: "有效日期 ", key: "", span: 2 }, //
    { label: "案由", key: "caseCause", span: 6 }, //
    { label: "内容概要", key: "body", span: 6 }, //
  ],
  // end
  [DataTypeCourtEnum.BGT]: [
    { label: "立案时间", key: "sortTimeString", span: 2 }, //
    { label: "曝光日期", key: "sortTimeString", span: 2 }, //
    { label: "申请人", key: "pname", span: 2 }, //

    { label: "身份证/组织机构代码", key: "idcardNo", span: 2 }, //
    { label: "未执行金额(元)", key: "unnexeMoney", span: 2 }, //
    { label: "标的金额(元)", key: "execMoney", span: 2 }, //

    { label: "依据", key: "yiju", span: 6 }, //
    { label: "地址", key: "proposer", span: 6 }, //

    { label: "内容概要", key: "body", span: 6 }, //
  ],

  [DataTypeCourtEnum.WDHMD]: [
    { label: "贷款时间", key: "sortTimeString", span: 2 }, //
    { label: "姓名", key: "", span: 2 }, //
    { label: "企业注册号", key: "", span: 2 }, //

    { label: "来源单位名称", key: "", span: 2 }, //
    { label: "未还/罚息(元)", key: "", span: 2 }, //
    { label: "本金/本息(元)", key: "", span: 2 }, //

    { label: "已还金额", key: "", span: 2 }, //
    { label: "手机号", key: "", span: 4 }, //
    { label: "信息更新时间", key: "", span: 2 }, //
    { label: "居住地址", key: "", span: 4 }, //

    { label: "内容概要", key: "body", span: 6 }, //
  ],
  // 0708 法院风控信息变动修改（兼容方案）
  common: [
    // { label: "立案时间", key: "regdate", span: 6 },
    // { label: "案件类型", key: "datatype", span: 6 },
    // { label: "内容概要", key: "signalDesc", span: 6 },
  ],
};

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
      dataType: "",
    };
  },
  mounted() {
    this.onLoad();
  },
  computed: {
    descArr() {
      return this.dataType ? descDict[this.dataType] : [];
    },
  },
  methods: {
    onLoad() {},
    open(data) {
      Object.assign(this.formData, data);
      this.title = this.DataTypeCourt[data.dataType];
      this.dataType = data.dataType;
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
