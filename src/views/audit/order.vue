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
      @search-change="searchChange"
      @search-reset="searchReset"
      @selection-change="selectionChange"
      @current-change="currentChange"
      @size-change="sizeChange"
      @on-load="onLoad"
    >
      <template #menu="{ row }">
        <div class="custom-menu">
          <el-button
            v-permission="['admin']"
            @click="showConfirm(row, 1)"
            type="primary"
            size="small"
            >审批通过</el-button
          >
          <el-button
            v-permission="['admin']"
            @click="onReject(row, 2)"
            type="danger"
            size="mini"
            >审批驳回</el-button
          >
        </div>

        <!-- <el-button type="text" size="small" @click="handleCopy"
          >复制报告链接
        </el-button> -->
      </template>
      <template v-for="column in slotColumns" #[column.prop]="{ row }">
        <span v-if="column.copy" v-copy="row[column.prop]" :key="column.prop">{{
          row[column.prop]
        }}</span>
        <tag-common
          v-else
          :key="column.prop"
          :name="column.prop"
          :value="row[column.prop]"
          :dicData="column.dicData"
        ></tag-common>
      </template>
    </avue-crud>
    <reject-approve-dlg
      ref="rejectApproveRef"
      @refresh-list="refreshList"
    ></reject-approve-dlg>
  </basic-container>
</template>

<script>
import { getListYph, approvalOrder, getListApproval } from "@/api/order/order";
import { mapGetters } from "vuex";
import { formatMoney, trimmedParams } from "@/util/util";
import tagCommon from "@/components/common/tagCommon.vue";
import rejectApproveDlg from "./modules/rejectApproveDlg.vue";

export default {
  components: { tagCommon, rejectApproveDlg },
  props: {
    //是否分配
    isApproval: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      getList: this.isApproval ? getListApproval : getListYph,
      beginCreateTime: "",
      endCreateTime: "",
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
        searchLabelWidth: 108,
        menu: this.isApproval,
        tip: false,
        border: true,
        index: true,
        viewBtn: true,
        selection: false,
        column: [
          {
            label: "客户姓名",
            prop: "userName",
            search: true,
            minWidth: 80,
            fixed: true,
          },
          { label: "客户手机号", prop: "phone", search: true, minWidth: 120 },
          { label: "身份证号", prop: "idCard", search: false, minWidth: 150 },
          {
            label: "性别",
            prop: "sex",
            minWidth: 80,
          },
          {
            label: "订单号",
            prop: "orderNo",
            minWidth: 150,
            search: true,
            overHidden: true,
            showOverflowTooltip: true,
            slot: true,
            copy: true,
          },

          {
            label: "订单状态",
            prop: "status",
            type: "select",
            search: true,
            addDisplay: false,
            editDisplay: false,
            minWidth: 80,
            searchSpan: 4,
            dicData: [
              {
                label: "全部",
                value: 0,
              },
              {
                label: "审核中",
                value: 1,
              },
              {
                label: "审核拒绝",
                value: 2,
              },
              {
                label: "合约中",
                value: 7,
              },
              {
                label: "已取消",
                value: 8,
              },
              {
                label: "已完结",
                value: 9,
              },
            ],
          },

          // { label: "账号", prop: "account", minWidth: 100 },
          // { label: "产品类型", prop: "subject", minWidth: 120 },
          // {
          //   label: "邮件ID",
          //   prop: "mailId",
          //   minWidth: 100,
          //   overHidden: true,
          //   showOverflowTooltip: true,
          // },

          //        @ApiModelProperty(value = "户籍地")
          // private String idCardAddress;

          // @ApiModelProperty(value = "是否实名认证")
          // private Integer isAuth;
          // @ApiModelProperty(value = "是否人脸认证")
          // private Integer faceAuth;

          {
            label: "户籍地",
            prop: "idCardAddress",

            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "实名认证",
            prop: "isAuth",
            type: "select",
            editDisplay: false,

            searchSpan: 4,
            clearable: true,
            slot: true,
            dicData: [
              {
                label: "未认证",
                value: 0,
              },
              {
                label: "已认证",
                value: 1,
              },
            ],
          },
          {
            label: "人脸认证",

            prop: "faceAuth",
            type: "select",
            searchSpan: 4,
            clearable: true,
            editDisplay: false,
            slot: true,
            dicData: [
              {
                label: "未认证",
                value: 0,
              },
              {
                label: "已认证",
                value: 1,
              },
            ],
          },

          {
            label: "基本信息认证",
            prop: "isBaseInfo",
            slot: true,
            dicData: [
              {
                label: "未认证",
                value: 0,
              },
              {
                label: "已认证",
                value: 1,
              },
            ],
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "联系人信息认证",
            prop: "isLink",
            slot: true,
            dicData: [
              {
                label: "未认证",
                value: 0,
              },
              {
                label: "已认证",
                value: 1,
              },
            ],
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "地址信息认证",
            prop: "isAddress",
            slot: true,
            dicData: [
              {
                label: "未认证",
                value: 0,
              },
              {
                label: "已认证",
                value: 1,
              },
            ],
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          // {
          //   label: "报告类型",
          //   prop: "type",
          //   minWidth: 100,
          //   formatter: ({ type }) => (type == "WECHAT" ? "微信" : "支付宝"),
          // },
          // { label: "邮件格式", prop: "thestartaiFrom", minWidth: 140 },
          // { label: "发送邮箱", prop: "receiver", minWidth: 120 },
          // { label: "发送时间", prop: "sendTime", minWidth: 120 },
          {
            label: "时间",
            prop: "selectTimeRange",
            type: "daterange",
            hide: true,
            search: true,
            searchSpan: 6,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            editDisplay: false,
            viewDisplay: false,
            change: ({ value }) => {
              if (value?.length) {
                [this.beginCreateTime, this.endCreateTime] = value;
              } else {
                this.beginCreateTime = "";
                this.endCreateTime = "";
                if (this.query?.sendStartTime || this.query?.sendEndTime) {
                  this.query.sendStartTime = "";
                  this.query.sendEndTime = "";
                }
              }
            },
          },

          {
            label: "常驻城市",
            prop: "residentCity",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "芝麻分",
            prop: "sesameSeeds",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "住房情况",
            prop: "residenceHouse",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "京东白条",
            prop: "jdWhiteBar",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "花呗",
            prop: "aliTokio",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          // @ApiModelProperty("是否逾期")
          // private String overdueRecord;
          // @ApiModelProperty(value = "婚姻状况")
          // private String maritalStatus;
          // @ApiModelProperty(value = "公司名称")
          // private String companyName;
          // @ApiModelProperty(value = "月收入")
          // private String monthlyIncome;
          // @ApiModelProperty(value = "入职时长")
          // private String employTime;
          // @ApiModelProperty(value = "家庭住址")
          // private String familyAddress;

          // @ApiModelProperty(value = "定位地址")
          // private String locateAddress;

          {
            label: "是否逾期",
            prop: "overdueRecord",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
            // slot: true,
            dicData: [
              {
                label: "否",
                value: 0,
              },
              {
                label: "是",
                value: 1,
              },
            ],
          },
          {
            label: "婚姻状况",
            prop: "maritalStatus",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "公司名称",
            prop: "companyName",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "月收入",
            prop: "monthlyIncome",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "入职时长",
            prop: "employTime",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "家庭住址",
            prop: "familyAddress",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "定位地址",
            prop: "locateAddress",
            minWidth: 120,
            overHidden: true,
            showOverflowTooltip: true,
          },
          {
            label: "审核拒绝原因",
            prop: "reason",
            minWidth: 150,
            overHidden: true,
            showOverflowTooltip: true,
            hide: this.isApproval,
          },
          // {label: "",prop: "",minWidth: 120,overHidden: true,showOverflowTooltip: true},
          // {
          //   label: "申请凭证",
          //   prop: "extendField1",
          //   minWidth: 120,
          //   type: "img",
          //   fileType: "img",
          //   propsHttp: {
          //     home: this.$store.state.common.cloudDomain,
          //   },
          // },
          // {
          //   label: "页面名称",

          //   prop: "tabType",

          //   addDisplay: true,
          //   editDisplay: true,
          //   hide: true,
          //   search: true,
          //   rules: [
          //     {
          //       required: true,
          //       message: "请选择页面名称",
          //       trigger: "blur",
          //     },
          //   ],
          // },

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
    slotColumns() {
      return this.option.column.filter((col) => col.slot);
    },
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
  },
  activated() {
    this.$refs.crud?.refreshTable();
  },
  methods: {
    onReject(row, approveStatus) {
      this.$refs.rejectApproveRef.open(row.id, approveStatus);
    },
    async onApproce(orderId, approveStatus) {
      let formData = {
        orderId,
        auditStatus: approveStatus, // 拒绝
        node: "",
      };
      // console.log("---formData: ", formData);
      // return;
      const res = await approvalOrder(formData);
      if (res.data?.code == 200) {
        this.$message({ type: "success", message: res.data?.msg });
        this.refreshList();
      } else {
        this.$message.error(res.data?.msg);
      }
    },
    showConfirm(row, approveStatus) {
      let text = approveStatus == 1 ? "通过" : "拒绝";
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
    handleDetail(url) {
      window.open(url);
    },
    refreshList() {
      this.onLoad(this.page, this.params);
    },
    onRefreshList() {
      this.onLoad(this.page, this.params);
    },
    handleAssign(row) {
      this.$refs.teleAssignRef.open(String(row.id));
    },

    searchReset() {
      this.query = {};
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      console.log(params);
      let trimParams = trimmedParams(params);
      this.query = trimParams;
      this.page.currentPage = 1;
      if (
        this.query.selectTimeRange &&
        this.query.selectTimeRange.length == 2
      ) {
        this.query.sendStartTime = this.query.selectTimeRange[0];
        this.query.sendEndTime = this.query.selectTimeRange[1];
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
    onLoad(page, params = {}) {
      this.loading = true;
      this.getList(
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
