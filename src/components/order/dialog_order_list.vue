<!--
 备注
 -->
<template>
  <div id="key">
    <el-dialog
      title="订单记录"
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
                   :page="orderPage"
                   :key="table_key"
                   ref="crud2"
                   @current-change="orderCurrentChange"
                   @size-change="orderSizeChange"
                   @on-load="ordersOnLoad">
                <template slot="goodsTitle" slot-scope="scope">
                  <div class="one_line">
                    <el-tag size="mini" style="margin-right: 5px" :effect="scope.row.secondHand == 100?'dark':'warning'">{{ getSecondHandleTitle(scope.row.secondHand)}}</el-tag>
                    <el-popover
                      placement="top-start"
                      trigger="hover">
                      <div>
                        {{ scope.row.goodsTitle}}
                      </div>
                      <span class="hand name-color" slot="reference" >{{ scope.row.goodsTitle}} </span>
                    </el-popover>
                    {{ scope.row.specificationsTitle }}
                  </div>
                </template>
            <fragment slot="rentMoney" slot-scope="scope" >
              <div >
                <el-tag size="mini" style="margin-right: 5px" effect="dark" :type="'success'">
                  {{ scope.row.rentInfoName }}
                </el-tag>
                <span style="margin-right: 5px">商品价格:{{ toFixed(parseFloat(scope.row.totalPrice), 2) }}</span>
                <span style="margin-right: 5px">增值服务费:{{ toFixed(parseFloat(scope.row.extraService), 2) }}</span>
                <span>分期:</span><span style="margin-right: 5px">{{ scope.row.installmentsNumber }}{{ getNewLeaseTypeTitle(scope.row.installmentsInterval) }}</span>
                <span>平均每期金额:</span><span>{{ toFixed(parseFloat(scope.row.rentPerMoney), 2) }}</span>
              </div>
            </fragment>

          <fragment slot="noPayRentMoney" slot-scope="scope" >
            <div >
              <div v-if="scope.row.oldestDays">
                <span> <span style="color: red">已逾期{{scope.row.oldestDays}}天</span>)</span>
                欠款:<span style="color: red">{{ toFixed(parseFloat(scope.row.noPayRentMoney), 2) }}</span>
              </div>
              <div v-else>
                暂无欠费
              </div>
            </div>
          </fragment>

        </avue-crud>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="isShow = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>

  import {getOrderList} from "../../api/order/order";
  import {combinationTitle, leaseTypeTitle, newLeaseTypeTitle, packageName, secondHandTitle} from "../../util/order";
  import {toFixed} from "../../constant/goods/constant";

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
        orderList: []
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
              label: "订单号",
              prop: "orderNo",
              addDisplay:false,
              editDisplay: false,
              search: false,
              width:200,
            },
            {
              label: "商品名称",
              prop: "goodsTitle",
              addDisplay:false,
              editDisplay: false,
              search: false,
              width:220,
            },
            {
              label: "分期方案",
              prop: "rentMoney",
              addDisplay:false,
              width:360,
              editDisplay: false,
              search: false,
            },
            {
              label: "欠款情况",
              prop: "noPayRentMoney",
              width:200,
              addDisplay:false,
              editDisplay: false,
              search: false,
            },
            {
              label: "下单时间",
              prop: "createTime",
              addDisplay:false,
              editDisplay: false,
              search: false,
              width:150,
            },
            {
              label: "订单状态",
              prop: "status",
              type: "select",
              fixed:true,
              search:false,
              addDisplay:false,
              editDisplay: false,
              width:80,
              searchSpan:4,
              dicUrl: "/api/blade-system/dict/dictionary?code=order_status",
              props: {
                label: "dictValue",
                value: "dictKey"
              },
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
      toFixed,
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
      getNewLeaseTypeTitle(val){
        var ss = newLeaseTypeTitle(val)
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
        params.clientId = this.param.clientId;
        getOrderList(page.currentPage, page.pageSize, Object.assign(params, this.orderQuery)).then(res => {
          const data = res.data.data;
          this.orderPage.total = data.total;
          this.orderList = data.records;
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
