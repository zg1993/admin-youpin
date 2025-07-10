<!--
 备注
 -->
<template>
  <div id="key">
    <el-dialog
      title="通话详单"
      :close-on-click-modal="false"
      v-if="isShow"
      :visible.sync="isShow"
      width="70%"
      @close="closeFn"
      append-to-body
      style="text-align: left">
      <div>
        <avue-crud :option="orderOptions"
                   :table-loading="loading"
                   :data="orderList"
                   :key="table_key"
                   ref="crud2"
                   @on-load="ordersOnLoad">
          <template slot="count" slot-scope="scope">
            <span>{{counts[scope.row.peer_number]}}</span>
          </template>
        </avue-crud>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="isShow = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>

import {calls, getOrderList} from "../../api/order/order";
import {combinationTitle, leaseTypeTitle, packageName, secondHandTitle} from "../../util/order";

export default {
  name: 'dialog',
  data () {
    return {
      param:null,
      call:false,
      isShow:false,
      noteInfo:'',
      table_key:1111,
      orderPage: {
        pageSize: 10,
        currentPage: 1,
        total: 0
      },
      loading: true,
      orderList: [],
      counts: {}
    };
  },
  watch: {
    isShow(val, oldVal) {
      if (!val){
        this.$nextTick(() => {
          this.end(this.call);
        })
      }
    }
  },
  computed: {
    orderOptions() {
      var options = {
        height: 'auto',
        calcHeight: 210,
        searchShow: true,
        searchMenuSpan: 6,
        menuWidth:200,
        dialogWidth:40,
        tip: false,
        border: true,
        index: false,
        viewBtn: false,
        editBtn:false,
        delBtn:false,
        menu:false,
        addBtn:false,
        selection: false,
        column: [
          {
            label: "手机号码",
            prop: "peer_number",
            addDisplay:false,
            editDisplay: false,
            search: false,
            width:200,
          },
          {
            label: "通话时长(秒)",
            prop: "duration",
            addDisplay:false,
            editDisplay: false,
            search: false,
            width:100,
          },{
            label: "通讯录姓名",
            prop: "name",
            addDisplay:false,
            editDisplay: false,
            search: false,
            width:100,
          },{
            label: "通话次数",
            prop: "count",
            addDisplay:false,
            editDisplay: false,
            search: false,
          },
          {
            label: "呼叫方式(主叫/被叫)",
            prop: "dial_type",
            addDisplay:false,
            width:160,
            editDisplay: false,
            type: "select",
            search: false,
            dicData: [
              {
                label: "主叫",
                value: 'DIAL'
              },
              {
                label: "被叫",
                value: "DIALED"
              }
            ],
          },
          {
            label: "通话地点",
            prop: "location",
            width:100,
            addDisplay:false,
            editDisplay: false,
            search: false,
          },
          {
            label: "通话时间",
            prop: "time",
            addDisplay:false,
            editDisplay: false,
            search: false,
            width:150,
          }
        ]
      };
      return options;
    },
  },
  created () {
    console.log("created",this.param)
  },
  activated () {
    console.log("activated",this.param)
  },
  beforeUpdate() {
    console.log("beforeUpdate",this.param)
  },
  update() {
    console.log("update",this.param)
  },
  beforeMount () {
    console.log("beforeMount",this.param)
  },
  mounted() {
    console.log("mounted",this,this.param)
  },
  deactivated() {
    console.log("deactivated",this.param)
  },
  methods: {
    closeFn () {
    },
    getSecondHandleTitle(val){
      return secondHandTitle(val);
    },
    getCombinationTitle(val){
      return combinationTitle(val);
    },
    getRentTypeTitle(val){
      return packageName(val);
    },
    getLeaseTypeTitle(val,billingCycle){
      var ss = leaseTypeTitle(val,billingCycle)
      return ss;
    },
    orderCurrentChange(currentPage){
      this.orderPage.currentPage = currentPage;
    },
    orderSizeChange(pageSize){
      this.orderPage.pageSize = pageSize;
    },
    ordersOnLoad(page, params = {}) {
      this.loading = true;
      calls(this.param.clientId).then(res => {
        console.log(res)
        const data = res.data.data;
        this.orderList = data.calls;
        this.counts = data.counts;
        this.loading = false;
        this.selectionClear();
      }).catch(res => {
        this.loading = false;
        this.selectionClear();
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
:deep .avue-crud__menu {
  display: none !important;
}
:deep .el-dialog__body {
  padding-top: 0px !important;
  padding-bottom: 0px !important;
}
.one_line {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.note {
  text-overflow: -o-ellipsis-lastline;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
