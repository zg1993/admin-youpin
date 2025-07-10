<!--
 备注
 -->
<template>
  <div id="key" v-if="isShow">
    <el-dialog
      title="催收记录"
      :close-on-click-modal="false"
      v-if="isShow"
      :visible.sync="isShow"
      width="600px"
      @close="closeFn"
      append-to-body
      style="text-align: left">
      <avue-crud ref="crud" :key="table_key" :option="option5" :data="orderRecords" :page="note" @on-load="onNotesLoad">
        <template slot-scope="{row}"
                  slot="voucher">
          <img v-if="row.voucher" :src="photo(row.voucher)" style="width: 100px;height: auto"/>
        </template>
      </avue-crud>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="isShow = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>

  import {getList as getRecordList} from "@/api/audit/ordercollectionrecord";
  import vue from "../../main";
  export default {
    name: 'dialog',
    data () {
      return {
        param:null,
        call:false,
        isShow:false,
        noteInfo:'',
        table_key:1111,
        orderRecords:[],
        note:{
          pageSize: 10,
          currentPage: 1,
          total: 0
        },
        option5: {
          searchShow: false,
          searchMenuSpan: 6,
          tip: false,
          border: true,
          editBtn:false,
          addBtn:false,
          delBtn:false,
          index: false,
          viewBtn: false,
          selection: false,
          searchBtn: false,
          filterBtn: false,
          refreshBtn: false,
          columnBtn: false,
          menu: false,
          headerAlign: 'center',
          align: 'center',
          column: [
            {
              label: "催款信息",
              prop: "note",
              slot: true,
              rules: [{
                required: true,
                message: "请输入商品ID",
                trigger: "blur"
              }]
            },
            {
              label: "附件",
              prop: "voucher",
              width:150,
              slot: true
            },
            {
              label: "催款人",
              prop: "userName",
              width:100,
              slot: true,
              rules: [{
                required: true,
                message: "请输入商品ID",
                trigger: "blur"
              }]
            },
            {
              label: "催款时间",
              prop: "createTime",
              width:150,
              slot: true,
              rules: [{
                required: true,
                message: "请输入租期起始日",
                trigger: "blur"
              }]
            }
          ]
        },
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
      onNotesLoad(page, params = {}) {
        var param = {orderId:this.param.id,collectionId:this.param.collectionId};
        console.log(param,this.param)
        getRecordList(this.note.currentPage, this.note.pageSize,param).then(res => {
          const data = res.data.data;
          this.note.total = data.total;
          this.orderRecords = data.records;
        }).catch(res => {

        })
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
