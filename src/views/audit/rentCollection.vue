<template>
  <basic-container>
    <avue-crud
      :option="option"
      :key="table_key"
      :table-loading="loading"
      :data="data"
      :page="page"
      :permission="permissionList"
      v-model="form"
      ref="crud"
      @search-change="searchChange"
      @search-reset="searchReset"
      @selection-change="selectionChange"
      @current-change="currentChange"
      @size-change="sizeChange"
      @on-load="onLoad"
    >
      <template #menu="{ row, index, size }">
        <div
          style="
            display: grid;
            grid-template-columns: repeat(1, auto);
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
            v-bind:type="'rentCollection'"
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
import { mapGetters } from "vuex";
import { order_first_trial } from "../../components/order/order_dialog";
import order_button from "../../components/order/order_button";
import order_list_item from "../../components/order/order_list_item";
import { getRentCollectionList } from "../../api/audit/ordercollectionrecord";
import dayjs from "dayjs";
import { getAuditorUserList } from "../../api/audit/orderexamine";

export default {
  components: {
    order_button,
    order_list_item,
  },
  data() {
    return {
      form: {},
      query: {},
      table_key: 0,
      loading: true,
      orderLabels: [
        "orderNo",
        "channelName",
        "waitCollectionUserInfo",
        "lease",
        "waitCollectionStatusInfo",
        "collectionRecordInfo",
        "waitCollectionRentInfo",
      ],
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
        delBtn: false,
        addBtn: false,
        index: false,
        viewBtn: false,
        editBtn: false,
        selection: false,
        menuWidth: 100,
        column: [
          {
            label: "订单编号",
            prop: "orderNo",
            width: 200,
            slot: true,
            hide: true,
            search: true,
            searchSpan: 4,
            searchOrder: 1,
          },
          {
            label: "审核员",
            prop: "examineId",
            searchSpan: 4,
            slot: true,
            hide: true,
            search: true,
            type: "select",
            props: {
              label: "realName",
              value: "id",
            },
            dicData: [],
          },
          {
            label: "审核员",
            prop: "examineUserName",
            slot: true,
            hide: true,
            search: false,
          },
          {
            label: "用户姓名",
            prop: "clientName",
            searchSpan: 4,
            slot: true,
            hide: true,
            search: true,
          },
          {
            label: "手机号",
            prop: "phone",
            width: 230,
            searchSpan: 4,
            slot: true,
            hide: true,
            search: true,
          },
          {
            label: "商品名称",
            prop: "goodsTitle",
            width: 230,
            searchSpan: 4,
            slot: true,
            hide: true,
            search: true,
          },
          {
            label: "逾期状态",
            prop: "overdue",
            type: "select",
            searchSpan: 4,
            hide: true,
            search: true,
            props: {
              label: "name",
              value: "code",
            },
            dicData: [
              {
                name: "未逾期",
                code: 1,
              },
              {
                name: "已逾期",
                code: 2,
              },
            ],
          },
          {
            label: "付租状态",
            prop: "status",
            type: "select",
            searchSpan: 4,
            hide: true,
            search: true,
            props: {
              label: "name",
              value: "code",
            },
            dicData: [
              {
                name: "已收款",
                code: 2,
              },
              {
                name: "未收款",
                code: 1,
              },
            ],
          },
          {
            label: "收租日",
            prop: "startTime",
            type: "daterange",
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            searchSpan: 8,
            searchRange: true,
            hide: true,
            search: true,
          },
          {
            label: "渠道来源",
            prop: "channelName",
            width: 100,
          },
          {
            label: "用户信息",
            prop: "waitCollectionUserInfo",
            width: 240,
          },
          {
            label: "租赁方案",
            prop: "waitCollectionRentInfo",
            width: 200,
          },
          {
            label: "订单状态",
            prop: "waitCollectionStatusInfo",
            width: 260,
          },
          {
            label: "付租期数",
            prop: "lease",
            width: 70,
          },
          {
            label: "付款时间",
            prop: "payTime",
            width: 90,
          },
          {
            label: "付款金额",
            prop: "rentCollectionMoney",
            width: 100,
          },
          {
            label: "收租记录",
            prop: "collectionRecordInfo",
            width: 180,
          },
          {
            label: "收租人",
            prop: "userName",
            width: 70,
          },
        ],
      },
      data: [],
      fn: { start: this.start, end: this.end },
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.orderexamine_add, false),
        viewBtn: this.vaildData(this.permission.orderexamine_view, false),
        delBtn: this.vaildData(this.permission.orderexamine_delete, false),
        editBtn: this.vaildData(this.permission.orderexamine_edit, false),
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
      console.log("--2---");
      this.table_key = new Date().getTime();
    },
    getTask() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择至少一条数据");
        return;
      }
      const data = { orderIds: this.ids, reset: false };
      order_first_trial({ data: data, fn: this.fn });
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
      // params.examineFirst = 1;
      if (this.query.startTime && this.query.startTime.length == 2) {
        this.query.beginStartTime = dayjs(
          this.query.startTime[0] + " 00:00:00"
        ).format("YYYY-MM-DD HH:mm:ss");
        this.query.endStartTime = dayjs(
          this.query.startTime[1] + " 23:59:59"
        ).format("YYYY-MM-DD HH:mm:ss");
        delete this.query.startTime;
      }

      if (this.query.rentTime && this.query.rentTime.length == 2) {
        this.query.beginRentTime = this.query.rentTime[0];
        this.query.endRentTime = this.query.rentTime[1];
        delete this.query.rentTime;
      }
      var domain = this.$store.state.common.cloudDomain;
      getRentCollectionList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        for (const item of data.records) {
          item.domain = domain;
        }
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },
  },
  mounted() {
    console.log("------------mounted");
    let para = { roleAlias: "auditor_director" };
    this.users = [];
    getAuditorUserList(para).then((res) => {
      console.log(res.data.data);
      this.users = res.data.data;
    });
    para = { roleAlias: "auditor" };
    getAuditorUserList(para).then((res) => {
      for (const d of res.data.data) {
        var isExist = false;
        for (const user of this.users) {
          if (d.id === user.id) {
            isExist = true;
          }
        }
        if (!isExist) {
          this.users.push(d);
        }
      }
      this.option.column[1].dicData = this.users;
      console.log(this.users);
    });
  },
};
</script>

<style scoped>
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
</style>
