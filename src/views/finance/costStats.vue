<template>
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
      <template #header>
        <stats-header
          class="custom-stats"
          :statsList="stats.slice(0, 3)"
        ></stats-header>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
import { getList, getStatsCost } from "@/api/finance/costStats";
import { mapGetters } from "vuex";
import statsHeader from "./modules/statsHeader";

export default {
  components: { statsHeader },
  data() {
    return {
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
          {
            label: "时间",
            prop: "selectTimeRange",
            type: "daterange",
            hide: true,
            search: true,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
          },

          {
            label: "费用来源",
            prop: "channelCostTypeName",
            search: true,
            hide: true,
            type: "select",
            dicData: [
              { value: "新颜", label: "新颜" },
              { value: "政邦", label: "政邦" },
              { value: "爱签", label: "爱签" },
            ],
          },
          {
            label: "用户姓名",
            prop: "name",
            search: true,
          },
          {
            label: "用户电话",
            prop: "phone",
            search: true,
          },
          {
            label: "渠道",
            prop: "channelCode",
            searchPlaceholder: "请选择 渠道类型",
            search: true,
            type: "select",
            dicData: this.$store.getters.channelList,
            // dicUrl: "/api/blade-channel/channel/dict/list",
            props: {
              label: "name",
              value: "code",
            },
          },
          {
            label: "渠道类型名称",
            prop: "channelTypeName",
            // search: true,
          },
          {
            label: "次数",
            prop: "num",
            html: true,
            formatter: ({ num }) => {
              return num < 3 ? num : `<span style="color: red">${num}</span>`;
            },
          },
          {
            label: "费用单价",
            prop: "price",
          },
          {
            label: "费用总价",
            prop: "totalPrice",
          },
          {
            label: "创建时间",
            prop: "createTime",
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
    searchReset() {
      this.query = {};
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      this.query = params;
      this.page.currentPage = 1;
      if (
        this.query.selectTimeRange &&
        this.query.selectTimeRange.length == 2
      ) {
        this.query.startTime = this.query.selectTimeRange[0];
        this.query.endTime = this.query.selectTimeRange[1];
        delete this.query.selectTimeRange;
      }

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
    async onLoad(page, params = {}) {
      this.loading = true;
      const resStats = await getStatsCost(params, this.query);
      if (resStats.data?.data) {
        this.stats = resStats.data?.data;
      }
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query)
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.custom-stats {
  padding-bottom: 16px;
}
</style>
