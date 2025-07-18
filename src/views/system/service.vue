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
          v-if="permission.indexcoupongoods_delete"
          @click="handleDelete"
          >删 除
        </el-button>
      </template>
      <template #fileUrl="{ row }">
        <span v-copy="row.fileUrl" style="color: #409eff">{{
          row.fileUrl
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
  getServiceList as getList,
  getService as getDetail,
  saveService,
  // add,
  // update,
  deleteService as remove,
} from "@/api/system/service";
import { mapGetters } from "vuex";

import { trimmedParams } from "@/util/util";

export default {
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
        viewBtn: false,
        // selection: true,
        // editBtn: true,
        column: [
          {
            label: "客服名称",
            prop: "contactName",
            addDisplay: true,
            editDisplay: true,
            search: true,
            span: 24,
            rules: [
              {
                required: true,
                message: "请输入客服名称",
                trigger: "blur",
              },
            ],
            minWidth: 80,
          },

          {
            label: "链接地址",
            prop: "fileUrl",
            minWidth: 300,
            slot: true,
            span: 24,
          },
          {
            label: "创建时间",
            prop: "createTime",
            minWidth: 108,
            addDisplay: false,
            editDisplay: false,
          },
          // {
          //   label: "排序",
          //   prop: "sort",
          //   rules: [
          //     {
          //       required: true,
          //       message: "请输入排序",
          //       trigger: "blur",
          //     },
          //   ],
          // },
        ],
      },
      data: [],
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        // addBtn: this.vaildData(this.permission.indexcoupongoods_add, false),
        // viewBtn: this.vaildData(this.permission.indexcoupongoods_view, false),
        // delBtn: this.vaildData(this.permission.indexcoupongoods_delete, false),
        // editBtn: this.vaildData(this.permission.indexcoupongoods_edit, false),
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
      saveService(row).then(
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
      let id = row?.id;
      let contactName = row?.contactName;
      let fileUrl = row?.fileUrl;

      let editForm = { id, contactName, fileUrl };
      saveService(editForm).then(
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
          return remove(row.id);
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
          return remove(this.ids);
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
        getDetail(this.form.id).then((res) => {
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
      // console.log("-------", params, this.query);
      this.loading = true;
      getList(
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
