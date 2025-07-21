<template>
  <div>
    <el-row :gutter="20" v-if="statsList.length">
      <el-col :span="rowSpan" v-for="(item, index) in statsList" :key="index">
        <div>
          <el-statistic
            group-separator=","
            :precision="3"
            :value="item.channelCostTypePrice"
            :title="`${item.channelCostTypeName}(总价：元)`"
          >
            <template slot="suffix">
              <div
                v-show="item.balance && item.balance != -1"
                class="green"
                :class="{ red: item.balance < 100 }"
              >
                余额{{ item.balance }}
              </div>
            </template>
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
