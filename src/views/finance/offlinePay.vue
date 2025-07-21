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
      <template slot="menuLeft">
        <!-- <el-button
          type="warning"
          size="small"
          plain
          icon="el-icon-download"
          @click="handleExport"
          >导出
        </el-button> -->
      </template>
      <template
        v-for="col in slotsColumns"
        :slot="col.prop"
        slot-scope="{ row }"
      >
        <span v-if="col.copy" :key="col.prop" v-copy="row[col.prop]">
          {{ row[col.prop] }}</span
        >
      </template>
      <template slot="state" slot-scope="{ row }">
        <tag-common name="state" :value="row.state"></tag-common>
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
  </basic-container>
</template>

<script>
import { getOfflineDetailList, getOfflineMoneyStats } from "@/api/bill.js";
import { mapGetters } from "vuex";
import { getToken } from "@/util/auth";
import qs from "qs";
import { ApproveStatusDict, BillApproveTypeDict } from "@/const/enum";
import tagCommon from "@/components/common/tagCommon.vue";
import { formatMoney, trimmedParams } from "@/util/util";
import commonStatsHeader from "./modules/commonStatsHeader";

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
            minWidth: 150,
          },
          {
            label: "订单编号",
            prop: "orderNo",
            search: true,
            minWidth: 180,
            slot: true,
            copy: true,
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
            slot: true,
            copy: true,
          },
          {
            label: "商品名称",
            prop: "goodsTitle",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          // {
          //   label: "身份证号",
          //   prop: "idCard",
          //   search: true,
          //   minWidth: 150,
          // },
          // {
          //   label: "账单类型",
          //   prop: "type",
          //   type: "select",
          //   dicData: [
          //     {
          //       label: "增值服务",
          //       value: 1,
          //     },
          //     {
          //       label: "首次押金",
          //       value: 2,
          //     },
          //     {
          //       label: "二次押金",
          //       value: 3,
          //     },
          //     {
          //       label: "溢价金",
          //       value: 4,
          //     },
          //     {
          //       label: "租金",
          //       value: 5,
          //     },
          //     {
          //       label: "滞纳金",
          //       value: 6,
          //     },
          //     {
          //       label: "运费",
          //       value: 7,
          //     },
          //     {
          //       label: "损坏赔偿",
          //       value: 8,
          //     },
          //     {
          //       label: "超时费用",
          //       value: 9,
          //     },
          //     {
          //       label: "结算尾款",
          //       value: 10,
          //     },
          //   ],
          // },
          {
            label: "期数",
            prop: "orderNumber",
            minWidth: 60,
          },
          {
            label: "账单金额",
            prop: "originalAmount",
            minWidth: 80,
            formatter: ({ originalAmount }) => formatMoney(originalAmount),
          },
          {
            label: "实际支付金额",
            prop: "modifiedAmount",
            minWidth: 100,
            formatter: ({ modifiedAmount }) => formatMoney(modifiedAmount),
          }, // 金额修改都是 modifiedAmount字段
          {
            label: "申请类型",
            prop: "applyType",
            minWidth: 120,
            formatter: ({ applyType }) =>
              BillApproveTypeDict[applyType] || "--",
          },

          {
            label: "申请状态",
            prop: "state",
            search: true,
            slot: true,
            type: "select",
            dicData: Object.entries(ApproveStatusDict).map(([k, v]) => ({
              label: v,
              value: k,
            })),
            minWidth: 100,
          },
          {
            label: "申请凭证",
            prop: "extendField1",
            minWidth: 120,
            type: "img",
            fileType: "img",
            propsHttp: {
              home: this.$store.state.common.cloudDomain,
            },
          },
          // {
          //   label: "申请人",
          //   prop: "applicantName",
          //   search: true,
          // },
          {
            // label: "申请时间",
            label: "支付时间",
            prop: "applyDate",
            minWidth: 150,
          },
          {
            label: "备注",
            prop: "reason",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          { label: "审核人", prop: "approvalName", minWidth: 60 },
          {
            label: "驳回原因",
            prop: "approvalReason",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          // {
          //   label: "支付渠道",
          //   prop: "channel",
          //   search: true,
          //   type: "select",
          //   dicData: [
          //     { label: "微信", value: "微信" },
          //     { label: "支付宝", value: "支付宝" },
          //     { label: "快捷代扣", value: "快捷代扣" },
          //   ],
          // },
          // {
          //   label: "支付时间",
          //   prop: "paymentTime",
          // },
          // {
          //   label: "支付流水号",
          //   prop: "transactionId",
          // },
          // {
          //   label: "支付三方流水号",
          //   prop: "tradeNo",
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
    slotsColumns() {
      return this.option.column.filter((col) => col.slot);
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
      this.$confirm("是否导出线下流水明细数据?", "提示", {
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
      const res = await getOfflineMoneyStats({ billId: this.billId });
      if (res?.data?.data && res?.data?.code == 200) {
        this.stats = this.handleStatsRes(res?.data?.data);
      }

      getOfflineDetailList(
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
