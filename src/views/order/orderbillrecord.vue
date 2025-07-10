<template>
  <!-- <basic-container> -->
  <avue-crud
    :option="option"
    :table-loading="loading"
    :data="data"
    :page="page"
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
    <template slot="status" slot-scope="{ row, index }">
      {{ statuss[row.status + ""] }}
      <el-tooltip
        class="item"
        effect="dark"
        placement="right"
        v-if="row.msg && row.msg.length > 0"
      >
        <div slot="content">
          失败原因：<br />
          {{ row.msg }}
        </div>
        <i class="el-icon-warning-outline" style="color: #dd6161"></i>
      </el-tooltip>
    </template>
  </avue-crud>
  <!-- </basic-container> -->
</template>

<script>
import {
  getList,
  getDetail,
  add,
  update,
  remove,
} from "@/api/order/orderbillrecord";
// import { mapGetters } from "vuex";
// import vue from "../../main";
import { PayType } from "@/const/dicData";
import { formatMoney } from "@/util/util";

export default {
  props: ["billId", "orderId"],
  data() {
    return {
      form: {},
      query: {},
      loading: true,
      statuss: { 1: "成功", 2: "取消", 3: "失败" },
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
        selection: false,
        menu: false,
        menuWidth: 100,
        column: [
          {
            label: "订单号",
            prop: "orderNo",
            minWidth: 160,
          },
          {
            label: "收款方式",
            type: "select",
            dicData: PayType,
            prop: "payType",
            minWidth: 90,
            rules: [
              {
                required: true,
                message: "请选择收款方式",
                trigger: "blur",
              },
            ],
          },
          {
            label: "账期期数",
            prop: "billNumber",
            minWidth: 80,
            rules: [
              {
                required: true,
                message: "请输入收款金额",
                trigger: "blur",
              },
            ],
          },

          {
            label: "收款金额",
            prop: "money",
            minWidth: 80,
            formatter: ({ money }) => formatMoney(money),
            rules: [
              {
                required: true,
                message: "请输入收款金额",
                trigger: "blur",
              },
            ],
          },

          {
            label: "描述信息",
            prop: "msg",
            overHidden: true,
            showOverflowTooltip: true,
            minWidth: 100,
            rules: [
              {
                required: true,
                message: "请输入描述信息",
                trigger: "blur",
              },
            ],
          },
          {
            label: "创建时间",
            prop: "createTime",
            minWidth: 140,
          },
          // {
          //   label: "支付结果",
          //   type: "select",
          //   slot: true,
          //   prop: "status",
          // },
          // {
          //   label: "支付凭证",
          //   prop: "voucher",
          //   type: "img",
          //   propsHttp: {
          //     home: this.$store
          //       ? this.$store.state.common.cloudDomain
          //       : vue.$store.state.common.cloudDomain,
          //   },
          // },
          // {
          //   label: "回款专员",
          //   prop: "collectionUserId",
          //   type: "select",
          //   dicUrl: "/api/blade-user/user-list",
          //   props: {
          //     label: "name",
          //     value: "id",
          //   },
          // },
        ],
      },
      data: [],
    };
  },
  computed: {
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
  },
  methods: {
    rowSave(row, done, loading) {
      add(row).then(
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
      update(row).then(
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
      this.query = params;
      this.page.currentPage = 1;
      this.onLoad(this.page, params);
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
      if (this.orderId) {
        params.orderId = this.orderId;
      } else {
        params.billId = this.billId;
      }
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        data.records.forEach((r) => {
          if (r.collectionUserId == -1) {
            r.collectionUserId = "";
          }
          r.type = Number(r.type);
        });
        this.loading = false;
        this.selectionClear();
      });
    },
  },
  watch: {
    billId: function () {
      this.onLoad(false);
    },
  },
};
</script>

<style></style>
