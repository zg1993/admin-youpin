<template>
  <!-- <basic-container> -->
  <div class="operator">
    <el-descriptions
      class="margin-top"
      title="运营商三要素"
      :column="3"
      :size="size"
      border
    >
      <template slot="extra">
        <risk-tag :level="riskLevel"></risk-tag>
      </template>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-user"></i>
          运营商
        </template>
        {{
          operatoinDict[data.isp] ||
          operatoinDict[data.operator] ||
          data.operator ||
          "--"
        }}
      </el-descriptions-item>

      <el-descriptions-item>
        <template slot="label"> 认证结果描述 </template>
        {{ data.resultMsg }}
      </el-descriptions-item>
    </el-descriptions>
  </div>
  <!-- </basic-container> -->
</template>

<script>
import riskTag from "./modules/riskTag.vue";
import { RiskLevelTag } from "@/config/enums";

export default {
  components: { riskTag },
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  data() {
    return {
      //   form: {},
      //   dataForm: {},
      operatoinDict: {
        CMCC: "移动",
        CUCC: "联通",
        CTCC: "电信",
      },
    };
  },
  mounted() {
    this.onLoad();
  },
  computed: {
    riskLevel() {
      return "一致" == this.data.resultMsg
        ? RiskLevelTag.LOW
        : RiskLevelTag.HIGH;
    },
  },

  methods: {
    onLoad() {},
  },
  watch: {
    clientId: function () {},
    data: {
      immediate: true,
      handler(newVal) {
        console.log("watch operator: ", newVal?.isp, this.data);
      },
    },
  },
};
</script>

<style>
.operator {
  margin-bottom: 20px;
}
</style>
