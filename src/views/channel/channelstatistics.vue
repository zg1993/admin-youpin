<template>
  <basic-container>
    <avue-crud
      :option="options"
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
      <template slot="menuLeft">
        <el-button
          type="danger"
          size="small"
          icon="el-icon-delete"
          plain
          v-if="false"
          @click="handleDelete"
          >删 除
        </el-button>
      </template>
      <template #menu="{ row, index, size }">
        <div
          style="
            width: 100%;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            flex-direction: row;
            justify-content: center;
          "
        >
          <!--          <el-button type="text" icon="el-icon-view" size="mini" @click="$refs.crud.rowView(row,index)">查看</el-button>-->
          <!--          <el-popover-->
          <!--            placement="top-start"-->
          <!--            title="支付宝渠道二维码"-->
          <!--            width="200"-->
          <!--            trigger="click">-->
          <!--            <div  style="width: 180px">-->
          <!--             <img style="width: 180px" :src="row.qrCodeUrl"/>-->
          <!--            </div>-->
          <!--            <el-button slot="reference" type="text" icon="el-icon-picture-outline" size="mini" >支付宝二维码</el-button>-->
          <!--          </el-popover>-->
          <!--          <el-popover-->
          <!--            placement="top-start"-->
          <!--            title="微信渠道二维码"-->
          <!--            @show="showCode(row)"-->
          <!--            width="200"-->
          <!--            trigger="click">-->
          <!--            <div  style="width: 180px">-->
          <!--              <div class="qrcode" :ref="'weCode'+row.id"></div>-->
          <!--            </div>-->
          <!--            <el-button slot="reference" type="text" icon="el-icon-picture-outline" size="mini" >微信二维码</el-button>-->
          <!--          </el-popover>-->
          <!--          <el-button type="text" icon="el-icon-edit-outline" size="mini" @click="openPoster(row)">引流模板</el-button>-->
          <!-- <el-button
            type="text"
            icon="el-icon-s-operation"
            size="mini"
            @click="showOrders(row.id)"
            >订单列表</el-button
          > -->
          <el-button
            v-permission="['admin']"
            type="text"
            :icon="
              row.status == ChannelStatusEnum.DEACTIVE
                ? 'el-icon-video-play'
                : 'el-icon-video-pause'
            "
            size="mini"
            @click="onSetChannelStatus(row)"
            :style="{
              color:
                row.status == ChannelStatusEnum.DEACTIVE
                  ? '#67C23A'
                  : '#F56C6C',
            }"
            >{{
              row.status == ChannelStatusEnum.DEACTIVE ? "启用" : "停用"
            }}</el-button
          >

          <el-button
            v-permission="['admin']"
            type="text"
            icon="el-icon-delete"
            size="mini"
            @click="$refs.crud.rowDel(row, index)"
            >删除</el-button
          >
        </div>
      </template>
      <template #status="{ row, label }">
        <tag-common
          :value="row.status"
          :text="label"
          :tag-dict="tagDict"
        ></tag-common>
      </template>
      <!-- <template slot="weChatUrl" slot-scope="scope">
        <span
          data-clipboard-action="copy"
          :data-clipboard-text="scope.label"
          class="hand name-color one_line"
          :class="'cl' + scope.row.id"
          @click="copy('cl' + scope.row.id)"
          >点击复制 {{ scope.label }}</span
        >
      </template>
      <template slot="url" slot-scope="scope">
        <span
          data-clipboard-action="copy"
          :data-clipboard-text="scope.label"
          class="hand name-color one_line"
          :class="'cl' + scope.row.id"
          @click="copy('cl' + scope.row.id)"
          >点击复制 {{ scope.label }}</span
        >
      </template>
      <template slot="alipayUrl" slot-scope="scope">
        <span
          data-clipboard-action="copy"
          :data-clipboard-text="scope.label"
          class="hand name-color one_line"
          :class="'cl' + scope.row.id"
          @click="copy('cl' + scope.row.id)"
          >点击复制 {{ scope.label }}</span
        >
      </template>
      <template slot="channelHtml" slot-scope="scope">
        <span
          data-clipboard-action="copy"
          v-if="scope.label"
          :data-clipboard-text="scope.label"
          class="hand name-color one_line"
          :class="'cl' + scope.row.id"
          @click="copy('cl' + scope.row.id)"
          >点击复制 {{ scope.label }}</span
        >
      </template>-->
      <template slot="httpUrl" slot-scope="scope">
        <span
          v-copy="scope.label"
          class="hand name-color one_line"
          :class="'cl' + scope.row.id"
          >复制 {{ scope.label }}</span
        >
      </template>
      <template slot="inComeRate" slot-scope="scope">
        <div>
          {{ orderExamineNum(scope.row) }}
        </div>
      </template>
    </avue-crud>
    <el-dialog
      title="订单列表"
      :visible.sync="orderShow"
      width="80%"
      :before-close="handleClose"
    >
      <div>
        <avue-crud
          :option="orderOptions"
          :table-loading="loading"
          :data="orderList"
          :page="orderPage"
          :key="table_key"
          :permission="permissionList"
          ref="crud2"
          @search-change="orderSearchChange"
          @search-reset="orderSearchReset"
          @current-change="orderCurrentChange"
          @size-change="orderSizeChange"
          @on-load="ordersOnLoad"
        >
        </avue-crud>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="orderShow = false">确 定</el-button>
      </span>
    </el-dialog>
  </basic-container>
</template>

<script>
import {
  getList,
  getDetail,
  add,
  update,
  remove,
  getOrderList,
  setChannelStatus,
} from "@/api/channel/channel";
import { mapGetters } from "vuex";
import dayjs from "dayjs";
import { toFixed } from "../../constant/goods/constant";
import QRCode from "qrcodejs2";
import { ChannelStatusEnum } from "@/const/enum";
import { formatMoney } from "@/util/util";
import tagCommon from "@/components/common/tagCommon.vue";

export default {
  components: { tagCommon },
  data() {
    return {
      tagDict: {
        1: "success",
        2: "danger",
      },
      ChannelStatusEnum,
      orderShow: false,
      form: {},
      query: {},
      table_key: 111,
      chanelId: null,
      orderQuery: {},
      orderPage: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      loading: true,
      page: {
        pageSize: 10,
        currentPage: 1,
        total: 0,
      },
      selectionList: [],
      data: [],
      orderList: [],
    };
  },
  created() {
    // console.log(this.userInfo);
  },
  computed: {
    ...mapGetters(["userInfo", "permission", "permission", "tagList", "tag"]),
    permissionList() {
      return {
        addBtn: this.vaildData(this.permission.channelstatistics_add, false),
        viewBtn: this.vaildData(this.permission.channelstatistics_view, false),
        delBtn: this.vaildData(this.permission.channelstatistics_delete, false),
        editBtn: this.vaildData(this.permission.channelstatistics_edit, false),
      };
    },
    options() {
      var options = {
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        menuWidth: 200,
        dialogWidth: 40,
        tip: false,
        border: true,
        index: true,
        viewBtn: false,
        editBtn: false,
        delBtn: false,
        // menu:false,
        addBtn: this.userInfo.authority.includes("channel"),
        selection: true,
        column: [
          {
            label: "渠道商",
            prop: "channelName",
            addDisplay: false,
            editDisplay: false,
            search: true,
            fixed: true,
            searchSpan: 4,
            minWidth: 108,
            rules: [
              {
                required: true,
                message: "请输入渠道创建者",
                trigger: "blur",
              },
            ],
            type: "select",
            dicData: this.$store.getters.channelList,
            // dicUrl: "/api/blade-channel/channel/dict/list",
            props: {
              label: "name",
              value: "name",
              // value: "code",
            },
            clearable: true,
          },
          {
            label: "时间",
            prop: "createTime",
            type: "daterange",
            searchSpan: 8,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            addDisplay: false,
            editDisplay: false,
            hide: true,
            search: true,
          },
          {
            label: "链接名称",
            prop: "name",
            minWidth: 108,
            addDisplay: true,
            editDisplay: true,
            fixed: true,
            rules: [
              {
                required: true,
                message: "请输入渠道code",
                trigger: "blur",
              },
            ],
          },
          // {
          //   label: "微信小程序渠道",
          //   prop: "weChatUrl",
          //   width:130,
          //   addDisplay:false,
          //   editDisplay: false,
          //   rules: [{
          //     required: true,
          //     message: "请输入链接名称",
          //     trigger: "blur"
          //   }]
          // },
          {
            label: "H5渠道(无落地页)",
            prop: "httpUrl",
            minWidth: 130,
            addDisplay: false,
            editDisplay: false,
            rules: [
              {
                required: true,
                message: "请输入链接名称",
                trigger: "blur",
              },
            ],
          },
          // {
          //   label: "小程序渠道(http)",
          //   prop: "url",
          //   minWidth:130,
          //   addDisplay:false,
          //   editDisplay: false,
          //   rules: [{
          //     required: true,
          //     message: "请输入链接名称",
          //     trigger: "blur"
          //   }]
          // },
          // {
          //   label: "小程序渠道(alipay)",
          //   prop: "alipayUrl",
          //   minWidth:130,
          //   addDisplay:false,
          //   editDisplay: false,
          //   rules: [{
          //     required: true,
          //     message: "请输入链接名称",
          //     trigger: "blur"
          //   }]
          // },
          // {
          //   label: "app落地页",
          //   prop: "channelHtml",
          //   minWidth:130,
          //   addDisplay:false,
          //   editDisplay: false,
          //   rules: [{
          //     required: true,
          //     message: "请输入链接名称",
          //     trigger: "blur"
          //   }]
          // },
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
            label: "实名数量",
            addDisplay: false,
            editDisplay: false,
            minWidth: 90,
            prop: "applyNum",
            formatter: ({ applyNum }) => formatMoney(applyNum),
          },
          // {
          //   label: "下单数量",
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "allOrders",
          //   formatter: ({ allOrders }) => formatMoney(allOrders),
          // },
          // {
          //   label: "机审不通过",
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 90,
          //   prop: "auditRefuse",
          //   formatter: ({ auditRefuse }) => formatMoney(auditRefuse),
          // },
          // {
          //   label: "通过率（%）",
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 100,
          //   prop: "passingRate",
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
          //   addDisplay: false,
          //   editDisplay: false,
          //   minWidth: 108,
          //   prop: "examineRefuse",
          // },
          // {
          //   label: "待签合同订单",
          //   minWidth: 108,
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
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "contractOrders",
          // },
          // {
          //   label: "逾期订单",
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "overdueOrders",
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
          // },
          // {
          //   label: "已完结订单",
          //   minWidth: 90,
          //   addDisplay: false,
          //   editDisplay: false,
          //   prop: "endOrders",
          // },
        ],
      };
      if (!this.userInfo.tenantId.includes("000000")) {
        options.column = options.column.filter((item) => {
          if (item.prop == "realName") {
            return false;
          }
          return true;
        });
      }
      return options;
    },
    orderOptions() {
      var options = {
        height: "auto",
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        menuWidth: 200,
        dialogWidth: 40,
        tip: false,
        border: true,
        index: true,
        viewBtn: false,
        editBtn: false,
        delBtn: false,
        menu: false,
        addBtn: false,
        selection: true,
        column: [
          {
            label: "订单号",
            prop: "orderNo",
            addDisplay: false,
            editDisplay: false,
            search: true,
            searchSpan: 4,
          },
          {
            label: "商品名称",
            prop: "goodsTitle",
            addDisplay: false,
            editDisplay: false,
            search: true,
            searchSpan: 4,
          },
          {
            label: "商品总价",
            prop: "totalPrice",
            addDisplay: false,
            minWidth: 80,
            editDisplay: false,
            search: false,
            searchSpan: 4,
          },
          {
            label: "姓名",
            prop: "name",
            minWidth: 80,
            addDisplay: false,
            editDisplay: false,
            search: false,
            searchSpan: 4,
          },
          {
            label: "身份证号",
            prop: "idCard",
            addDisplay: false,
            editDisplay: false,
            hide: true,
            search: true,
            searchSpan: 4,
          },
          {
            label: "手机号",
            prop: "placePhone",
            addDisplay: false,
            editDisplay: false,
            search: true,
            minWidth: 120,
            searchSpan: 4,
          },
          {
            label: "收货手机",
            prop: "sendUserPhone",
            addDisplay: false,
            editDisplay: false,
            minWidth: 120,
            search: true,
            searchSpan: 4,
          },
          {
            label: "下单时间",
            prop: "createTime",
            addDisplay: false,
            editDisplay: false,
            search: false,
            minWidth: 200,
            searchSpan: 4,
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
            dicUrl: "/api/blade-system/dict/dictionary?code=order_status",
            props: {
              label: "dictValue",
              value: "dictKey",
            },
          },
          {
            label: "创建时间",
            prop: "createTime",
            type: "daterange",
            searchSpan: 8,
            searchRange: true,
            format: "yyyy-MM-dd",
            valueFormat: "yyyy-MM-dd",
            addDisplay: false,
            editDisplay: false,
            hide: true,
            search: true,
          },
        ],
      };
      if (!this.userInfo.tenantId.includes("000000")) {
        options.column = options.column.filter((item) => {
          if (item.prop == "realName") {
            return false;
          }
          return true;
        });
      }
      return options;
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
    async submitChannelStatus(formData) {
      try {
        // console.log("on submit", formData);
        // return;
        // this.$emit("refresh-page", formData);
        this.loading = true;
        // return;
        const res = await setChannelStatus(formData);
        if (res.data?.code == 200) {
          this.$message({ type: "success", message: res.data?.msg });
          this.onLoad(this.page);
        } else {
          this.$message.error(res.data?.msg);
        }
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
    onSetChannelStatus(data) {
      let title = data.status == ChannelStatusEnum.DEACTIVE ? "启用" : "停用";
      this.$confirm(`确定${title}"${data.name}"渠道吗？`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(async () => {
          let formData = {
            channelId: data.id,
            state:
              data.status == ChannelStatusEnum.DEACTIVE
                ? ChannelStatusEnum.ACTIVE
                : ChannelStatusEnum.DEACTIVE,
          };
          await this.submitChannelStatus(formData);
        })
        .catch(() => {});
    },
    resetHeightHandler() {
      let t = this;
      window.addEventListener("resize", function () {
        t.resetHeight();
      });
      t.resetHeight();
    },
    resetHeight() {
      let windowHeight = document.body.clientHeight;
      let header =
        document.getElementsByClassName("avue-header")[0].clientHeight;
      let avueTags =
        document.getElementsByClassName("avue-tags")[0].clientHeight;
      let search =
        document.getElementsByClassName("avue-crud-search")[0].clientHeight;
      this.option.height = windowHeight - header - avueTags - search - 160;
      this.visible = false;
      this.$nextTick(() => {
        this.visible = true;
      });
    },
    handleClose(done) {
      done();
      // this.$confirm('确认关闭？')
      //   .then(_ => {
      //     done();
      //   })
      //   .catch(_ => {});
    },
    showCode(row) {
      console.log(row);
      var qrcode = new QRCode(this.$refs["weCode" + row.id], {
        text: row.weChatUrl, // 需要转换为二维码的内容
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,
      });
    },
    showOrders(id) {
      this.chanelId = id;
      this.table_key = new Date().getTime();
      this.orderShow = true;
    },
    openPoster(row) {
      let goPage = "/tool/template";
      let tag;
      this.tagList.map((item, index) => {
        const url = item.value ? item.value : item;
        if (url.substring(0, url.indexOf("?")) == goPage) {
          tag = item;
        }
      });
      console.log(goPage, tag);
      this.$store.commit("DEL_TAG", tag);
      this.$router.push({
        path: goPage,
        query: {
          chanelCode: row.code,
          id: row.id,
        },
      });
    },
    qrcode() {
      return process.env.VUE_APP_MOBILE;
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
      delete row.createTime;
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
          this.form = res.data.data;
        });
      }
      done();
    },
    searchReset() {
      this.query = {};
      this.onLoad(this.page);
    },
    searchChange(params, done) {
      this.query = params;
      this.page.currentPage = 1;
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
      getList(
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
        this.selectionClear();
      });
    },
    ordersOnLoad(page, params = {}) {
      this.loading = true;
      if (
        this.orderQuery.createTime &&
        this.orderQuery.createTime.length == 2
      ) {
        this.orderQuery.beginCreateTime = dayjs(
          this.orderQuery.createTime[0] + " 00:00:00"
        ).format("YYYY-MM-DD HH:mm:ss");
        this.orderQuery.endCreateTime = dayjs(
          this.orderQuery.createTime[1] + " 23:59:59"
        ).format("YYYY-MM-DD HH:mm:ss");
        delete this.orderQuery.createTime;
      }
      params.id = this.chanelId;
      getOrderList(
        page.currentPage,
        page.pageSize,
        Object.assign(params, this.orderQuery)
      ).then((res) => {
        const data = res.data.data;
        this.orderPage.total = data.total;
        this.orderList = data.records;
        this.loading = false;
        this.selectionClear();
      });
    },
    orderSearchChange(params, done) {
      this.orderQuery = params;
      this.orderPage.currentPage = 1;
      this.ordersOnLoad(this.orderPage, params);
      done();
    },
    orderSearchReset() {
      this.orderPage = {};
      this.onLoad(this.orderPage);
    },
    orderCurrentChange(currentPage) {
      this.orderPage.currentPage = currentPage;
    },
    orderSizeChange(pageSize) {
      this.orderPage.pageSize = pageSize;
    },
  },
};
</script>

<style scoped>
.one_line {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
:deep .el-tabs__item {
  padding: 0 10px !important;
}

/*:deep .avue-crud__menu {*/
/*  display: none;*/
/*}*/

:deep .el-tabs__header {
  margin: 0 0 0px !important;
}
:deep .avue-crud__pagination {
  padding: 0px 0 0px 10px !important;
}

:deep .el-col {
  margin-bottom: 0px !important;
}

:deep .avue-crud__search .el-form-item--mini.el-form-item,
.avue-crud__search .el-form-item--small.el-form-item {
  margin-bottom: 5px;
}

:deep .el-dialog__body {
  padding: 20px 20px !important;
}
</style>
