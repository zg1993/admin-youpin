<template>
  <div>
   <div>
     <el-button type="primary" @click="virtually" :disabled="virtuallyType">创建审核专用虚拟订单</el-button>
     <el-button type="primary" @click="initialization" :disabled="initializationType">初始化蚂蚁链合同平台</el-button>
     <el-button type="primary" @click="resetting" :disabled="resettingType">重置蚂蚁链合同平台</el-button>
     <el-button type="primary" @click="renew" :disabled="renewType">更新蚂蚁链合同模板</el-button>
   </div>
  </div>
</template>

<script>
import {
  blockIndex, createAuditOrder, updateNotaryTemplate, resetTwcNotaryPlatform, prepareTwcNotaryPlatform
} from "@/api/customer/customer";


export default {
  props: {},
  data() {
    return {
      info: '',
      virtuallyType:true,
      initializationType:true,
      resettingType:true,
      renewType:true,
      editorSetting: {}
    };
  },
  watch: {},
  computed: {},

  created() {
    this.blockIndex()
  },
  mounted() { },
  methods: {
    blockIndex() {
      blockIndex().then((res) => {
        this.info = res.data.data
        if (!this.info.leaseAuditOrder) {
          this.virtuallyType = false
        }
        if (this.info.leaseAuditOrder) {
          this.virtuallyType = true
        }
        if (this.info.notaryConfig === null) {
          this.initializationType = true
          this.resettingType = false
          this.renewType = false
        }
        if(this.info.notaryConfig != null){
          this.initializationType = false
          this.resettingType = true
          this.renewType = true
        }
      })
    },
    // 创建审核专用虚拟订单
    virtually(){
      this.createAuditOrder()
    },
    createAuditOrder() {
      createAuditOrder().then((res) => {
        if(res.data.code===200)
        this.virtuallyType = true
        this.initializationType = false
      })
    },
    // 初始化蚂蚁链合同平台
    initialization(){
      this.prepareTwcNotaryPlatform()
    },
    prepareTwcNotaryPlatform() {
      prepareTwcNotaryPlatform().then((res) => {
        if(res.data.code===200)
        this.initializationType = true
        this.resettingType = false
        this.renewType = false
      })
    },
    // 重置蚂蚁链合同平台
    resetting(){
      this.resetTwcNotaryPlatform()
    },
    resetTwcNotaryPlatform() {
      resetTwcNotaryPlatform().then((res) => {

      })
    },
    // 更新蚂蚁链合同模板
    renew(){
      this.updateNotaryTemplate()
    },
    updateNotaryTemplate() {
      updateNotaryTemplate().then((res) => {

      })
    },

  },
};
</script>
<style lang="css"></style>
