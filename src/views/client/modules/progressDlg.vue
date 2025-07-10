<template>
  <div class="main">
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      class="detail-court"
      width="600px"
      append-to-body="true"
      :before-close="handleClose"
      destroy-on-close
    >
      <el-form
        :model="formData"
        :rules="rules"
        ref="ruleFormRef"
        label-width="120px"
        label-suffix="："
      >
        <el-form-item label="备注信息" prop="content">
          <el-col :span="18">
            <el-input
              type="textarea"
              :rows="6"
              v-model="formData.content"
              placeholder="请输入备注信息"
              maxlength="1000"
              show-word-limit
            ></el-input>
          </el-col>
        </el-form-item>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="onSubmit" :loading="loading"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { updateTeleRemarks } from "@/api/client/teleSales.js";

export default {
  name: "modifyAmountDialog",
  props: {
    title: {
      type: String,
      default: "跟进进度",
    },
  },
  data() {
    return {
      orderNo: "",
      rules: {
        content: [{ required: true, message: "备注信息不能为空" }],
      },
      loading: false,
      dialogVisible: false,
      formData: {
        id: "",
        content: "",
      },
    };
  },
  mounted() {},
  methods: {
    async submitData() {
      try {
        // console.log("on submit", this.formData);
        // return;
        this.loading = true;
        const res = await updateTeleRemarks(this.formData);
        if (res.data?.code == 200) {
          this.$message({ type: "success", message: res.data?.msg });
          this.$emit("refresh-list");
        } else {
          this.$message.error(res.data?.msg);
        }
        this.dialogVisible = false;
        this.$refs.ruleFormRef.resetFields();
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    showConfirm() {
      // this.$confirm(`确定该分派操作吗？`, "提示", {
      this.$confirm(`确定${this.title}吗？`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(async () => {
          await this.submitData();
        })
        .catch(() => {});
    },
    onSubmit() {
      this.formData.content = this.formData.content.trim();
      this.$refs.ruleFormRef.validate((valid) => {
        if (valid) {
          this.showConfirm();
        } else {
          return false;
        }
      });
    },

    open(ids) {
      this.formData.id = ids;
      this.dialogVisible = true;
    },
    handleClose(done) {
      this.$refs.ruleFormRef.resetFields();
      done();
    },
  },
  watch: {},
};
</script>
<style lang="scss" scoped></style>
