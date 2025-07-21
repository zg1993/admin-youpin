<template>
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
      <el-button
        type="warning"
        size="small"
        plain
        icon="el-icon-download"
        @click="handleExport"
        >导出
      </el-button>
    </template>
    <template slot="state" slot-scope="{ row }">
      <tag-common name="payStatus" :value="row.state"></tag-common>
    </template>
    <template #header>
      <common-stats-header
        class="custom-stats"
        :statsList="stats"
        v-show="stats.length"
        :rowSpan="12"
      ></common-stats-header>
    </template>
  </avue-crud>
</template>

<script>
import { getOnlineDetailList, getOnlineMoneyStats } from "@/api/bill.js";
import { mapGetters } from "vuex";
import { getToken } from "@/util/auth";
import qs from "qs";
import { PayStatusDict } from "@/const/enum";
import tagCommon from "@/components/common/tagCommon.vue";
import { formatMoney, trimmedParams } from "@/util/util";
import commonStatsHeader from "./modules/commonStatsHeader";

let payDicData = [];
for (let [k, v] of Object.entries(PayStatusDict)) {
  payDicData.push({ label: v, value: k });
}

export default {
  components: { tagCommon, commonStatsHeader },
  props: {
    billId: { type: String, default: undefined },
    isShowSearch: { type: Boolean, default: true },
  },
  data() {
    return {
      stats: [],
      exportQueryStartTime: "",
      exportQueryEndTime: "",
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
        searchShow: this.isShowSearch,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: true,
        addBtn: false,
        // editBtn: false,
        // delBtn: false,
        menu: false,
        // viewBtn: true,
        // selection: true,
        // name  用户姓名  phone 用户电话
        // channelCode  渠道code channelTypeName  渠道类型名称  num 次数
        column: [
          {
            label: "流水id",
            prop: "id",
            minWidth: 160,
          },
          {
            label: "订单编号",
            prop: "orderNo",
            search: true,
            minWidth: 160,
          },
          {
            label: "用户姓名",
            prop: "name",
            search: true,
          },
          {
            label: "手机号",
            prop: "phone",
            search: true,
            minWidth: 100,
          },
          {
            label: "商品名称",
            prop: "goodsTitle",
            overHidden: true,
            showOverflowTooltip: true,
            minWidth: 120,
          },
          {
            label: "账单类型",
            prop: "type",
            type: "select",
            dicData: [
              {
                label: "增值服务",
                value: 1,
              },
              {
                label: "首次押金",
                value: 2,
              },
              {
                label: "二次押金",
                value: 3,
              },
              {
                label: "溢价金",
                value: 4,
              },
              {
                label: "租金",
                value: 5,
              },
              {
                label: "滞纳金",
                value: 6,
              },
              {
                label: "运费",
                value: 7,
              },
              {
                label: "损坏赔偿",
                value: 8,
              },
              {
                label: "超时费用",
                value: 9,
              },
              {
                label: "结算尾款",
                value: 10,
              },
            ],
          },
          {
            label: "期数",
            prop: "orderNumber",
            minWidth: 60,
          },

          {
            label: "账单金额",
            prop: "amount",
            minWidth: 80,
            formatter: ({ amount }) => formatMoney(amount),
          },
          {
            label: "支付渠道",
            prop: "channel",
            search: true,
            type: "select",
            dicData: [
              { label: "微信", value: "微信" },
              { label: "支付宝", value: "支付宝" },
              { label: "快捷代扣", value: "快捷代扣" },
            ],
          },
          {
            label: "支付时间",
            prop: "paymentTime",
            minWidth: 130,
          },
          {
            label: "支付流水号",
            prop: "transactionId",
            minWidth: 140,
          },
          {
            label: "支付三方流水号",
            prop: "tradeNo",
            minWidth: 150,
          },
          {
            slot: true,
            label: "支付状态",
            prop: "state",
            search: true,
            type: "select",
            minWidth: 90,
            dicData: payDicData,
          },

          // {
          //   label: "身份证号",
          //   prop: "idCard",
          //   search: true,
          //   minWidth: 140,
          // },
          {
            label: "支付时间",
            prop: "selectTimeRange",
            type: "daterange",
            hide: true,
            search: true,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            change: ({ value }) => {
              if (value?.length) {
                [this.exportQueryStartTime, this.exportQueryEndTime] = value;
              } else {
                this.exportQueryEndTime = "";
                this.exportQueryEndTime = "";
                if (this.query?.startDate || this.query?.endDate) {
                  this.query.startDate = "";
                  this.query.endDate = "";
                }
              }
            },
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
  // activated() {},
  watch: {
    billId(val) {
      if (val) {
        this.onLoad(this.page);
      }
    },
  },
  methods: {
    handleExport() {
      this.$confirm("是否导出线上流水明细数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        let baseUrl = "/api/channel/orderPay/download/onLineReport";
        let params = {
          "blade-auth": getToken(),
          startDate: this.exportQueryStartTime || undefined,
          endDate: this.exportQueryEndTime || undefined,
        };
        let downloadUrl = baseUrl + "?" + qs.stringify(params);
        window.open(downloadUrl);
        // downloadFile(downloadUrl);
      });
    },
    searchReset() {
      this.query = {};
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      let trimParams = trimmedParams(params);
      this.query = trimParams;
      this.page.currentPage = 1;
      if (
        this.query.selectTimeRange &&
        this.query.selectTimeRange.length == 2
      ) {
        this.query.startDate = this.query.selectTimeRange[0];
        this.query.endDate = this.query.selectTimeRange[1];
        delete this.query.selectTimeRange;
      }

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
    handleStatsRes(data) {
      return [
        { label: "流水总金额", value: data.billTotalAmount },
        { label: "已支付总金额", value: data.payTotalAmount },
      ];
    },
    async onLoad(page, params = {}) {
      this.loading = true;
      const res = await getOnlineMoneyStats({ billId: this.billId });
      if (res?.data?.data && res?.data?.code == 200) {
        this.stats = this.handleStatsRes(res?.data?.data);
      }

      getOnlineDetailList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query, { billId: this.billId })
      ).then((res) => {
        const data = res.data.data;
        this.page.total = data.total;
        this.data = data.records;
        this.$nextTick(() => {
          this.$refs.crud.refreshTable();
        });
        this.loading = false;
        this.selectionClear();
      });
    },
  },
};
</script>

<style scoped lang="scss">
.custom-stats {
  margin-bottom: 16px;
}
</style>
