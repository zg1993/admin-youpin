<template>
  <div class="mian" :style="{ color: color }">
    <span>{{ text }}</span>
  </div>
</template>

<script>
import { RiskLevelTag } from "@/config/enums";

const Level = {
  [RiskLevelTag.LOW]: "低风险",
  [RiskLevelTag.MEDIUM]: "中风险",
  [RiskLevelTag.HIGH]: "高风险",
};

const ColorMap = {
  [RiskLevelTag.LOW]: "#40BF9C",
  [RiskLevelTag.MEDIUM]: "#419eff",
  [RiskLevelTag.HIGH]: "#ff0000",
};

export default {
  props: {
    level: { type: Number, required: true, default: 0 }, // 风险等级
  },
  data() {
    return {};
  },
  mounted() {
    this.onLoad();
  },
  computed: {
    text() {
      return Level[this.level];
    },
    color() {
      return ColorMap[this.level];
    },
  },
  methods: {
    onLoad() {},
  },
  watch: {},
};
</script>

<style>
.main {
}
</style>
