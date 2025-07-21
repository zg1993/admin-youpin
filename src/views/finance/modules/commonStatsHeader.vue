<template>
  <div>
    <el-row :gutter="20" v-if="statsList.length">
      <el-col :span="rowSpan" v-for="(item, index) in statsList" :key="index">
        <div>
          <el-statistic
            group-separator=","
            :precision="2"
            :value="Number(item.value)"
            :title="`${item.label}(元)`"
            :value-style="{ fontSize: '24px' }"
          >
          </el-statistic>
        </div>
      </el-col>
    </el-row>
  </div>
</template>
<script>
export default {
  components: {},
  props: {
    statsList: {
      type: Array,
      default: () => [],
    },
    rowSpan: { type: Number, default: 8 },
  },
  data() {
    return {};
  },
  mounted() {},
  computed: {},
  methods: {},
};
</script>

<style lang="scss" scoped>
.green {
  color: #67c23a;
}
.red {
  color: red;
}
</style>
