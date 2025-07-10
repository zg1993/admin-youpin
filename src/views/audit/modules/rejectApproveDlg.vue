<template>
  <div class="main">
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      class="detail-court"
      width="40%"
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
        <el-form-item label="备注" prop="reason">
          <el-col :span="18">
            <el-input
              type="textarea"
              :autosize="{ minRows: 4, maxRows: 10 }"
              v-model="formData.reason"
              placeholder="请输入备注"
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
import { approveBillRecord } from "@/api/bill.js";
export default {
  name: "rejectApproveDlg",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "审批驳回",
    },
  },
  data() {
    return {
      orderNo: "",
      rules: {
        reason: [{ required: true, message: "备注不能为空" }],
      },
      loading: false,
      dialogVisible: false,
      formData: {
        applyId: "",
        approvedType: "",
        reason: "",
        approvalResult: "",
      },
    };
  },
  mounted() {},
  methods: {
    async submitData() {
      try {
        console.log("on submit", this.formData);
        this.loading = true;
        const res = await approveBillRecord(this.formData);
        if (res.data?.code == 200) {
          this.$message({ type: "success", message: res.data?.msg });
          this.$emit("refresh-list");
        } else {
          this.$message.error(res.data?.msg);
        }
        this.dialogVisible = false;
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    showConfirm() {
      let text = "驳回";
      this.$confirm(`确定${text}审批吗？`, "提示", {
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
      this.$refs.ruleFormRef.validate((valid) => {
        if (valid) {
          this.showConfirm();
        } else {
          return false;
        }
      });
    },
    open(applyId, approvedType, approvalResult) {
      Object.assign(this.formData, { applyId, approvedType, approvalResult });
      this.dialogVisible = true;
    },
    handleClose(done) {
      this.$refs.ruleFormRef.resetFields();
      done();
    },
  },
};
</script>
<style lang="scss" scoped></style>
