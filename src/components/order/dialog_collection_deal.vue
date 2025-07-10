<template>
  <div style="height: 100%;"   v-if="isShow">
    <el-dialog
      v-if="isShow"
      v-model="form"
      title="回款操作"
      :visible.sync="isShow"
      width="400px"
      @close="closeFn"
      style="text-align: center">
      <div>
            <div>扣款操作</div>
            <div style="margin-top: 10px">
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="deductMoney(param,'online')" style="padding: 2px 0px;" >线上扣款</el-button>
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="deductMoney(param,'offline')" style="padding: 2px 0px;" >线下扣款</el-button>
            </div>
            <div style="margin-top: 20px">减免操作</div>
            <div style="margin-top: 10px">
              <el-button type="text" icon="el-icon-user-solid" size="mini" v-if="param.statusOverdue == 2" @click="deductOverdueMoney(param)" style="padding: 2px 0px;" >滞纳金减免</el-button>
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="deductRentMoney(param)" style="padding: 2px 0px;" >租金减免</el-button>
            </div>
            <div style="margin-top: 20px">归还/买断控制</div>
            <div style="margin-top: 10px">
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="changeBt(param,3,param.openReturn==1?0:1)" style="padding: 2px 0px;" >{{param.openReturn == 0?"打开归还":"关闭归还"}}</el-button>
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="changeBt(param,2,param.openBuyout==1?0:1)" style="padding: 2px 0px;" >{{param.openBuyout == 0?"打开买断":"关闭买断"}}</el-button>
<!--              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="changeBt(param,1,param.openRenewal==1?0:1)" style="padding: 2px 0px;" >{{param.openRenewal == 0?"打开续租":"关闭续租"}}</el-button>-->
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="orderBuyout(param)" v-if="param.statusBuyout == 5" style="padding: 2px 0px;" >买断结算</el-button>
              <el-button type="text" icon="el-icon-user-solid" size="mini" @click="orderReturn(param)" v-if="param.statusReturn == 6" style="padding: 2px 0px;" >归还结算</el-button>
            </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="isShow = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import {change_bt, deduction, deductOverdueMoney, deductRentMoney, order_buyout, order_return} from "./order_dialog";

  export default {
    name: "",
    data(){
      return {
        form:{
        },
        param:null,
        isShow:false,
        expressList:[],
        loading:false,
        dialogVisible:false,
      }
    },
    created () {
    },
    computed: {
    },
    activated () { },
    mounted() {
      console.log(this.param)
    },
    methods:{
      closeFn () {
        this.isShow = false
        this.$nextTick(() => {
          this.end(false);
        })
      },
      cancle () {
        this.isShow = false
        this.$nextTick(() => {
          this.end(false);
        })
      },
      deductMoney(order,type) {
        var fn = {start:this.start,end:this.end}
        order.openType = type
        order.hasBill = false
        console.log(order)
        deduction({data:order,key:"deductMoney",fn:fn});
      },
      deductOverdueMoney(order) {
        var fn = {start:this.start,end:this.end}
        console.log(order)
        deductOverdueMoney({data:order,key:"deductMoney",fn:fn});
      },
      deductRentMoney(order) {
        var fn = {start:this.start,end:this.end}
        console.log(order)
        deductRentMoney({data:order,key:"deductMoney",fn:fn});
      },
      orderBuyout(order){
        var fn = {start:this.start,end:this.end}
        order_buyout({data:order,key:"order_buyout",fn:fn})
      },
      orderReturn(order){
        var fn = {start:this.start,end:this.end}
        order_return({data:order,fn:fn})
      },
      changeBt(order,type,status){
        var fn = {start:this.start,end:this.end}
        var params = {};
        params.id = order.id;
        params.typeId = type;
        params.status = status;
        change_bt({data:params,key:"changeBt",fn:fn})
      },
    }
  }
</script>

<style scoped>
  ::v-deep .el-upload--picture-card {
    width: 100px !important;
    height: 100px !important;
    line-height: 100px !important;
  }
  ::v-deep .el-upload-list--picture-card .el-upload-list__item{
    width: 100px !important;
    height: 100px !important;
  }
</style>
