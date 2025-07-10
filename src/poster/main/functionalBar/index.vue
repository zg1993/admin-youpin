<template>
  <div class="functional-bar">
    <ul>
<!--      <li class="github">-->
<!--        <el-tooltip-->
<!--          effect="dark"-->
<!--          content="希望大佬们能给我点颗星⭐"-->
<!--          placement="bottom"-->
<!--          transition="el-zoom-in-center"-->
<!--        >-->
<!--          <span>-->
<!--            <a href="https://github.com/a7650/h5-editor" target="blank">GitHub</a>-->
<!--          </span>-->
<!--        </el-tooltip>-->
<!--      </li>-->

        <li @click="uploadConfig">
            <i class=" el-icon-upload2" />
            <span>
            <input type="file" ref="upload" @change="change" hidden id="file" name="myfile" />
          <el-badge is-dot :hidden="!isUnsavedState">
            {{ savePageLoading ? '正在保存' : '加载本地配置' }}
          </el-badge>
        </span>
        </li>

      <li @click="savePage">
        <i class="el-icon-folder-checked" />
        <span>
          <el-badge is-dot :hidden="!isUnsavedState">
            {{ savePageLoading ? '正在提交' : '应用页面' }}
          </el-badge>
        </span>
      </li>
      <li v-if="qrcode">
        <el-popover
          placement="top-start"
          title="二维码"
          width="200"
          v-model="codeView"
          trigger="manual">
          <div class="qrcode" ref="qrCodeUrl"></div>
          <div slot="reference" @click="viewCode">
            <i class="el-icon-upload" />
            <span>
             查看二维码
          </span>
          </div>
        </el-popover>
      </li>
      <li @click="closeEditor">
        <i class="el-icon-circle-close" />
        <span>关闭编辑器</span>
      </li>
    </ul>
  </div>
</template>

<script>
import { mapActions, mapState } from 'poster/poster.vuex'
import store from '@/store'
import QRCode from 'qrcodejs2'
export default {
  data() {
    return {
      codeView:false,
      savePageLoading: false
    }
  },
  computed: {
    ...mapState(['isUnsavedState', 'posterItems','qrcode'])
  },
  methods: {
      ...mapActions({
          recover: 'backup/recover'
      }),
    ...mapActions(['saveActivityPageConfig']),
    closeEditor() {
      this.$router.back()
    },
      uploadConfig(){
          this.$refs.upload.click();
      },
      change(file){
          if (!file) {
              return;
          }
          var that = this
          const { files } = file.target;
          if (files.length <= 0) return;
          var reader = new FileReader();//这里是核心！！！读取操作就是由它完成的。
          reader.readAsText(files[0]);//读取文件的内容
          reader.onload = function(){
              console.log("读取结果：", this.result);//当读取完成之后会回调这个函数，然后此时文件的内容存储到了result中。直接操作即可。
              let json = JSON.parse(this.result);
              that.recover(json)
              console.log(json);
          };
      },
    savePage() {
      if (this.savePageLoading) return
      if (this.posterItems.length === 0) {
        this.$message.error('当前画布中未添加任何元素，请添加后再提交')
        return
      }
      this.savePageLoading = true
      this.saveActivityPageConfig().finally(() => {
        this.savePageLoading = false
      })
    },
    viewCode() {
      var childNodes = this.$refs.qrCodeUrl.childNodes;
      for (const qrcodeElement of childNodes) {
        qrcodeElement.remove();
      }
      if (  this.codeView == true){
        this.codeView = false;
        return;
      }
      // Array.from(cleardom).forEach((item) => {
      //   item.remove()
      // })
      // 调用函数去生成二维码，参数依次为：二维码的容器、要生成的内容、回调函数
      var qrcode = new QRCode(this.$refs.qrCodeUrl, {
        text: this.qrcode, // 需要转换为二维码的内容
        width: 200,
        height: 200,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      })
      this.codeView = true;
    }
  }
}
</script>
<style lang="scss" scoped>
.functional-bar {
  background-color: #1d2024;
  border-radius: 2px;
  position: absolute;
  top: 26px;
  right: 4px;
  padding: 0 10px;
  box-shadow: 0 0 6px rgba($color: #000000, $alpha: 0.2);
  z-index: 999;
  height: 24px;
  ul {
    /* padding: 2px 0; */
    /* height: 22px; */
    height: 100%;
  }
  li {
    user-select: none;
    cursor: pointer;
    height: 100%;
    color: #9099a4;
    float: left;
    display: flex;
    align-items: center;
    transition: 0.2s;
    font-size: 14px;
    &:hover {
      color: #fff;
    }
    &:not(:first-child) {
      margin-left: 14px;
    }
    i {
      font-size: 16px;
      padding-right: 2px;
    }
    span {
      font-size: 14px;
    }
  }
  .github{
    color: #fff;
  }
}
</style>
