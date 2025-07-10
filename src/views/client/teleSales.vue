<template>
  <tele-unsales :isAssign="CommonWhetherEnum.YES"></tele-unsales>
</template>
<script>
import teleUnsales from "./teleUnsales.vue";
import { CommonWhetherEnum } from "@/const/enum";
export default {
  components: { teleUnsales },
  props: {
    formData: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      CommonWhetherEnum,
      data: {},
    };
  },
  mounted() {},
  computed: {},
  methods: {},
  watch: {},
};
</script>
<style scoped lang="scss"></style>
