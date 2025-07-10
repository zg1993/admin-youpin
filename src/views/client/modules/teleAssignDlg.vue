<template>
  <div class="main">
    <el-dialog
      :title="title"
      :visible.sync="dialogVisible"
      class="detail-court"
      width="400px"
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
        <el-form-item label="电销角色" prop="">
          <el-select
            v-model="roleAlias"
            filterable
            placeholder="请选择电销角色"
            @change="onChange"
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="分派人员" prop="userId">
          <el-select
            v-model="formData.userId"
            filterable
            placeholder="请选择分派人员"
          >
            <el-option
              v-for="item in users"
              :key="item.id"
              :label="item.realName"
              :value="item.id"
            >
            </el-option>
          </el-select>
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
import { getAuditorUserList } from "@/api/audit/orderexamine";
import { assignClient } from "@/api/client/teleSales.js";
export default {
  name: "modifyAmountDialog",
  props: {
    title: {
      type: String,
      default: "电销分派",
    },
  },
  data() {
    return {
      roleAlias: "",

      rules: {
        userId: [{ required: true, message: "分派人员不能为空" }],
      },
      loading: false,
      dialogVisible: false,
      formData: {
        userId: "",
        clientIds: "",
      },
      options: [
        {
          value: "sales_director",
          label: "销售主管",
        },
        {
          value: "sales",
          label: "销售专员",
        },
      ],
      users: [],
    };
  },
  mounted() {},
  methods: {
    onChange(value) {
      const param = { roleAlias: this.roleAlias };
      this.formData.userId = null;
      getAuditorUserList(param).then((res) => {
        this.users = res.data.data;
      });
    },
    async submitData() {
      try {
        // console.log("on submit", this.formData);
        // return;
        this.loading = true;
        const res = await assignClient(this.formData);
        if (res.data?.code == 200) {
          this.$message({ type: "success", message: res.data?.msg });
          this.$emit("refresh-list");
        } else {
          this.$message.error(res.data?.msg);
        }
        this.dialogVisible = false;
        this.roleAlias = "";
        this.$refs.ruleFormRef.resetFields();
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    showConfirm() {
      this.$confirm(`确定该分派操作吗？`, "提示", {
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

    open(ids) {
      this.formData.clientIds = ids;
      this.dialogVisible = true;
      this.onChange(this.roleAlias);
    },
    handleClose(done) {
      this.$refs.ruleFormRef.resetFields();
      this.roleAlias = "";
      done();
    },
  },
  watch: {},
};
</script>
<style lang="scss" scoped></style>
