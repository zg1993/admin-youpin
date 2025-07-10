<template>
  <basic-container>
    <avue-crud
      :option="options"
      :table-loading="loading"
      :data="data"
      :page="page"
      :permission="permissionList"
      :before-open="beforeOpen"
      v-model="form"
      ref="crud"
      @row-update="rowUpdate"
      @search-change="searchChange"
      @search-reset="searchReset"
      @selection-change="selectionChange"
      @current-change="currentChange"
      @size-change="sizeChange"
      @on-load="onLoad"
    >
    </avue-crud>
  </basic-container>
</template>

<script>
import {
  getChanneStatList,
  getDetail,
  add,
  update,
  getOrderList,
} from "@/api/channel/channel";
import { mapGetters } from "vuex";
import dayjs from "dayjs";
import { toFixed } from "../../constant/goods/constant";

export default {
  data() {
    return {
      orderShow: false,
      form: {},
      query: {},
      table_key: 111,
      chanelId: null,
      orderQuery: {},
      orderPage: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      data: [],
      orderList: [],
    };
  },
  created() {
    console.log(this.userInfo);
  },
  computed: {
    ...mapGetters(["userInfo", "permission", "permission", "tagList", "tag"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.channelstatistics_add, false),
        viewBtn: this.vaildData(this.permission.channelstatistics_view, false),
        delBtn: this.vaildData(this.permission.channelstatistics_delete, false),
        editBtn: this.vaildData(this.permission.channelstatistics_edit, false),
      };
    },
    options() {
      var options = {
        menu: false,
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        menuWidth: 200,
        dialogWidth: 40,
        tip: false,
        border: true,
        // index: true,
        // viewBtn: false,
        // editBtn: false,
        // delBtn: false,
        // menu:false,
        addBtn: this.userInfo.authority.includes("channel"),
        selection: true,
        column: [
          {
            label: "渠道Code",
            prop: "code",
            minWidth: 128,
            search: false,
            searchSpan: 4,
            addDisplay: false,
            editDisplay: false,
            span: 12,
            slot: true,
            fixed: true,
            rules: [
              {
                required: true,
                message: "请输入渠道Code",
                trigger: "blur",
              },
            ],
          },
          {
            label: "渠道名称",
            prop: "channelName",
            search: true,
            searchSpan: 4,
            fixed: true,
            span: 12,
            rules: [
              {
                required: true,
                message: "请输入渠道名称",
                trigger: "blur",
              },
            ],
            type: "select",
            dicData: this.$store.getters.channelList,
            // dicUrl: "/api/blade-channel/channel/dict/list",
            props: {
              label: "name",
              value: "code",
            },
            clearable: true,
          },

          {
            label: "pv",
            addDisplay: false,
            editDisplay: false,
            prop: "clickNum",
          },
          // {
          //   label: "注册数量",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "registerNum",
          // },
          // {
          //   label: "申请数量",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "applyNum",
          // },
          // {
          //   label: "机审不通过",
          //   addDisplay: false,
          //   editDisplay: false,
          //   width: 90,
          //   prop: "auditRefuse",
          // },
          // {
          //   label: "通过率（%）",
          //   addDisplay: false,
          //   editDisplay: false,
          //   width: 90,
          //   prop: "passingRate",
          // },
          {
            label: "总下单数",
            addDisplay: false,
            editDisplay: false,
            prop: "allOrders",
          },
          {
            label: "审核中订单",
            addDisplay: false,
            editDisplay: false,
            width: 90,
            prop: "examineOrders",
          },
          {
            label: "审核拒绝订单",
            width: 90,
            addDisplay: false,
            editDisplay: false,
            prop: "examineRefuse",
          },
          {
            label: "待签合同订单",
            width: 90,
            addDisplay: false,
            editDisplay: false,
            prop: "waitContract",
          },
          {
            label: "待发货订单",
            width: 90,
            addDisplay: false,
            editDisplay: false,
            prop: "waitSend",
          },
          {
            label: "待收货订单",
            width: 90,
            addDisplay: false,
            editDisplay: false,
            prop: "waitReceive",
          },
          {
            label: "合约中订单",
            addDisplay: false,
            editDisplay: false,
            prop: "contractOrders",
          },
          {
            label: "逾期订单",
            addDisplay: false,
            editDisplay: false,
            prop: "overdueOrders",
          },
          {
            label: "已取消订单",
            addDisplay: false,
            editDisplay: false,
            prop: "cancelOrders",
          },
          {
            label: "已完结订单",
            addDisplay: false,
            editDisplay: false,
            prop: "endOrders",
          },
          // 一下三个字段未对
          {
            label: "到期订单",
            addDisplay: false,
            editDisplay: false,
            prop: "expiredorders",
          },
          {
            label: "到期以还订单",
            addDisplay: false,
            editDisplay: false,
            prop: "expiredRepaidorders",
          },
          {
            label: "已回款订单率",
            addDisplay: false,
            editDisplay: false,
            prop: "collectionRate",
          },
          {
            label: "日期",
            prop: "createTime",
            type: "daterange",
            searchSpan: 8,
            addDisplay: false,
            editDisplay: false,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            hide: false,
            // search: true,
          },
        ],
      };
      if (!this.userInfo.tenantId.includes("000000")) {
        options.column = options.column.filter((item) => {
          if (item.prop == "realName") {
            return false;
          }
          return true;
        });
      }
      return options;
    },

    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
  },
  methods: {
    resetHeightHandler() {
      let t = this;
      window.addEventListener("resize", function () {
        t.resetHeight();
      });
      t.resetHeight();
    },
    resetHeight() {
      let windowHeight = document.body.clientHeight;
      let header =
        document.getElementsByClassName("avue-header")[0].clientHeight;
      let avueTags =
        document.getElementsByClassName("avue-tags")[0].clientHeight;
      let search =
        document.getElementsByClassName("avue-crud-search")[0].clientHeight;
      this.option.height = windowHeight - header - avueTags - search - 160;
      this.visible = false;
      this.$nextTick(() => {
        this.visible = true;
      });
    },
    handleClose(done) {
      done();
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     done();
      //   })
      //   .catch(_ => {});
    },

    showOrders(id) {
      this.chanelId = id;
      this.table_key = new Date().getTime();
      this.orderShow = true;
    },
    openPoster(row) {
      let goPage = "/tool/template";
      let tag;
      this.tagList.map((item, index) => {
        const url = item.value ? item.value : item;
        if (url.substring(0, url.indexOf("?")) == goPage) {
          tag = item;
        }
      });
      console.log(goPage, tag);
      this.$store.commit("DEL_TAG", tag);
      this.$router.push({
        path: goPage,
        query: {
          chanelCode: row.code,
          id: row.id,
        },
      });
    },
    qrcode() {
      return process.env.VUE_APP_MOBILE;
    },
    orderExamineNum(row) {
      var clickNum = row.clickNum == "" ? 0 : row.clickNum;
      return (
        toFixed(
          Number.parseFloat(clickNum) <= 0
            ? 0
            : Number.parseFloat(row.orderExamineNum) /
                Number.parseFloat(clickNum),
          2
        ) + "%"
      );
    },

    rowSave(row, done, loading) {
      delete row.createTime;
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
      delete row.createTime;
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
      if (this.query.createTime && this.query.createTime.length == 2) {
        this.query.beginCreateTime = dayjs(
          this.query.createTime[0] + " 00:00:00"
        ).format("YYYY-MM-DD HH:mm:ss");
        this.query.endCreateTime = dayjs(
          this.query.createTime[1] + " 23:59:59"
        ).format("YYYY-MM-DD HH:mm:ss");
        delete this.query.createTime;
      }
      getChanneStatList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        for (var item of this.data) {
          item.clickNum = item.clickNum == "" ? 0 : item.clickNum;
        }
        this.loading = false;
        this.selectionClear();
      });
    },
    ordersOnLoad(page, params = {}) {
      this.loading = true;
      if (
        this.orderQuery.createTime &&
        this.orderQuery.createTime.length == 2
      ) {
        this.orderQuery.beginCreateTime = dayjs(
          this.orderQuery.createTime[0] + " 00:00:00"
        ).format("YYYY-MM-DD HH:mm:ss");
        this.orderQuery.endCreateTime = dayjs(
          this.orderQuery.createTime[1] + " 23:59:59"
        ).format("YYYY-MM-DD HH:mm:ss");
        delete this.orderQuery.createTime;
      }
      params.id = this.chanelId;
      getOrderList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.orderQuery)
      ).then((res) => {
        const data = res.data.data;
        this.orderPage.total = data.total;
        this.orderList = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },
    orderSearchChange(params, done) {
      this.orderQuery = params;
      this.orderPage.currentPage = 1;
      this.ordersOnLoad(this.orderPage, params);
      done();
    },
    orderSearchReset() {
      this.orderPage = {};
      this.onLoad(this.orderPage);
    },
    orderCurrentChange(currentPage) {
      this.orderPage.currentPage = currentPage;
    },
    orderSizeChange(pageSize) {
      this.orderPage.pageSize = pageSize;
    },
  },
};
</script>

<style scoped>
.one_line {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
:deep .el-tabs__item {
  padding: 0 10px !important;
}

/*:deep .avue-crud__menu {*/
/*  display: none;*/
/*}*/

:deep .el-tabs__header {
  margin: 0 0 0px !important;
}
:deep .avue-crud__pagination {
  padding: 0px 0 0px 10px !important;
}

:deep .el-col {
  margin-bottom: 0px !important;
}

:deep .avue-crud__search .el-form-item--mini.el-form-item,
.avue-crud__search .el-form-item--small.el-form-item {
  margin-bottom: 5px;
}

:deep .el-dialog__body {
  padding: 20px 20px !important;
}
</style>
