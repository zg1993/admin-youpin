<!--
 备注
 -->
<template>
  <div id="key">
    <el-dialog
      title="付租记录"
      :close-on-click-modal="false"
      v-if="isShow"
      :visible.sync="isShow"
      width="80%"
      @close="closeFn"
      append-to-body
      style="text-align: left">
      <order-bill-record :billId="param.id" :orderId="param.id"></order-bill-record>
    </el-dialog>
  </div>
</template>
<script>
  import OrderBillRecord from "../../views/order/orderbillrecord";
  import vue from "../../main";
  export default {
    name: 'dialog',
    components: {
      OrderBillRecord
    },
    data () {
      return {
        param:null,
        call:false,
        isShow:false,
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
      photo(url){
        console.log(this)
        return vue.$store.state.common.cloudDomain+url;
      },
      closeFn () {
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
</style>
