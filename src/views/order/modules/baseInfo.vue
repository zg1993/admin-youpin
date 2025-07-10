<template>
  <div class="operator">
    <el-descriptions
      class="margin-top"
      title="基本信息"
      :column="3"
      :size="size"
      border
    >
      <el-descriptions-item :span="1">
        <template slot="label">
          <i class="el-icon-user"></i>
          姓名
        </template>
        {{ data.name }}
      </el-descriptions-item>

      <el-descriptions-item :span="1">
        <template slot="label"> 手机号 </template>
        {{ data.phone || "--" }}
      </el-descriptions-item>
      <el-descriptions-item :span="1">
        <template slot="label"> 身份证号</template>
        {{ data.idCard || "--" }}
      </el-descriptions-item>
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
    return {};
  },
  mounted() {
    this.onLoad();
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
