<template>
  <div>
    <el-form
      ref="forms"
      :model="sales"
      label-width="140px"
      :rules="rules"
      size="small"
    >
      <div>
        <el-card>
          <div style="width: 1000px; margin-top: 42px">
            <el-row>
              <el-col :span="24">
                <el-form-item label="活动规则内容：" prop="richText">
                  <WangEditor
                    v-model="sales.richText"
                    :content="content"
                    :height="500"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="12">
                <el-form-item label="入口banner：" prop="indexBanner">
                  <el-upload
                    action="/api/blade-resource/oss/endpoint/put-file"
                    list-type="picture-card"
                    :class="{ hide: sales.indexBanner ? true : false }"
                    :limit="1"
                    :headers="headers"
                    :file-list="indexBannerFileList"
                    :on-preview="(file) => handlePictureCardPreview(file, 'indexBanner')"
                    :on-success="(res, file) => onSuccessPhoto(res, file, 'indexBanner')"
                    :on-remove="(file, fileList) => handleRemove(file, fileList, 'indexBanner')"
                  >
                    <i class="el-icon-plus" v-if="!sales.indexBanner"></i>
                  </el-upload>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入口banner按钮：" prop="indexBannerButton">
                  <el-upload
                    action="/api/blade-resource/oss/endpoint/put-file"
                    list-type="picture-card"
                    :class="{ hide: sales.indexBannerButton ? true : false }"
                    :limit="1"
                    :headers="headers"
                    :file-list="indexBannerButtonFileList"
                    :on-preview="(file) => handlePictureCardPreview(file, 'indexBannerButton')"
                    :on-success="(res, file) => onSuccessPhoto(res, file, 'indexBannerButton')"
                    :on-remove="(file, fileList) => handleRemove(file, fileList, 'indexBannerButton')"
                  >
                    <i class="el-icon-plus" v-if="!sales.indexBannerButton"></i>
                  </el-upload>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动图片：" prop="activityImage">
                  <el-upload
                    action="/api/blade-resource/oss/endpoint/put-file"
                    list-type="picture-card"
                    :class="{ hide: sales.activityImage ? true : false }"
                    :limit="1"
                    :headers="headers"
                    :file-list="activityImageFileList"
                    :on-preview="(file) => handlePictureCardPreview(file, 'activityImage')"
                    :on-success="(res, file) => onSuccessPhoto(res, file, 'activityImage')"
                    :on-remove="(file, fileList) => handleRemove(file, fileList, 'activityImage')"
                  >
                    <i class="el-icon-plus" v-if="!sales.activityImage"></i>
                  </el-upload>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="子标题图标：" prop="navbarTitleIcon">
                  <el-upload
                    action="/api/blade-resource/oss/endpoint/put-file"
                    list-type="picture-card"
                    :class="{ hide: sales.navbarTitleIcon ? true : false }"
                    :limit="1"
                    :headers="headers"
                    :file-list="navbarTitleIconFileList"
                    :on-preview="(file) => handlePictureCardPreview(file, 'navbarTitleIcon')"
                    :on-success="(res, file) => onSuccessPhoto(res, file, 'navbarTitleIcon')"
                    :on-remove="(file, fileList) => handleRemove(file, fileList, 'navbarTitleIcon')"
                  >
                    <i class="el-icon-plus" v-if="!sales.navbarTitleIcon"></i>
                  </el-upload>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="12">
                <el-form-item label="页面标题：" prop="activityTitle">
                  <el-input v-model="sales.activityTitle" placeholder="请输入页面标题"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="子标题：" prop="navbarTitle">
                  <el-input v-model="sales.navbarTitle" placeholder="请输入子标题"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="12">
                <el-form-item label="页面背景颜色：" prop="pageBackColor">
                  <el-color-picker v-model="sales.pageBackColor" show-alpha></el-color-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="列表头颜色：" prop="itemHeadColor">
                  <div>
                    <span>开始颜色：</span>
                    <el-color-picker v-model="startColor" show-alpha @change="updateGradient"></el-color-picker>
                    <span style="margin-left: 10px;">结束颜色：</span>
                    <el-color-picker v-model="endColor" show-alpha @change="updateGradient"></el-color-picker>
                    <div style="margin-top: 10px; padding: 20px; border-radius: 4px;" :style="{background: sales.itemHeadColor}">渐变预览</div>
                  </div>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动开关：" prop="activitySwitch">
                  <el-switch v-model="sales.activitySwitch"></el-switch>
                </el-form-item>
              </el-col>
            </el-row>
          </div>

          <el-dialog :visible.sync="images.isShow" title="图片预览">
            <img width="100%" :src="compatibleUrl(images.url)" alt="" />
          </el-dialog>

          <el-button
            type="primary"
            @click="handleNotice"
            size="small "
            style="margin: 20px 0 20px 140px"
            >保存</el-button
          >
        </el-card>
      </div>
    </el-form>
  </div>
</template>

<script>
import { headers } from "../../util/auth";
// import { saveNotice, getNotice } from "@/api/system/notice";
import WangEditor from "../../components/wang-editor/index.vue";
import { compatibleUrl } from "@/util/util";
import { getRichText, updateRichText } from "@/api/system/dataDict";
export default {
  components: {
    WangEditor,
  },
  data() {
    return {
      sales: {
        richText: ``,//规则
        indexBanner:"",//入口banner
        indexBannerButton:"",//入口banner按钮
        activityImage:"",//活动图片
        activityTitle:"",//页面标题
        navbarTitle:"",//子标题
        navbarTitleIcon:"",//子标题图标
        pageBackColor:"",//页面背景颜色
        itemHeadColor:"linear-gradient(360deg, #F2B663 0%, #EC794C 100%)",//列表头颜色
        activitySwitch:true,//活动开关
      },
      // 渐变色选择器的开始和结束颜色
      startColor: "#F2B663",
      endColor: "#EC794C",
      content: "",
      // 图片预览相关
      images: {
        isShow: false,
        url: "",
        currentField: ""
      },
      // 各个图片的文件列表
      indexBannerFileList: [],
      indexBannerButtonFileList: [],
      activityImageFileList: [],
      navbarTitleIconFileList: [],
      rules: {
        richText: [
          {
            required: true,
            validator: this.editorText,
            trigger: "change",
          },
        ],
        indexBanner: [
          {
            required: true,
            message: "请上传入口banner图片",
            trigger: "change",
          },
        ],
        indexBannerButton: [
          {
            required: true,
            message: "请上传入口banner按钮图片",
            trigger: "change",
          },
        ],
        activityImage: [
          {
            required: true,
            message: "请上传活动图片",
            trigger: "change",
          },
        ],
        navbarTitleIcon: [
          {
            required: true,
            message: "请上传子标题图标",
            trigger: "change",
          },
        ],
        activityTitle: [
          {
            required: true,
            message: "请输入页面标题",
            trigger: "blur",
          },
        ],
        navbarTitle: [
          {
            required: true,
            message: "请输入子标题",
            trigger: "blur",
          },
        ],
      },
    };
  },
  computed: {
    headers() {
      return headers();
    },
  },
  mounted() {
    this.getRichText();
    // 初始化渐变色的开始和结束颜色
    this.initGradientColors();
  },
  methods: {
    // 初始化渐变色的开始和结束颜色
    initGradientColors() {
      // 如果 itemHeadColor 是渐变色，解析出开始和结束颜色
      if (this.sales.itemHeadColor && this.sales.itemHeadColor.includes('linear-gradient')) {
        const gradientStr = this.sales.itemHeadColor;
        // 使用正则表达式提取颜色值
        const colorRegex = /#[0-9A-Fa-f]{6}|rgba?\([^)]+\)/g;
        const colors = gradientStr.match(colorRegex);
        
        if (colors && colors.length >= 2) {
          this.$set(this, 'startColor', colors[0]);
          this.$set(this, 'endColor', colors[1]);
        }
      }
    },
    
    // 更新渐变值
    updateGradient() {
      // 使用开始和结束颜色更新 itemHeadColor 的渐变值
      this.$set(this.sales, 'itemHeadColor', `linear-gradient(360deg, ${this.startColor} 0%, ${this.endColor} 100%)`);
    },
    
    compatibleUrl (url){
        return compatibleUrl(url);
    },
    // 图片预览
    handlePictureCardPreview(file, field) {
      // 使用 compatibleUrl 方法处理图片 URL，确保显示完整路径
      // 如果 file.url 已经是完整的 URL，compatibleUrl 会直接返回，否则会添加域名前缀
      this.$set(this.images, 'url', compatibleUrl(file.url));
      this.$set(this.images, 'isShow', true);
      this.$set(this.images, 'currentField', field);
    },
    
    // 图片上传成功
    onSuccessPhoto(res, file, field) {
      // 只存储图片路径，不存储完整 URL
      this.$set(this.sales, field, res.data.name);
      this.initFileList();
    },
    
    // 图片删除
    handleRemove(file, fileList, field) {
      this.$set(this.sales, field, "");
      this.initFileList();
    },
    
    // 初始化文件列表
    initFileList() {
      // 清空所有文件列表
      this.$set(this, 'indexBannerFileList', []);
      this.$set(this, 'indexBannerButtonFileList', []);
      this.$set(this, 'activityImageFileList', []);
      this.$set(this, 'navbarTitleIconFileList', []);
      
      // 添加文件到对应的文件列表
      // 参照 notice.vue 的实现方式，只存储图片路径，通过 compatibleUrl 方法处理显示
      if (this.sales.indexBanner) {
        this.indexBannerFileList.push({
          name: this.sales.indexBanner,
          url: compatibleUrl(this.sales.indexBanner)
        });
      }
      
      if (this.sales.indexBannerButton) {
        this.indexBannerButtonFileList.push({
          name: this.sales.indexBannerButton,
          url: compatibleUrl(this.sales.indexBannerButton)
        });
      }
      
      if (this.sales.activityImage) {
        this.activityImageFileList.push({
          name: this.sales.activityImage,
          url: compatibleUrl(this.sales.activityImage)
        });
      }
      
      if (this.sales.navbarTitleIcon) {
        this.navbarTitleIconFileList.push({
          name: this.sales.navbarTitleIcon,
          url: compatibleUrl(this.sales.navbarTitleIcon)
        });
      }
    },
    
    editorText(rule, value, callback) {
      if (!this.sales.richText) {
        callback("请输入协议内容");
      }
      callback();
    },
    
    handleNotice() {
      this.$refs.forms.validate((valid) => {
        if (valid) {
          // 确保渐变值是最新的
          this.updateGradient();
          let data = JSON.parse(JSON.stringify(this.sales));
          let submitData =  encodeURIComponent(JSON.stringify(data));
          updateRichText({
            code: "activity_content",
            keyValue: 1, //dickey
            remark: submitData,
          }).then(() => {
            this.$message({
              type: "success",
              message: "操作成功!",
            });
          });
        }
      });
    },
    
    getRichText() {
      getRichText({
        code: "activity_content",
        keyValue: 1, //dickey
      }).then((res) => {
        // this.content = this.sales.richText = res.data.data.remark;
        if (res.data.data) {
          try {
            // 尝试解析后端返回的数据
            this.sales = JSON.parse(res.data.data.remark);
            this.content = this.sales.richText;
            this.initFileList();
            // 初始化渐变色的开始和结束颜色
            this.initGradientColors();
          } catch (e) {
            console.error("解析数据失败", e);
          }
        }
      });
    },
  },
};
</script>

<style scoped="scoped" lang="scss">
::v-deep .hide .el-upload--picture-card {
  display: none !important;
}
</style>
