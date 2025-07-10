<template>
  <div class="main">
    <div class="subtitle">{{ title }}</div>
    <slot></slot>
    <div class="tip" v-if="showTip">
      <div class="row">注：</div>
      <div v-for="(item, index) in tips" :key="index" class="row">
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true, default: "" },
    tips: {
      type: Array,
      required: false,
      default: () => [
        '1.取值结果展示：按身份证号查询命中次数/按手机号查询命中次数。如："1/2"表示按身份证号查询命中1次，按手机号查询命中2次。',
        '2. 取值为"空"（空用"-"表示） "N"——空：无申请记录；N：申请记录详情。',
      ],
    },
    showTip: { type: Boolean, required: false, default: true },
  },
  data() {
    return {};
  },
  mounted() {},
  computed: {},
  methods: {},
  watch: {},
};
</script>

<style scoped lang="scss">
.main {
  margin: 20px 0;
  .subtitle {
    font-weight: 500;
    position: relative;
    padding-left: 10px;
    color: #333;
  }
  .subtitle::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: #60acef;
  }
  .tip {
    color: #999;
    margin-top: 8px;
    .row {
      margin-bottom: 8px;
    }
  }
}
</style>
