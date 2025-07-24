<template>
  <basic-container>
    <avue-crud
      :option="option"
      :table-loading="loading"
      :data="data"
      ref="crud"
      v-model="form"
      :permission="permissionList"
      :search.sync="search"
      @row-del="rowDel"
      @row-update="rowUpdate"
      @row-save="rowSave"
      :before-open="beforeOpen"
      :page="page"
      @search-change="searchChange"
      @search-reset="searchReset"
      @selection-change="selectionChange"
      @current-change="currentChange"
      @size-change="sizeChange"
      @refresh-change="refreshChange"
      @on-load="onLoad"
    >
      <template slot="menuLeft">
        <el-button
          type="danger"
          size="small"
          icon="el-icon-delete"
          plain
          @click="handleDelete"
          >删 除
        </el-button>
        <el-button
          type="primary"
          size="small"
          plain
          icon="el-icon-refresh"
          @click="handleReset"
          >密码重置
        </el-button>
        <el-button
          type="primary"
          size="small"
          plain
          class="btn"
          v-copy="version.android_download_url"
          style="cursor: pointer"
          >复制【安卓{{ version.android_version_code }}】下载地址</el-button
        >
        <el-button
          type="primary"
          size="small"
          plain
          class="btn"
          v-copy="version.ios_download_url"
          style="cursor: pointer"
          >复制【苹果{{ version.ios_version_code }}】下载地址</el-button
        >
      </template>
      <template slot="inComeRate" slot-scope="scope">
        <div>
          {{ orderExamineNum(scope.row) }}
        </div>
      </template>
      <template slot-scope="{ type, disabled }" slot="ipForm">
        <el-tag>本机IP：{{ ip }}</el-tag>
        <el-input v-model="form.ip"></el-input>
      </template>
      <template #code="{ row }">
        <span v-copy="row.code">{{ row.code }}</span>
      </template>
      <template #account="{ row }">
        <span v-copy="row.account">{{ row.account }}</span>
      </template>
      <template #status="{ row, label }">
        <tag-common
          :value="row.status"
          :text="label"
          :tag-dict="tagDict"
        ></tag-common>
      </template>
    </avue-crud>
  </basic-container>
</template>

<script>
import {
  getChannelList,
  getUser,
  remove,
  update,
  addChannel,
  resetPassword,
} from "@/api/system/user";
import { mapGetters } from "vuex";
import website from "@/config/website";
import dayjs from "dayjs";
import { toFixed } from "../../constant/goods/constant";
import { getip } from "../../api/user";
import { appVersion } from "@/api/channel/channel";
import { formAssign, trimmedParams, formatMoney } from "@/util/util";
import tagCommon from "@/components/common/tagCommon.vue";

export default {
  components: { tagCommon },
  data() {
    return {
      tagDict: {
        1: "success",
        2: "danger",
      },
      tempRow: null,
      form: {},
      search: {},
      roleBox: false,
      excelBox: false,
      loading: true,
      version: {},
      selectionList: [],
      query: {},
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      init: {
        roleTree: [],
        deptTree: [],
      },
      props: {
        label: "title",
        value: "key",
      },
      roleGrantList: [],
      roleTreeObj: [],
      option: {
        labelWidth: 128,
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        tip: false,
        border: true,
        index: true,
        selection: true,
        viewBtn: true,
        column: [
          {
            minWidth: 128,
            label: "渠道Code",
            prop: "code",
            search: false,
            searchSpan: 4,
            addDisplay: false,
            editDisplay: false,
            span: 12,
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
            minWidth: 100,
            prop: "channelName",
            search: true,
            searchSpan: 4,
            span: 12,
            rules: [
              {
                required: true,
                message: "请输入渠道名称",
                trigger: "blur",
              },
            ],
            // type: "select",
            // dicUrl: "/api/blade-channel/channel/dict/list",
            dicData: this.$store.getters.channelList,
            props: {
              label: "name",
              value: "code",
            },
          },
          {
            label: "登录账号",
            slot: true,
            prop: "account",
            minWidth: 100,
            rules: [
              {
                required: true,
                message: "请输入登录账号",
                trigger: "blur",
              },
            ],
            span: 12,
          },
          {
            label: "手机号码",
            minWidth: 120,
            prop: "phone",
            span: 12,
            rules: [
              {
                required: true,
                message: "请输入手机号",
                trigger: "blur",
              },
            ],
            overHidden: true,
          },
          {
            label: "所属租户",
            prop: "tenantId",
            type: "tree",
            dicUrl: "/api/blade-system/tenant/select",
            props: {
              label: "tenantName",
              value: "tenantId",
            },
            minWidth: 150,
            hide: !website.tenantMode,
            addDisplay: website.tenantMode,
            editDisplay: website.tenantMode,
            viewDisplay: website.tenantMode,
            searchSpan: 6,
            search: true,
            rules: [
              {
                required: true,
                message: "请输入所属租户",
                trigger: "click",
              },
            ],
          },
          {
            label: "登录限制",
            prop: "loginLimit",
            type: "select",
            dicData: [
              {
                label: "不限制",
                value: 0,
              },
              {
                label: "只允许手机号登录",
                value: 1,
              },
              {
                label: "只允许账号登录",
                value: 2,
              },
            ],
          },
          {
            label: "限制IP",
            prop: "ip",
            formslot: true,
          },
          {
            label: "时间",
            prop: "createTime",
            type: "daterange",
            searchSpan: 8,
            viewDisplay: false,
            addDisplay: false,
            editDisplay: false,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            hide: true,
            search: true,
          },
          {
            label: "渠道状态",
            prop: "status",
            type: "select",
            slot: true,
            addDisplay: false,
            editDisplay: false,
            dicData: this.$store.getters.commonDict["channel_status"],
            props: {
              label: "dictValue",
              value: "dictKey",
            },
          },
          {
            label: "UV",
            addDisplay: false,
            editDisplay: false,
            prop: "clickNum",
            formatter: ({ clickNum }) => formatMoney(clickNum),
          },
          {
            label: "注册数量",
            addDisplay: false,
            editDisplay: false,
            prop: "registerNum",
            formatter: ({ registerNum }) => formatMoney(registerNum),
          },
          {
            label: "申请数量",
            addDisplay: false,
            editDisplay: false,
            prop: "applyNum",
            formatter: ({ applyNum }) => formatMoney(applyNum),
          },
          {
            label: "机审不通过",
            addDisplay: false,
            editDisplay: false,
            minWidth: 90,
            prop: "auditRefuse",
            formatter: ({ auditRefuse }) => formatMoney(auditRefuse),
          },
          {
            label: "通过率（%）",
            addDisplay: false,
            editDisplay: false,
            minWidth: 108,
            prop: "passingRate",
          },
          // {
          //   label: "总下单数",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "allOrders",
          //   formatter: ({ allOrders }) => formatMoney(allOrders),
          // },
          // {
          //   label: "审核中订单",
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 90,
          //   prop: "examineOrders",
          // },
          // {
          //   label: "审核拒绝订单",
          //   minWidth: 100,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "examineRefuse",
          // },
          // {
          //   label: "待签合同订单",
          //   minWidth: 100,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "waitContract",
          // },
          // {
          //   label: "待发货订单",
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "waitSend",
          // },
          // {
          //   label: "待收货订单",
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "waitReceive",
          // },
          // {
          //   label: "合约中订单",
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 90,
          //   prop: "contractOrders",
          //   formatter: ({ contractOrders }) => formatMoney(contractOrders),
          // },
          // {
          //   label: "逾期订单",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "overdueOrders",
          //   formatter: ({ overdueOrders }) => formatMoney(overdueOrders),
          // },
          // {
          //   label: "逾期率（%）",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "overdueRate",
          //   minWidth: 108,
          // },
          // {
          //   label: "已取消订单",
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 90,
          //   prop: "cancelOrders",
          //   formatter: ({ cancelOrders }) => formatMoney(cancelOrders),
          // },
          // {
          //   label: "已完结订单",
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "endOrders",
          //   formatter: ({ endOrders }) => formatMoney(endOrders),
          // },
          // // 一下三个字段未对
          // {
          //   label: "到期订单",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "expiredorders",
          //   formatter: ({ expiredorders }) => formatMoney(expiredorders),
          // },
          // {
          //   label: "到期以还订单",
          //   minWidth: 108,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "expiredRepaidorders",
          //   // formatter: ({ expiredRepaidorders }) =>
          //   // formatMoney(expiredRepaidorders),
          // },
          // {
          //   label: "已回款订单率",
          //   minWidth: 108,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "collectionRate",
          // },
        ],
      },
      data: [],
    };
  },
  watch: {},
  created() {
    this.getIP();
    this.getAppVersion();
  },
  computed: {
    ...mapGetters(["userInfo", "permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.channel_add, false),
        viewBtn: this.vaildData(this.permission.channel_view, false),
        delBtn: this.vaildData(this.permission.channel_delete, false),
        editBtn: this.vaildData(this.permission.channel_edit, false),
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
    handleRowClick(row) {
      this.tempRow = row;
    },

    getAppVersion() {
      appVersion()
        .then((res) => {
          this.version = res.data.data;
        })
        .catch((res) => {
          console.log(res);
        });
    },
    getIP() {
      getip()
        .then((res) => {
          this.ip = res.data.data;
          // console.log(res);
        })
        .catch((res) => {
          console.log(res);
        });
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
      addChannel(row).then(
        () => {
          done();
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          // 新增、编辑、删除操作后更新sessionStorage
          this.$store.dispatch("getChannelListCommit");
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
          // 新增、编辑、删除操作后更新sessionStorage
          this.$store.dispatch("getChannelListCommit");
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
          // 新增、编辑、删除操作后更新sessionStorage
          this.$store.dispatch("getChannelListCommit");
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
      this.onLoad(this.page, trimParams);
      done();
    },
    selectionChange(list) {
      this.selectionList = list;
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
          // 新增、编辑、删除操作后更新sessionStorage
          this.$store.dispatch("getChannelListCommit");
          this.$refs.crud.toggleSelection();
        });
    },
    handleReset() {
      if (this.selectionList.length === 0) {
        this.$message.warning("请选择至少一条数据");
        return;
      }
      this.$confirm("确定将选择账号密码重置为123456?", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          return resetPassword(this.ids);
        })
        .then(() => {
          this.$message({
            type: "success",
            message: "操作成功!",
          });
          this.$refs.crud.toggleSelection();
        });
    },
    beforeOpen(done, type) {
      // console.log("----", this.tempRow);
      if (["edit", "view"].includes(type)) {
        // 修复编辑窗口登录限制回显问题
        this.form.loginLimit = +this.form.loginLimit;
        getUser(this.form.id).then((res) => {
          // this.form = res.data.data;
          formAssign(this.form, res?.data?.data);
        });
      }
      done();
    },
    currentChange(currentPage) {
      this.page.currentPage = currentPage;
    },
    sizeChange(pageSize) {
      this.page.pageSize = pageSize;
    },
    refreshChange() {
      this.onLoad(this.page, this.query);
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
      getChannelList(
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
      });
    },
  },
};
</script>

<style scoped>
:deep .avue-crud__pagination {
  padding: 0px 0 0px 10px !important;
}

:deep .el-col {
  margin-bottom: 0px !important;
}

:deep .avue-crud__right {
  display: none !important;
}

:deep .avue-crud__search .el-form-item--mini.el-form-item,
.avue-crud__search .el-form-item--small.el-form-item {
  margin-bottom: 5px;
}
</style>
