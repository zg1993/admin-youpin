<template>
  <div class="operator">
    <el-descriptions
      class="margin-top"
      title="在网时长"
      :column="3"
      :size="size"
      border
    >
      <el-descriptions-item :span="1">
        <template slot="label">
          <i class="el-icon-time"></i>
          入网时间
        </template>
        {{ onlineDuration || "暂无" }}
      </el-descriptions-item>

      <!-- <el-descriptions-item :span="1">
        <template slot="label"> 手机号 </template>
        {{ data.phone || "--" }}
      </el-descriptions-item>
      <el-descriptions-item :span="1">
        <template slot="label"> 身份证号</template>
        {{ data.idCard || "--" }}
      </el-descriptions-item> -->
      <!-- <el-descriptions-item>
        <template slot="label"> 客户编号 </template>
        {{ data.resultMsg || "--" }}
      </el-descriptions-item> -->
    </el-descriptions>
  </div>
</template>

<script>
export default {
  props: {
    data: { type: Object, required: true, default: () => ({}) },
  },
  data() {
    return {
      onlineTimeDict: {
        1: "0 ~ 6个月",
        2: "6 ~ 12个月",
        3: "12 ~ 24个月",
        4: "2年以上",
      },
    };
  },
  mounted() {
    this.onLoad();
  },
  computed: {
    onlineDuration() {
      let onlineTime = this.data?.TelPeriodXh?.data?.value;
      if (onlineTime != undefined) {
        return this.onlineTimeDict[onlineTime] || "暂无";
      }
      if (this.data?.max == null && this.data?.min == 24) {
        return "2年以上";
      }
      return this.data?.min
        ? `${this.data?.min} ~ ${this.data?.max || ""}(单位：月)`
        : "";
    },
  },
  methods: {
    onLoad() {},
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {},
    },
  },
};
</script>

<style>
.operator {
  margin-bottom: 20px;
}
</style>
