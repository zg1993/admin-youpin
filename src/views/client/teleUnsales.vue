<template>
  <basic-container>
    <avue-crud
      :cell-style="cellStyle"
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
      <!-- 电销分配权限 tele_sales_edit 电销员工权限 tele_sales_stuff -->
      <template slot="menuLeft">
        <el-button
          type="primary"
          size="small"
          icon="el-icon-upload2"
          plain
          v-permission="['tele_sales_edit']"
          v-if="isAssign == CommonWhetherEnum.NO"
          @click="handleAssignBatch"
          >批量指派
        </el-button>
      </template>
      <template #menu="{ row }">
        <el-button
          v-permission="['tele_sales_edit']"
          v-if="isAssign == CommonWhetherEnum.NO"
          @click="handleAssign(row)"
          type="text"
          size="small"
          >指派</el-button
        >

        <el-button
          v-permission="['tele_sales_stuff', 'tele_sales_edit']"
          v-if="isAssign == CommonWhetherEnum.YES"
          @click="handleProgress(row)"
          type="text"
          size="small"
          >跟进进度</el-button
        >

        <el-button
          v-if="isAssign == CommonWhetherEnum.YES"
          @click="handleShowProgress(row)"
          type="text"
          size="small"
          >查看进度
        </el-button>
        <el-button
          type="text"
          size="small"
          v-if="row.isAuth == 1"
          @click="showDialogPage(row, 'clientAuth')"
          >查看资料
        </el-button>
        <el-button
          type="text"
          size="small"
          v-if="row.isRisk != -1"
          @click="showDialogPage(row, 'clientRisk')"
          >风控报告
        </el-button>
      </template>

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
      <template slot="isRisk" slot-scope="{ row }">
        <tag-common name="isRisk" :value="row.isRisk"></tag-common>
      </template>
      <template #isTrack="{ row }">
        <tag-common name="isTrack" :value="row.isTrack"></tag-common>
      </template> -->
    </avue-crud>
    <tele-assign-dlg
      ref="teleAssignRef"
      @refresh-list="onRefreshList"
    ></tele-assign-dlg>

    <progress-dlg
      ref="teleProgressRef"
      @refresh-list="onRefreshList"
    ></progress-dlg>

    <progress-display-dlg ref="progressDisplayRef"></progress-display-dlg>
    <risk-dialog ref="riskDialogRef"></risk-dialog>
    <el-dialog
      :title="clientAuthPain.title"
      :visible.sync="clientAuthPain.visible"
      width="80%"
      append-to-body="true"
      :before-close="beforeCloseDialog"
    >
      <client-auth :clientId="form.id"></client-auth>
    </el-dialog>
  </basic-container>
</template>

<script>
import tagCommon from "@/components/common/tagCommon.vue";
import { getListTeleUnsale, getListTeleSale } from "@/api/client/teleSales.js";
import { mapGetters } from "vuex";
import { CommonWhetherEnum, TrackStatusDict } from "@/const/enum";
import { trimmedParams, deepClone } from "@/util/util";
import { userColumn, cellStyle } from "./tableColumns";
import teleAssignDlg from "./modules/teleAssignDlg.vue";
import progressDlg from "./modules/progressDlg.vue";
import progressDisplayDlg from "./modules/progressDisplayDlg.vue";
import riskDialog from "@/views/order/modules/riskDialog";
import ClientAuth from "./clientauth";

// 处理公用的columns
const teleUserColumn = deepClone(userColumn).filter((item) => {
  return ["是否下单"].indexOf(item.label) == -1;
});

teleUserColumn.forEach((item) => {
  // 去除设备环境的查询
  if ("deviceType" == item.prop) {
    item.search = false;
    delete item["dicUrl"];
  }
});

const isTrackColumn = {
  label: "跟踪状态",
  minWidth: 80,
  prop: "isTrack",
  editDisplay: false,
  search: true,
  type: "select",
  searchSpan: 4,
  slot: true,
  dicData: Object.entries(TrackStatusDict).map(([k, v]) => ({
    label: v,
    value: Number(k),
  })),
};
const contentColumn = {
  label: "最新进度",
  minWidth: 100,
  prop: "content",
  editDisplay: false,
  overHidden: true,
  showOverflowTooltip: true,
};
const createTimeColumn = {
  label: "指派时间",
  minWidth: 100,
  prop: "esoCreateTime",
  editDisplay: false,
};

// const assignColumn = {
//   label: "指派人员",
//   minWidth: 100,
//   prop: "userName",
//   editDisplay: false,
// };

// 将列插入到指定位置
function insertColumnByLabel(labelName, column) {
  let place = teleUserColumn.findIndex((item) => item.label == labelName);
  teleUserColumn.splice(place, 0, column);
}

insertColumnByLabel("实名认证", isTrackColumn);
insertColumnByLabel("实名认证", contentColumn);
// insertColumnByLabel("创建时间", assignColumn);
insertColumnByLabel("创建时间", createTimeColumn);

export default {
  components: {
    tagCommon,
    teleAssignDlg,
    progressDlg,
    progressDisplayDlg,
    riskDialog,
    ClientAuth,
  },
  props: {
    //是否分配
    isAssign: {
      type: Number,
      default: CommonWhetherEnum.NO,
    },
  },
  data() {
    return {
      clientAuthPain: { title: "", visible: false },
      clientRiskPain: { title: "", visible: false },
      cellStyle,
      CommonWhetherEnum,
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
        viewBtn: false,
        selection: this.isAssign == CommonWhetherEnum.NO,
        searchLabelWidth: 90,
        editBtn: false,
        addBtn: false,
        delBtn: false,

        column: [...teleUserColumn],
      },
      data: [],
    };
  },
  created() {
    let place = teleUserColumn.findIndex((item) => item.label == "指派时间");
    teleUserColumn[place]["hide"] = this.isAssign == CommonWhetherEnum.NO;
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
  },
  activated() {
    this.$refs.crud?.refreshTable();
    if (this.loading == false) {
      this.onRefreshList();
    }
  },
  methods: {
    onRefreshList() {
      this.onLoad(this.page, this.params);
    },
    async handleShowProgress(row) {
      await this.$refs.progressDisplayRef?.open(row.id);
    },
    handleProgress(row) {
      this.$refs.teleProgressRef?.open(row.esoId);
    },
    handleAssign(row) {
      if (row.isSale == CommonWhetherEnum.NO) {
        this.$refs.teleAssignRef?.open(String(row.id));
      }
    },
    handleAssignBatch() {
      if (this.selectionList.length > 0) {
        let ids = this.selectionList.map((item) => item.id).join(",");
        this.$refs.teleAssignRef.open(ids);
      } else {
        this.$message({ type: "warning", message: "请选择至少一条数据" });
      }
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
    onLoad(page, params = {}) {
      this.loading = true;
      let getList =
        this.isAssign == CommonWhetherEnum.NO
          ? getListTeleUnsale
          : getListTeleSale;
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
    async showDialogPage(row, type) {
      this.form = row;
      if (type == "clientAuth") {
        this.clientAuthPain.visible = true;
        this.clientAuthPain.title = row.nickname + " - 认证信息";
      }
      if (type == "clientRisk") {
        // console.log("before riskRef: ", this.$refs.riskRef);
        // console.log("after riskRef: ", this.$refs.riskRef);
        // 打开窗口重新加载风控数据
        // this.$refs.riskRef?.onLoad(false);
        // this.clientRiskPain.visible = true;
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
      }
      // if (type == "clientCredit") {
      //   this.clientCreditPain.visible = true;
      //   this.clientCreditPain.title = row.nickname + " - 征信报告";
      // }
    },
  },
};
</script>

<style lang="scss" scoped></style>
