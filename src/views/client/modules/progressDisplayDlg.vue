<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    class="detail-court"
    width="600px"
    append-to-body="true"
    :before-close="handleClose"
    destroy-on-close
  >
    <el-timeline
      :reverse="true"
      v-if="activities.length"
      class="custom-timeline"
    >
      <el-timeline-item
        v-for="(activity, index) in activities"
        :key="index"
        :icon="activity.icon"
        :type="activity.type"
        :color="activity.color"
        :size="activity.size"
        :timestamp="formatTime(activity)"
      >
        <div class="custom-content">
          <div>{{ activity.content }}</div>
        </div>
      </el-timeline-item>
    </el-timeline>
    <el-empty v-else description="暂无数据"></el-empty>

    <!-- <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="onSubmit" :loading="loading"
          >确 定</el-button
        >
      </span> -->
  </el-dialog>
</template>
<script>
import { getListTeleRemarks } from "@/api/client/teleSales.js";

export default {
  name: "progressDisplay",
  props: {
    title: {
      type: String,
      default: "查看进度",
    },
  },
  data() {
    return {
      activities: [],
      clientId: "",
      loading: false,
      dialogVisible: false,
    };
  },
  mounted() {},
  methods: {
    formatTime(item) {
      return `${item.operatorName || "admin"} 提交于 ${item.createTime}`;
    },
    async onLoad() {
      let current = 1;
      let size = 1000;
      let params = { clientId: this.clientId };
      const res = await getListTeleRemarks(current, size, params);
      //   console.log("res: ", res);
      //   console.log("res: ", res?.status);
      if (res?.status == 200) {
        let len = res?.data.length;
        if (len) {
          let extraStyle = { type: "primary", icon: "el-icon-check" };
          Object.assign(res.data[len - 1], extraStyle);
        }
        this.activities = res?.data || [];
      }
    },
    async open(id) {
      this.clientId = id;
      await this.onLoad();
      this.dialogVisible = true;
    },
    handleClose(done) {
      done();
    },
  },
  watch: {},
};
</script>
<style lang="scss" scoped>
.custom-timeline {
  max-height: 640px;
}
.custom-content {
  line-height: 1.6;
  text-align: justify;
  word-break: break-all;
  overflow-wrap: break-word;
}
</style>
