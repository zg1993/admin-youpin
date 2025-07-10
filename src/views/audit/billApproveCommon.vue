<template>
  <basic-container>
    <avue-crud
      :option="option"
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
      <template slot="menuLeft"> </template>
      <template #menu="{ row }">
        <div class="custom-menu">
          <el-button
            v-permission="['admin']"
            @click="showConfirm(row, ApproveStatusEnum.APPROVED)"
            v-show="isShowApprovedBtn(row.state)"
            type="primary"
            size="small"
            >审批通过</el-button
          >
          <el-button
            v-permission="['admin']"
            @click="onReject(row, ApproveStatusEnum.REJECTED)"
            v-show="isShowRejectBtn(row.state)"
            type="danger"
            size="mini"
            >审批驳回</el-button
          >
        </div>
      </template>
      <template #state="{ row }"
        ><tag-common name="state" :value="row.state"></tag-common>
      </template>
    </avue-crud>
    <reject-approve-dlg
      ref="rejectApproveRef"
      @refresh-list="refreshList"
    ></reject-approve-dlg>
  </basic-container>
</template>

<script>
import { getCommonBillList as getList, approveBillRecord } from "@/api/bill";
import rejectApproveDlg from "./modules/rejectApproveDlg.vue";
import { mapGetters } from "vuex";
import {
  GoodsAppTypeEnum,
  BillApproveTypeEnum,
  ApproveStatusDict,
  ApproveStatusEnum,
} from "@/const/enum";
import tagCommon from "@/components/common/tagCommon.vue";
import { formatMoney, trimmedParams } from "@/util/util";

const stateSelect = [];
for (let [k, v] of Object.entries(ApproveStatusDict)) {
  if (k != GoodsAppTypeEnum.MINE) {
    stateSelect.push({
      label: v,
      value: k,
    });
  }
}

export default {
  components: { rejectApproveDlg, tagCommon },
  props: {
    applyType: {
      type: String,
      default: "",
    },
    columns: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      BillApproveTypeEnum,
      ApproveStatusDict,
      ApproveStatusEnum,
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
        // stripe: true,
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: true,
        menu: true,
        editBtn: false,
        delBtn: false,
        selection: true,
        addBtn: false,
        column: [
          {
            label: "订单编号",
            prop: "orderNo",
            search: true,
            minWidth: 180,
          },
          {
            label: "订单分期编号",
            prop: "originalBillId",
            minWidth: 180,
          },
          {
            label: "申请状态",
            prop: "state",
            search: true,
            slot: true,
            type: "select",
            dicData: stateSelect,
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
            label: "用户姓名",
            prop: "name",
            search: true,
          },
          {
            label: "手机号",
            prop: "phone",
            search: true,
            minWidth: 110,
          },
          {
            label: "身份证号",
            prop: "idCard",
            search: true,
            minWidth: 146,
          },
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
          ...this.columns,

          {
            label: "申请人",
            prop: "applicantName",
            search: true,
          },
          {
            label: "申请时间",
            prop: "applyDate",
            minWidth: 140,
          },
          {
            label: "申请备注",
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
        ],
      },
      data: [],
    };
  },
  computed: {
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.indexcoupongoods_add, false),
        viewBtn: this.vaildData(this.permission.indexcoupongoods_view, false),
        delBtn: this.vaildData(this.permission.indexcoupongoods_delete, false),
        editBtn: this.vaildData(this.permission.indexcoupongoods_edit, false),
      };
    },
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
    isShowApprovedBtn() {
      return (status) => {
        return status == ApproveStatusEnum.PENDING;
      };
    },
    isShowRejectBtn() {
      return (status) => {
        return status == ApproveStatusEnum.PENDING;
      };
    },
  },
  mounted() {},
  activated() {
    this.refreshList();
    this.$refs.crud?.refreshTable();
  },

  methods: {
    onReject(row, approveStatus) {
      this.$refs.rejectApproveRef.open(row.id, this.applyType, approveStatus);
    },
    async onApproce(applyId, approveStatus) {
      // {applyId, approvalResult, approvedType,reason}
      let formData = {
        applyId,
        approvedType: this.applyType,
        reason: "",
        approvalResult: approveStatus,
      };
      const res = await approveBillRecord(formData);
      if (res.data?.code == 200) {
        this.$message({ type: "success", message: res.data?.msg });
        this.refreshList();
      } else {
        this.$message.error(res.data?.msg);
      }
    },

    showConfirm(row, approveStatus) {
      let text = approveStatus == ApproveStatusEnum.APPROVED ? "通过" : "拒绝";
      this.$confirm(`确定${text}审批吗？`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(async () => {
          this.onApproce(row.id, approveStatus);
        })
        .catch(() => {});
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
    refreshList() {
      this.onLoad(this.page, this.params);
    },
    onLoad(page, params = {}) {
      this.loading = true;
      getList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.query, { applyType: this.applyType })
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

<style lang="scss" scoped>
.custom-menu {
  display: flex;
}
</style>
