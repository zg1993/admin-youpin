<template>
  <div class="recommendation-tag" :class="[type, { 'is-visible': isVisible }]">
    {{ text }}
  </div>
</template>

<script>
const typeMap = {
  Accept: "建议通过",
  Reject: "建议拒绝",
  Review: "建议复议",
  "": "无建议",
};
export default {
  name: "RecommendationTag",
  props: {
    type: {
      type: String,
      required: true,
      validator: (value) => ["Accept", "Reject", "Review", ""].includes(value),
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    text() {
      return typeMap[this.type];
      //   return this.type === "Accept" ? "建议通过" : "建议拒绝";
    },
  },
};
</script>

<style lang="scss" scoped>
.recommendation-tag {
  position: fixed;
  top: 20px;
  right: -50px;
  padding: 10px 60px;
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-align: center;
  transform: rotate(45deg);
  transform-origin: left center;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 1000;
  background-color: #999;
  box-shadow: 0 0 10px rgba(153, 153, 153, 0.5);

  &.Accept {
    background-color: #4caf50; // 绿色
    box-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
  }

  &.Reject {
    background-color: #f44336; // 红色
    box-shadow: 0 0 10px rgba(244, 67, 54, 0.5);
  }
  &.Review {
    background-color: #419eff;
    box-shadow: 0 0 10px rgba(65, 158, 255, 0.5);
  }

  //   &.Default {
  //     background-color: #999;
  //     box-shadow: 0 0 10px rgba(153, 153, 153, 0.5);
  //   }

  &.is-visible {
    opacity: 1;
    right: -40px;
  }
}
</style>
