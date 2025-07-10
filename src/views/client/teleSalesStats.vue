<template>
  <div>
    <basic-container>
      <avue-crud
        :option="option"
        :table-loading="loading"
        :data="data"
        :page="page"
        v-model="form"
        ref="crud"
        @search-change="searchChange"
        @search-reset="searchReset"
        @selection-change="selectionChange"
        @current-change="currentChange"
        @size-change="sizeChange"
        @on-load="onLoad"
      >
        <template slot="menuLeft">
          <div class="date-shortcut-buttons">
            <el-button
              size="small"
              type="primary"
              plain
              @click="setDateRange('day')"
              >日统计</el-button
            >
            <el-button
              size="small"
              type="primary"
              plain
              @click="setDateRange('week')"
              >本周统计</el-button
            >
            <el-button
              size="small"
              type="primary"
              plain
              @click="setDateRange('month')"
              >本月统计</el-button
            >
          </div>
        </template>
        <template #header>
          <stats-header
            class="custom-stats"
            :statsList="stats.slice(0, 3)"
          ></stats-header>
        </template>
        <!-- 新增时间筛选插槽 -->
        <template slot="dateRangeSearch">
          <el-form-item>
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              style="width: 260px"
              @change="handleDateChange"
            ></el-date-picker>
          </el-form-item>
        </template>
      </avue-crud>
    </basic-container>
  </div>
</template>

<script>
import { auditStatistics } from "@/api/audit/orderexamine";
import { mapGetters } from "vuex";
import { getStatsTeleSale } from "@/api/client/teleSales";

// import statsHeader from "./modules/statsHeader";
// statsHeader
export default {
  components: {},
  data() {
    return {
      dateRange: [], // 新增日期范围数据
      stats: [],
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
        addBtn: false,
        menu: false,
        // name  用户姓名  phone 用户电话
        // channelCode  渠道code channelTypeName  渠道类型名称  num 次数
        column: [
          // 时间筛选 插槽实现
          {
            label: "时间",
            prop: "dateRange",
            search: true,
            searchSlot: true,
            hide: true,
          },
          {
            label: "姓名",
            prop: "name",
            searchPlaceholder: "请选择 用户",
            search: true,
            type: "select",
            dicUrl: "/api/blade-user/list?current=1&size=99",
            props: {
              label: "channelName",
              value: "channelName",
              res: "data.records",
            },
          },
          {
            label: "电销分配客户数",
            prop: "allocateClient",
          },
          {
            label: "客户下单总数",
            prop: "saleOrders",
          },

          {
            label: "转化率(%)",
            prop: "passingRate",
          },

          {
            label: "待收货订单",
            prop: "waitReceive",
          },
          {
            label: "逾期订单",
            prop: "overdueOrders",
          },
          {
            label: "已完结订单",
            prop: "endOrders",
          },
          {
            label: "逾期率(%)",
            prop: "overdueRate",
          },
          // {
          //   label: "审核通过订单数",
          //   prop: "examineAudit",
          // },
          // {
          //   label: "通过率(%)",
          //   prop: "passingRate",
          // },
          // {
          //   label: "待收货订单",
          //   prop: "waitReceive",
          // },

          // {
          //   label: "已完结",
          //   prop: "endOrders",
          // },

          // {
          //   label: "逾期订单",
          //   prop: "overdueOrders",
          // },
          // {
          //   label: "逾期率(%)",
          //   prop: "overdueRate",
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
    // 新增日期变更处理方法
    handleDateChange(val) {
      if (val && val.length === 2) {
        this.query.startTime = val[0];
        this.query.endTime = val[1];
        // 触发查询
        this.page.currentPage = 1;
        this.onLoad(this.page, this.query);
      } else {
        delete this.query.startTime;
        delete this.query.endTime;
      }
    },
    searchReset() {
      // console.info("searchReset");
      this.query = {};
      this.dateRange = []; // 重置日期范围
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      // console.info(params, done, "searchChange");
      this.query = params;
      this.page.currentPage = 1;

      // 如果有日期范围，添加到查询参数
      if (this.dateRange && this.dateRange.length == 2) {
        this.query.startTime = this.dateRange[0];
        this.query.endTime = this.dateRange[1];
      }

      this.onLoad(this.page, this.query);
      done();
    },
    selectionChange(list) {
      // console.info(list, "selectionChange");
      this.selectionList = list;
    },
    selectionClear() {
      // console.info("selectionClear");
      this.selectionList = [];
      this.$refs.crud.toggleSelection();
    },
    currentChange(currentPage) {
      // console.info(currentPage, "currentChange");
      this.page.currentPage = currentPage;
    },
    sizeChange(pageSize) {
      // console.info(pageSize, "sizeChange");
      this.page.pageSize = pageSize;
    },
    async onLoad(page, params = {}) {
      this.loading = true;
      if (params.startTime || params.endTime) {
        params.startTime = params.startTime + " 00:00:00";
        params.endTime = params.endTime + " 23:59:59";
      }
      let obj = {
        currentPage: page.currentPage,
        pageSize: page.pageSize,
        ...params,
      };
      // console.info(obj, "传递的参数");
      getStatsTeleSale(obj).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },

    // 设置日期范围并触发搜索
    setDateRange(type) {
      const today = new Date();
      let startDate, endDate;
      today.setHours(0, 0, 0, 0);
      switch (type) {
        case "day":
          startDate = new Date(today);
          endDate = new Date(today);
          break;
        case "week":
          const day = today.getDay() || 7;
          startDate = new Date(today);
          startDate.setDate(today.getDate() - day + 1);
          endDate = new Date(today);
          endDate.setDate(startDate.getDate() + 6);
          break;
        case "month":
          startDate = new Date(today.getFullYear(), today.getMonth(), 1);
          endDate = new Date(today);
          break;
      }
      const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };
      const range = [formatDate(startDate), formatDate(endDate)];

      // 设置日期范围到组件
      this.dateRange = range;

      // 设置查询参数
      this.query.startTime = range[0];
      this.query.endTime = range[1];

      // 触发查询
      this.page.currentPage = 1;
      this.onLoad(this.page, this.query);
    },
  },
};
</script>

<style lang="scss" scoped>
.custom-stats {
  padding-bottom: 16px;
}

.date-shortcut-buttons {
  display: flex;
  gap: 10px;
  margin-left: 10px;
}
</style>
