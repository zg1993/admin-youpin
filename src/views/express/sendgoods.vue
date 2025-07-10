<template>
  <basic-container>
    <avue-crud
      :option="option"
      :table-loading="loading"
      :data="data"
      :key="table_key"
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
        <div>
          <el-button
            icon="el-icon-download"
            type="primary"
            plain
            @click="exportSend"
            >导出记录</el-button
          >
          <span style="font-size: 15px; color: #dd6161"
            >今日待收货订单{{ toadyCount }}条</span
          >
        </div>
      </template>
      <template #menu="{ row, index, size }">
        <div
          style="
            display: grid;
            grid-template-columns: repeat(2, auto);
            align-items: center;
            align-content: space-between;
            justify-items: end;
            justify-content: center;
          "
        >
          <order_button
            v-bind:order="row"
            @start="start"
            @end="end"
            v-bind:type="'sendgoods'"
          ></order_button>
        </div>
      </template>
      <template :slot="item" slot-scope="scope" v-for="item in orderLabels">
        <order_list_item
          v-bind:order="scope.row"
          v-bind:type="item"
          :key="item"
        ></order_list_item>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
import {
  getList,
  getDetail,
  add,
  update,
  remove,
  todayCount,
} from "@/api/express/sendgoods";
import { mapGetters } from "vuex";
import order_list_item from "../../components/order/order_list_item";
import order_button from "../../components/order/order_button";
import dayjs from "dayjs";
import { exportSend } from "../../api/express/sendgoods";
import { trimmedParams } from "@/util/util";

export default {
  components: {
    order_list_item,
    order_button,
  },
  data() {
    return {
      form: {},
      query: {},
      loading: true,
      table_key: 111,
      toadyCount: 0,
      domain: this.$store.state.common.cloudDomain,
      orderLabels: [
        "orderNo",
        "sendUser",
        "sendStatus",
        "goodsInfo",
        "rentInfo",
        "depositMoney",
        "note",
        "danger",
        "distribute",
        "goodsSn",
        "remarks",
        "channelName",
      ],
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      option: {
        searchLabelWidth: 90,
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: false,
        editBtn: false,
        delBtn: false,
        addBtn: false,
        viewBtn: false,
        selection: false,
        menuWidth: 200,
        column: [
          {
            label: "渠道来源",
            prop: "channelName",
            minWidth: 140,
            search: true,
            type: "select",
            dicData: this.$store.getters.channelList,
            searchSpan: 4,
            props: {
              label: "name",
              value: "name",
              // value: "code",
            },
            rules: [
              {
                required: true,
                message: "请输入渠道来源",
                trigger: "blur",
              },
            ],
          },
          {
            label: "订单编号",
            prop: "no",
            search: true,
            searchSpan: 4,
            hide: true,
          },
          {
            label: "订单编号",
            prop: "orderNo",
            minWidth: 200,
            searchSpan: 4,
            // search: true,
            slot: true,
          },
          {
            label: "商品信息",
            prop: "goodsInfo",
            minWidth: 220,
          },
          {
            label: "收件人信息",
            prop: "sendUser",
            minWidth: 240,
            rules: [
              {
                required: true,
                message: "请输入订单编号",
                trigger: "blur",
              },
            ],
          },
          {
            label: "发货状态",
            prop: "sendStatus",
            search: true,
            searchSpan: 4,
            type: "select",
            dicData: [
              {
                label: "未发货",
                value: 0,
              },
              {
                label: "已发货",
                value: 1,
              },
              {
                label: "已签收",
                value: 2,
              },
            ],
            value: 0,
            minWidth: 280,
          },
          {
            label: "客户名字",
            prop: "userName",
            search: true,
            searchSpan: 4,
            hide: true,
          },
          {
            label: "客户手机号",
            prop: "phone",
            search: true,
            searchSpan: 4,
            hide: true,
          },
          // {},
          {
            label: "备注说明",
            prop: "note",
            rules: [
              {
                required: true,
                message: "请输入备注说明",
                trigger: "blur",
              },
            ],
          },
          {
            label: "发货信息",
            prop: "goodsSn",
            minWidth: 160,
            rules: [
              {
                required: true,
                message: "请输入商品SN码",
                trigger: "blur",
              },
            ],
          },
          {
            label: "发货时间",
            prop: "createTime",
            type: "daterange",
            searchSpan: 6,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            hide: true,
            search: true,
          },
        ],
      },
      data: [],
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.sendgoods_add, false),
        viewBtn: this.vaildData(this.permission.sendgoods_view, false),
        delBtn: this.vaildData(this.permission.sendgoods_delete, false),
        editBtn: this.vaildData(this.permission.sendgoods_edit, false),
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
  methods: {
    start() {},
    end(key) {
      this.table_key = new Date().getTime();
    },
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
    exportSend() {
      exportSend(this.query).then((res) => {
        console.log(res);
        var blob = new Blob([res.data], {
          type: "application/vnd.ms-excel;charset=utf-8",
        });
        var downloadElement = document.createElement("a");
        var href = window.URL.createObjectURL(blob); //创建下载的链接
        downloadElement.href = href;
        downloadElement.download = "导出文件.xls"; //下载后文件名
        document.body.appendChild(downloadElement);
        downloadElement.click(); //点击下载
        document.body.removeChild(downloadElement); //下载完成移除元素
        window.URL.revokeObjectURL(href); //释放掉blob对象
      });
    },
    onLoad(page, params = {}) {
      if (this.query.createTime && this.query.createTime.length == 2) {
        this.query.beginCreateTime = dayjs(
          this.query.createTime[0] + " 00:00:00"
        ).format("YYYY-MM-DD HH:mm:ss");
        this.query.endCreateTime = dayjs(
          this.query.createTime[1] + " 23:59:59"
        ).format("YYYY-MM-DD HH:mm:ss");
        delete this.query.createTime;
      }
      this.loading = true;
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        for (const item of data.records) {
          item.domain = this.domain;
        }
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
      todayCount().then((res) => {
        this.toadyCount = res.data.data;
      });
    },
  },
};
</script>

<style scoped>
:deep .el-tabs__item {
  padding: 0 10px !important;
}

/*:deep .avue-crud__menu {*/
/*  display: none;*/
/*}*/

/*  :deep .el-tabs__header {*/
/*    margin: 0 0 0px !important;*/
/*}*/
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
</style>
