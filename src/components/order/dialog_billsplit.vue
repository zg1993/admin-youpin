<!--
 拆单
 -->
<template>
  <div id="key">
    <el-dialog
      title="拆单"
      :close-on-click-modal="false"
      v-if="isShow"
      :visible.sync="isShow"
      width="40%"
      @close="closeFn"
      append-to-body
      style="text-align: left"
    >
      <el-form
        ref="billsplitfrom"
        :rules="rules"
        :model="formData"
        label-width="120px"
        size="small"
      >
        <el-form-item label="拆分账单金额" prop="splitAmount">
          <el-input
            placeholder="请输拆分账单金额"
            type="number"
            :step="0.01"
            v-model.number="formData.splitAmount"
          >
          </el-input>
        </el-form-item>
        <el-form-item label="拆分原因" prop="reason">
          <el-input
            type="textarea"
            :rows="4"
            placeholder="请输入拆分原因"
            v-model="formData.reason"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="isShow = false">取 消</el-button>
        <el-button type="primary" @click="confirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { billSplit } from "@/api/bill";
export default {
  name: "BillSplitDialog",
  data() {
    return {
      param: null,
      formData: {
        splitAmount: "",
        reason: "",
      },
      isShow: false,
      rules: {
        reason: [
          // { required: true, message: "请输入拆分原因", trigger: "blur" },
        ],
        splitAmount: [
          { required: true, message: "拆分账单金额不能为空" },
          { type: "number", message: "拆分账单金额必须为数字值" },
          { validator: this.validateAmount, trigger: 'blur' }
        ],
      },
    };
  },
  methods: {
    closeFn() {
      this.resetForm();
    },
    confirm() {
      this.$refs.billsplitfrom.validate(async (valid) => {
        if (valid) {
          try {
            this.isShow = true;
            let params = { ...this.formData, billId: this.param.id };
            this.isShow = false;
            const res = await billSplit(params);
            this.isShow = false;
            if (res.data?.code == 200) {
              this.$message({ type: "success", message: res.data?.msg });
              this.$nextTick(() => {
                this.end(true);
              });
            } else {
              this.$message.error(res.data?.msg);
            }
            this.resetForm();
           } catch (error) {
            console.error("拆单失败:", error);
            this.$message.error("拆单失败，请重试");
          }
        } else {
          return false;
        }
      });
    },
    resetForm() {
      if (this.$refs.billsplitfrom) {
        this.$refs.billsplitfrom.resetFields();
      }
    },
    validateAmount(rule, value, callback) {
      console.info("value",value);
      let reg = /(^[1-9](\d+)?(\.\d{1,2})?$)|(^[1-9]$)|(^\d\.[1-9]{1,2}$)|(^\d\.[0]{1}[1-9]{1}$|(^\d\.[1-9]{1}[0]{1}$)$)/;
      if (!value) {
        callback(new Error('拆分账单金额不能为空'));
      } else if (!Number.isFinite(value)) {
        callback(new Error('拆分账单金额必须为数字'));
      } else if (!/^\d+(\.\d{1,2})?$/.test(value.toString())) {
        callback(new Error('拆分账单金额必须是整数或最多两位小数'));
      } else {
        if (!reg.exec(value)) {
          callback(new Error('拆分账单金额格式有误'));
        } else {
          callback();
        }
      }
    },
  },
};
</script>
<style lang="scss" scope>
</style>
