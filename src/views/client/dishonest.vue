<template>
  <basic-container>
    <avue-crud
      :option="option"
      :table-loading="loading"
      :data="data"
      :page="page"
      :permission="permissionList"
      :before-open="beforeOpen"
      v-model="form"
      ref="crud"
      @row-update="rowUpdate"
      @row-save="rowSave"
      @row-del="rowDel"
      @search-change="searchChange"
      @search-reset="searchReset"
      @selection-change="selectionChange"
      @current-change="currentChange"
      @size-change="sizeChange"
      @on-load="onLoad"
    >
      <template slot="menuLeft">
        <el-button
          type="danger"
          size="small"
          icon="el-icon-delete"
          plain
          v-if="permission.client_delete"
          @click="handleDelete"
          >删 除
        </el-button>
      </template>

      <template v-for="column in slotColumns" #[column.prop]="{ row }">
        <span v-if="column.copy" v-copy="row[column.prop]" :key="column.prop">{{
          row[column.prop]
        }}</span>
      </template>
    </avue-crud>
    <!-- <tele-assign-dlg
      ref="teleAssignRef"
      @refresh-list="onRefreshList"
    ></tele-assign-dlg> -->
  </basic-container>
</template>

<script>
import {
  getListDishonest,
  getDetailDishonest,
  updateDishonest,
  deleteDishonest,
} from "@/api/client/dishonest";

import { mapGetters } from "vuex";
import { idCardPattern } from "@/const/regexValidate";
import { trimmedParams, formatMoney } from "@/util/util";
// import teleAssignDlg from "./modules/teleAssignDlg.vue";

export default {
  name: "disHonest",
  // components: { tagCommon, teleAssignDlg },
  props: {
    //是否分配
    isAssign: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      form: {},
      query: {},
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      option: {
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: true,
        viewBtn: true,
        selection: true,
        labelWidth: 140,
        column: [
          {
            label: "姓名",
            prop: "name",
            search: true,
            minWidth: 100,
            rules: [
              {
                required: true,
                message: "请填写姓名",
                trigger: "blur",
              },
            ],
          },
          {
            label: "性别",
            prop: "sex",
            minWidth: 80,
            type: "select",
            dicData: [
              { label: "男", value: "男" },
              { label: "女", value: "女" },
            ],
            rules: [
              {
                required: true,
                message: "请选择性别",
                trigger: "blur",
              },
            ],
          },
          {
            label: "身份证号",
            prop: "idCard",
            search: true,
            minWidth: 120,
            copy: true,
            slot: true,
            rules: [
              {
                required: true,
                message: "请填写身份证号",
                trigger: "blur",
              },
              {
                pattern: idCardPattern,
                message: "请填写正确的身份证号",
                trigger: "blur",
              },
            ],
          },
          {
            label: "未履行标的（元）",
            prop: "unPerformPrice",
            type: "number",
            // span: 12,
            minWidth: 80,
            formatter: ({ unPerformPrice }) => formatMoney(unPerformPrice),
            rules: [
              {
                required: true,
                message: "请填写未履行标的",
                trigger: "blur",
              },
            ],
          },

          {
            label: "案号",
            prop: "caseNum",
            minWidth: 120,
            copy: true,
            slot: true,
            rules: [
              {
                required: true,
                message: "请填写案号",
                trigger: "blur",
              },
            ],
          },
        ],
      },
      data: [],
    };
  },
  computed: {
    slotColumns() {
      return this.option.column.filter((col) => col.slot);
    },
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.client_add, false),
        viewBtn: this.vaildData(this.permission.client_view, false),
        delBtn: this.vaildData(this.permission.client_delete, false),
        editBtn: this.vaildData(this.permission.client_edit, false),
      };
    },
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
  },
  activated() {
    this.$refs.crud?.refreshTable();
  },
  methods: {
    onRefreshList() {
      this.onLoad(this.page, this.params);
    },
    handleAssign(row) {
      this.$refs.teleAssignRef.open(String(row.id));
    },
    rowSave(row, done, loading) {
      let data = trimmedParams(row);
      updateDishonest(data).then(
        () => {
          done();
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
        },
        (error) => {
          window.console.log(error);
          loading();
        }
      );
    },
    rowUpdate(row, index, done, loading) {
      let data = trimmedParams(row);
      delete data["ednName"];
      delete data["enIdCard"];
      updateDishonest(data).then(
        () => {
          done();
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
        },
        (error) => {
          window.console.log(error);
          loading();
        }
      );
    },
    rowDel(row) {
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return deleteDishonest(row.id);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
        });
    },
    handleDelete() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择至少一条数据");
        return;
      }
      this.$confirm("确定将选择数据删除?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return deleteDishonest(this.ids);
        })
        .then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          this.$refs.crud.toggleSelection();
        });
    },
    beforeOpen(done, type) {
      if (["edit", "view"].includes(type)) {
        getDetailDishonest(this.form.id).then((res) => {
          this.form = res.data.data;
        });
      }
      done();
    },
    searchReset() {
      this.query = {};
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      let trimParams = trimmedParams(params);
      this.query = trimParams;
      this.page.currentPage = 1;
      this.onLoad(this.page, trimParams);
      done();
    },
    selectionChange(list) {
      this.selectionList = list;
    },
    selectionClear() {
      this.selectionList = [];
      this.$refs.crud.toggleSelection();
    },
    currentChange(currentPage) {
      this.page.currentPage = currentPage;
    },
    sizeChange(pageSize) {
      this.page.pageSize = pageSize;
    },
    onLoad(page, params = {}) {
      this.loading = true;
      getListDishonest(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.$nextTick(() => {
          this.$refs.crud?.refreshTable();
        });
        this.loading = false;
        this.selectionClear();
      });
    },
  },
};
</script>

<style lang="scss" scoped></style>
