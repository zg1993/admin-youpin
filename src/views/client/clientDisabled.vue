<template>
  <basic-container>
    <avue-crud
      :cell-style="cellStyle"
      :option="option"
      :table-loading="loading"
      :data="data"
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
      <!-- 通用tag插槽优化 -->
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

      <template slot="menuLeft">
        <!-- <el-button
          type="success"
          size="small"
          plain
          icon="el-icon-upload2"
          @click="handleImport"
          >导入
        </el-button> -->
        <el-button
          type="warning"
          size="small"
          plain
          icon="el-icon-download"
          @click="handleExport"
          >导出
        </el-button>
      </template>

      <!-- <template slot="industryBlacklist" slot-scope="{ row }">
        <el-tag
          :type="
            row.industryBlacklist > 0
              ? 'danger'
              : row.industryBlacklist
              ? 'info'
              : 'success'
          "
          >{{
            row.industryBlacklist > 0
              ? "命中"
              : row.industryBlacklist
              ? "未认证"
              : "未命中"
          }}</el-tag
        >
      </template>
      <template slot="placeOrder" slot-scope="{ row }">
        <span
          :style="{
            color: row.placeOrder == CommonWhetherEnum.YES ? 'red' : '',
          }"
          >{{ row.placeOrder == CommonWhetherEnum.YES ? "是" : "否" }}</span
        >
      </template>
      <template slot="isRisk" slot-scope="{ row }">
        <el-tag :type="isRiskTag(row.isRisk)">{{
          IsRiskDict[row.isRisk]
        }}</el-tag>
      </template> -->
      <template slot-scope="{ row, index }" slot="menu">
        <el-button
          type="text"
          size="small"
          v-if="permission.client_edit && row.isDisabled == 1"
          @click="changeStatus(row, 0)"
          >启用
        </el-button>
        <el-button
          type="text"
          size="small"
          v-if="permission.clientauth_view && row.isAuth == 1"
          @click="showDialogPage(row, 'clientAuth')"
          >查看资料
        </el-button>
        <!--  0528 改动通过isRisk判断 是否显示风控报告 -1 是未认证-->
        <el-button
          type="text"
          size="small"
          v-if="permission.clientrisk_view && row.isRisk != -1"
          @click="showDialogPage(row, 'clientRisk')"
          >风控报告
        </el-button>
      </template>
    </avue-crud>
    <template>
      <el-dialog
        :title="clientAuthPain.title"
        :visible.sync="clientAuthPain.visible"
        width="80%"
        append-to-body="true"
        :before-close="beforeCloseDialog"
      >
        <client-auth :clientId="form.id"></client-auth>
      </el-dialog>
      <!-- <el-dialog
        :title="clientRiskPain.title"
        :visible.sync="clientRiskPain.visible"
        width="1200px"
        append-to-body="true"
        :before-close="beforeCloseDialog"
      >
        <el-tabs type="border-card">
          <el-tab-pane v-if="risk('pudao')">
            <span slot="label"><i class="el-icon-date"></i>风控一</span>
            <client-risk-new :clientId="form.id"></client-risk-new>
          </el-tab-pane>
          <el-tab-pane v-if="risk('buer')">
            <span slot="label"><i class="el-icon-date"></i>风控二</span>
            <client-risk :clientId="form.id"></client-risk>
          </el-tab-pane>
          <el-tab-pane v-if="risk('bairong')">
            <span slot="label"><i class="el-icon-date"></i>风控三</span>
            <client-risk-bairong :clientId="form.id"></client-risk-bairong>
          </el-tab-pane>
        </el-tabs>
      </el-dialog> -->
      <el-dialog
        :title="clientCreditPain.title"
        :visible.sync="clientCreditPain.visible"
        width="80%"
        append-to-body="true"
        :before-close="beforeCloseDialog"
      >
        <client-credit :clientId="form.id"></client-credit>
      </el-dialog>
      <el-dialog
        title="用户数据导入"
        append-to-body
        :visible.sync="excelBox"
        width="555px"
      >
        <avue-form
          :option="excelOption"
          v-model="excelForm"
          :upload-after="uploadAfter"
        >
          <template slot="excelTemplate">
            <el-button type="primary" @click="handleTemplate()">
              点击下载<i class="el-icon-download el-icon--right"></i>
            </el-button>
          </template>
        </avue-form>
      </el-dialog>
      <risk-dialog ref="riskDialogRef"></risk-dialog>
    </template>
  </basic-container>
</template>

<script>
import { getList, getDetail, add, update, remove } from "@/api/client/client";
import ClientAuth from "./clientauth";
// import ClientRisk from "../order/clientrisk";
// import ClientRiskNew from "../order/clientrisk_new";
// import ClientRiskBairong from "../order/clientrisk_bairong";
import ClientCredit from "../order/clientcredit";
import { mapGetters } from "vuex";
import { getToken } from "@/util/auth";
import riskDialog from "@/views/order/modules/riskDialog";
import {
  IsAuthEnum,
  IsRiskDict,
  IsRiskEnum,
  CommonWhetherEnum,
} from "@/const/enum";
// import headImage from "@/assets/images/headImage.png";
import { formAssign, trimmedParams } from "@/util/util";
import { userColumn, cellStyle } from "./tableColumns";
import tagCommon from "@/components/common/tagCommon.vue";
import qs from "qs";

const tagRiskDict = {
  [IsRiskEnum.INIT]: "info",
  [IsRiskEnum.NOPASS]: "danger",
  [IsRiskEnum.PASS]: "success",
};

export default {
  data() {
    return {
      // headImage,
      cellStyle,
      CommonWhetherEnum,
      IsAuthEnum,
      IsRiskEnum,
      IsRiskDict,
      form: {},
      query: {},
      clientAuthPain: { title: "", visible: false },
      clientRiskPain: { title: "", visible: false },
      clientCreditPain: { title: "", visible: false },
      loading: true,
      excelBox: false,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      excelOption: {
        submitBtn: false,
        emptyBtn: false,
        column: [
          {
            label: "模板上传",
            prop: "excelFile",
            type: "upload",
            drag: true,
            loadText: "模板上传中，请稍等",
            span: 24,
            propsHttp: {
              res: "data",
            },
            tip: "请上传 .xls,.xlsx 标准格式文件",
            action: "/api/blade-client/client/import-user",
          },
          {
            label: "模板下载",
            prop: "excelTemplate",
            formslot: true,
            span: 24,
          },
        ],
      },
      excelForm: {},
      selectionList: [],
      option: {
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        labelWidth: 160,
        searchMenuSpan: 4,
        searchLabelWidth: 90,
        tip: false,
        border: true,
        index: true,
        delBtn: false,
        addBtn: false,
        viewBtn: true,
        selection: false,
        column: [...userColumn],
      },
      data: [],
    };
  },
  components: {
    riskDialog,
    tagCommon,
    ClientAuth,
    // ClientRisk,
    // ClientRiskNew,
    ClientCredit,
    // ClientRiskBairong,
  },
  computed: {
    slotColumns() {
      return this.option.column.filter((col) => col.slot);
    },
    ...mapGetters(["permission"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.client_add, false),
        viewBtn: this.vaildData(this.permission.client_view, false),
        delBtn: this.vaildData(this.permission.client_delete, false),
        editBtn: this.vaildData(this.permission.client_edit, false),
      };
    },
    ids() {
      let ids = [];
      this.selectionList.forEach((ele) => {
        ids.push(ele.id);
      });
      return ids.join(",");
    },
    isRiskTag() {
      return (val) => tagRiskDict[val];
    },
  },
  activated() {
    this.$refs.crud?.refreshTable();
  },
  methods: {
    handleImport() {
      this.excelBox = true;
    },
    risk(key) {
      return this.enable(
        key,
        process.env.VUE_APP_RISKID ? process.env.VUE_APP_RISKID : "1"
      );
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
          formAssign(this.form, res.data.data);
          // this.form = res.data.data;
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
    changeStatus(row, status) {
      this.$confirm(
        status == 1
          ? "您确定要拉黑该用户吗？"
          : "您确定要将该用户移出黑名单吗？",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      ).then(() => {
        row.isDisabled = status;
        update(row).then(() => {
          this.onLoad(this.page);
          this.$message({
            type: "success",
            message: "操作成功!",
          });
        });
      });
    },
    beforeCloseDialog(done) {
      done();
    },
    async showDialogPage(row, type) {
      this.form = row;
      if (type == "clientAuth") {
        this.clientAuthPain.visible = true;
        this.clientAuthPain.title = row.nickname + " - 认证信息";
      }
      if (type == "clientRisk") {
        this.clientRiskPain.title = row.nickname + " - 风控报告";
        // console.log("dialogRef: ", this.$refs.riskDialogRef);
        let userInfo = {
          name: row.realName,
          phone: row.phone,
          idCard: row.idCard,
        };
        await this.$refs.riskDialogRef.open(
          row?.id,
          this.clientRiskPain.title,
          userInfo
        );

        // this.clientRiskPain.visible = true;
        // this.clientRiskPain.title = row.nickname + " - 风控报告";
      }
      if (type == "clientCredit") {
        this.clientCreditPain.visible = true;
        this.clientCreditPain.title = row.nickname + " - 征信报告";
      }
    },
    handleExport() {
      this.$confirm("是否导出用户数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        let baseUrl = "/api/blade-client/client/export-disable-client";
        let params = {
          "blade-auth": getToken(),
          startTime: this.exportQueryStartTime,
          endTime: this.exportQueryEndTime,
          ...this.query,
        };

        let downloadUrl = baseUrl + "?" + qs.stringify(params);
        // console.log("download url: ", downloadUrl);
        window.open(downloadUrl);
        // window.open(
        //   `/api/blade-client/client/export-disable-client?blade-auth=${getToken()}`
        // );
      });
    },
    handleTemplate() {
      window.open(
        `/api/blade-client/client/export-template?blade-auth=${getToken()}`
      );
    },
    uploadAfter(res, done, loading, column) {
      window.console.log(column);
      this.$message({
        type: "success",
        message: "上传成功，后台自动写入到数据库，请在2分钟后刷新黑名单库查看",
      });
      done();
      this.excelBox = false;
      this.onLoad(this.page, this.query);
    },
    onLoad(page, params = {}) {
      this.loading = true;
      this.query.isDisabled = 1;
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

<style>
:deep .el-card__body {
  padding-top: 10px !important;
}
</style>
