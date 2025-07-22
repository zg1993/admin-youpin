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
        <el-button type="text" size="small" @click="handleDetail(row)"
          >风控详情
        </el-button>
        <!-- <span v-copy="row?.reportUrl" style="color: #409eff; margin-left: 10px"
          >复制报告链接</span
        > -->
        <!-- <el-button type="text" size="small" @click="handleCopy"
          >复制报告链接
        </el-button> -->
      </template>
    </avue-crud>
    <!-- <tele-assign-dlg
      ref="teleAssignRef"
      @refresh-list="onRefreshList"
    ></tele-assign-dlg> -->
    <risk-dialog ref="riskDialogRef"></risk-dialog>
  </basic-container>
</template>

<script>
import { getList } from "@/api/client/risk";
import { mapGetters } from "vuex";
import { formatMoney, trimmedParams } from "@/util/util";
import riskDialog from "@/views/order/modules/riskDialog.vue";
import { strictChinaMobileRegex, idCardPattern } from "@/const/regexValidate";

export default {
  components: { riskDialog },
  props: {
    //是否分配
    isAssign: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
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
        searchShow: true,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: true,
        viewBtn: true,
        selection: false,

        column: [
          // { label: "报告编号", prop: "account", minWidth: 100 },
          // { label: "账号", prop: "account", minWidth: 100 },
          // { label: "产品类型", prop: "subject", minWidth: 120 },
          // {
          //   label: "邮件ID",
          //   prop: "mailId",
          //   minWidth: 100,
          //   overHidden: true,
          //   showOverflowTooltip: true,
          // },
          {
            label: "风控类型",
            prop: "type",
            search: true,
            hide: true,
            type: "select",
            multiple: true,
            dicData: [
              { label: "新颜", value: 0 },
              { label: "法院", value: 1 },
              { label: "三要素", value: 2 },
              { label: "在网时长", value: 3 },
            ],
            minWidth: 80,
          },
          { label: "姓名", prop: "name", search: true, minWidth: 80 },
          { label: "手机号", prop: "phone", search: true, minWidth: 120 },
          { label: "身份证", prop: "idCard", search: true, minWidth: 120 },

          // {
          //   label: "报告类型",
          //   prop: "type",
          //   minWidth: 100,
          //   formatter: ({ type }) => (type == "WECHAT" ? "微信" : "支付宝"),
          // },
          // { label: "邮件格式", prop: "thestartaiFrom", minWidth: 140 },
          // { label: "发送邮箱", prop: "receiver", minWidth: 120 },
          // { label: "发送时间", prop: "sendTime", minWidth: 120 },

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
    async handleDetail(row) {
      let userInfo = {
        name: row.name,
        phone: row.phone,
        idCard: row.idCard,
      };
      await this.$refs.riskDialogRef.open(
        row?.clientId,
        `${row.name}-风控报告`,
        userInfo
      );
    },
    onRefreshList() {
      this.onLoad(this.page, this.params);
    },
    handleAssign(row) {
      this.$refs.teleAssignRef.open(String(row.id));
    },
    validateRegex(params) {
      // phone
      // idCard
      if (!strictChinaMobileRegex.test(params.phone)) {
        this.$message.warning({ message: "请输入正确的手机号！" });
        return false;
      }
      if (!idCardPattern.test(params.idCard)) {
        this.$message.warning({ message: "请输入正确的身份证！" });
        return false;
      }
      return true;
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
      let res = this.validateRegex(trimParams);
      // console.log("----res: ", res);
      done();
      if (res) {
        trimParams.type = trimParams.type.join();
        this.onLoad(this.page, trimParams);
      }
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
      getList(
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
