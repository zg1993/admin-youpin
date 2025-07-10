<template>
  <div class="key">
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      class="detail-court"
      width="40%"
      append-to-body="true"
      :before-close="handleClose"
      destroy-on-close
      :close-on-click-modal="false"
    >
      <el-form
        :model="formData"
        :rules="rules"
        ref="ruleFormRef"
        label-width="120px"
        label-suffix="："
      >
        <el-form-item label="合同类型" prop="orderContractType">
          <el-select v-model="formData.orderContractType" placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
              :disabled="item.value == ContractTypeEnum.FUQIANG"
            >
            </el-option> </el-select
        ></el-form-item>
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
import { auditSecond } from "@/api/order/order";
import { ContractTypeEnum, ContractTypeDict } from "@/const/enum";

export default {
  name: "modifyAmountDialog",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "二审审核",
    },
  },
  data() {
    return {
      ContractTypeEnum,
      orderNo: "",
      rules: {
        orderContractType: [{ required: true, message: "合同类型不能为空" }],
      },
      loading: false,
      dialogVisible: false,
      formData: {
        orderId: "",
        // examineId: undefined,
        orderContractType: ContractTypeEnum.AIQIAN,
      },
    };
  },
  mounted() {},
  computed: {
    options() {
      return Object.entries(ContractTypeDict).map(([k, v]) => ({
        label: v,
        value: Number(k),
      }));
    },
  },
  dialogVisible: {
    isShow(val) {
      if (!val) {
        this.$nextTick(() => {
          this.end(this.call);
        });
      }
    },
  },
  methods: {
    async submitData() {
      try {
        // console.log("on submit", this.formData);
        this.loading = true;
        const res = await auditSecond(this.formData);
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
      this.$confirm(`确定通过${this.title}吗？`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(async () => {
        await this.submitData();
      });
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

    open(order) {
      this.formData.orderId = order?.id;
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
