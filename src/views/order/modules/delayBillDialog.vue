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
        <el-form-item label="延期时间" prop="delayDate">
          <el-col :span="11">
            <el-date-picker
              type="date"
              placeholder="选择日期"
              v-model="formData.delayDate"
              value-format="yyyy-MM-dd"
              style="width: 100%"
              :picker-options="pickerOptions"
            ></el-date-picker>
          </el-col>
        </el-form-item>
        <el-form-item label="原因" prop="reason">
          <el-col :span="18">
            <el-input
              type="textarea"
              v-model="formData.reason"
              placeholder="请输入原因"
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
import { delayBillApply } from "@/api/bill.js";
export default {
  name: "delayBillDialog",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "延期到期",
    },
  },
  data() {
    return {
      pickerOptions: {
        // disabledDate(time) {
        //   return time.getTime() < Date.now();
        // },
      },
      orderNo: "",
      rules: {
        delayDate: [{ required: true, message: "延期日期不能为空" }],
      },
      loading: false,
      dialogVisible: false,
      formData: {
        billId: "",
        delayDate: "",
        reason: "",
      },
    };
  },
  mounted() {},
  methods: {
    async submitData() {
      try {
        console.log("on submit", this.formData);
        // return;
        this.loading = true;
        const res = await delayBillApply(this.formData);
        if (res.data?.code == 200) {
          this.$message({ type: "success", message: res.data?.msg });
          this.$refs.ruleFormRef?.resetFields();
          this.dialogVisible = false;
        } else {
          this.$message.error(`${res.data?.msg},无法延期！`);
        }
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    showConfirm() {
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
      this.$refs.ruleFormRef.validate((valid) => {
        if (valid) {
          this.showConfirm();
        } else {
          return false;
        }
      });
    },

    open(billId) {
      this.formData.billId = billId;
      this.dialogVisible = true;
    },
    handleClose(done) {
      this.$refs.ruleFormRef?.resetFields();
      done();
    },
  },
};
</script>
<style scoped lang="scss"></style>
