<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";

dayjs.locale("zh-cn");

export default {
  name: "app",
  data() {
    return {};
  },
  watch: {},
  created() {},
  methods: {},
  computed: {},
};
</script>
<style lang="scss">
#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
// .avue--detail .el-col{
//   margin-bottom: 0;
// }
</style>
