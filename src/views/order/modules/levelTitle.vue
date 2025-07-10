<template>
  <div class="main">
    <div class="trapezoid">{{ title }}</div>
    <slot name="extra" class="extra-left"></slot>
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true, default: "" },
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  .trapezoid {
    padding: 10px;
    width: 30%;
    // height: 100px;
    // background: #3498db;
    background: #60acef;
    color: white;
    clip-path: polygon(0% 0%, 90% 0%, 100% 100%, 0% 100%);
  }
  .extra-left {
  }
}
</style>
