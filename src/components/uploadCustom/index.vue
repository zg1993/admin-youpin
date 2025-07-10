<template>
  <div>
    <el-upload
      :action="action"
      :list-type="listType"
      :class="{ hide: fileList.length >= limit || disabled }"
      :limit="limit"
      :headers="headers"
      :file-list="fileList"
      :on-preview="handlePreview"
      :on-success="handleSuccess"
      :on-error="handleError"
      :before-remove="beforeRemove"
      :before-upload="beforeUpload"
      :on-remove="handleRemove"
      :disabled="disabled"
      :accept="accept"
      :http-request="customUpload"
    >
      <i
        class="el-icon-plus"
        v-if="fileList.length < limit && listType == 'picture-card'"
      ></i>

      <el-button
        size="small"
        type="primary"
        v-else-if="listType != 'picture-card'"
        >{{ btnText }}</el-button
      >
    </el-upload>
    <image-preview :previewSrcList="fileList" ref="previewRef"></image-preview>
  </div>
</template>
<script>
import { uploadFile } from "@/api/upload/index";
import imagePreview from "@/components/imagePreview/index.vue";
import store from "@/store/index";

const FAIL = "fail";
const SUCCESS = "success";
const urlDomainPrefix = store.state.common.cloudDomain;

export default {
  name: "uploadCustom",
  components: { imagePreview },
  props: {
    // v-model 绑定的值类型 false 字符串
    modelValueType: {
      type: String,
      default: "string", // string or array
    },
    // 不包含前缀地址（作用：不理解为什么有这个，只是用来兼容该系统）
    value: {
      type: [Array, String], // 由valueType决定 true数组 false字符串
      default: "",
    },
    // limit等于1时string 服务器上的url包含前缀
    url: {
      type: [Array, String],
      required: false,
      default: null,
    },
    action: {
      type: String,
      default: "/api/blade-resource/oss/endpoint/put-file",
    },
    listType: {
      type: String,
      default: "picture-card", //text/picture/picture-card
    },
    limit: {
      type: Number,
      default: 1,
    },
    // 文件大小限制 单位M
    limitFileSize: {
      type: Number,
      default: 50,
      // default: 0.001,
    },
    //acceptTypes: "image/*"  // 所有图片类型 当listType为picture picture-card时，默认image/*
    // 或更具体的类型 // acceptTypes: "image/jpeg,image/png,image/gif"
    // acceptTypes: ".pdf"  // 使用扩展名// 或 // acceptTypes: "application/pdf"  // 使用 MIME 类型
    // acceptTypes: ".doc,.docx,.pdf,.txt" // acceptTypes: ".xls,.xlsx"
    accept: {
      type: String,
      default: "*",
    },
    btnText: {
      type: String,
      default: "点击上传",
    },

    disabled: {
      type: Boolean,
      default: false,
    },
    headers: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      fileList: [],
    };
  },
  mounted() {
    this.value && this.initFileList(this.value);
    this.url && this.initFileListByUrl(this.url);
    // console.log(this.$attrs);
  },
  computed: {
    fileTypeText() {
      return this.listType == "text" ? "文件" : "图片";
    },
    // btnDisabled(){
    // return this.disabled || this.
    // }
  },
  methods: {
    // 回显图片默认value 传递的时以逗号分割的字符串
    initFileList(urls) {
      this.fileList = urls.split(",").map((item, index) => {
        return {
          uid: index,
          url: urlDomainPrefix + item,
          suffix: item,
          serverUrl: urlDomainPrefix + item,
        };
      });
    },
    initFileListByUrl(urls) {
      this.fileList = urls.split(",").map((item, index) => {
        return { uid: index, url: item, serverUrl: item };
      });
    },
    // 自定义方便后面压缩文件和图片操作
    async customUpload(fileObj) {
      const { file, onSuccess, onError } = fileObj;
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await uploadFile(formData);
        // console.log("res: ", res);
        if (res?.data?.code == 200) {
          let data = res.data?.data;
          onSuccess(data, file);
          file.status = SUCCESS;
        } else {
          onError(res, file);
          file.status = FAIL;
        }
      } catch (error) {
        console.log("-----catch", error);
        onError(error, file);
      }
    },
    beforeUpload(file) {
      // console.log("before upload: ", file);
      let isLimitSize = this.checkFileSize(file);
      let isLimitType = this.checkFileType(file);
      return isLimitSize && isLimitType;
    },
    updateValue() {
      let tempValue;
      if (this.modelValueType == "string") {
        tempValue = this.fileList.map((i) => i.suffix).join();
      } else {
        tempValue = this.fileList.map((i) => i.suffix);
      }
      if (this.url !== null) {
        let serverUrlArr = this.fileList.map((i) => i.serverUrl);
        let tempUrl = this.limit == 1 ? serverUrlArr.join() : serverUrlArr;
        this.$emit("update:url", tempUrl);
      }
      this.$emit("input", tempValue);
    },

    handleSuccess(res, file) {
      let name = res.originalName;
      let serverUrl = res.link;
      let url = file.url; // test
      let suffix = res.name;
      this.fileList.push({ name, url, suffix, serverUrl });
      this.updateValue();
    },
    handleError(res, file) {
      // console.log("handle error", res);
      // console.log("handle error", file);
    },
    handlePreview(file) {
      if (this.listType == "picture-card") {
        let currentIndex = 0;
        this.fileList.forEach((item, index) => {
          if (item.uid == file.uid) {
            currentIndex = index;
          }
        });
        this.$refs.previewRef.show(currentIndex);
      }
    },
    beforeRemove(file, fileList) {},
    handleRemove(file, fileList) {
      this.fileList = fileList;
      this.updateValue();
    },
    checkFileSize(file) {
      let fileSize = file.size / 1024 / 1024;
      if (fileSize > this.limitFileSize) {
        this.$message.error(
          `上传${this.fileTypeText}大小不能超过 ${this.limitFileSize}M!`
        );
        return false;
      }
      return true;
    },
    checkFileType(file) {
      let fileType = file.type;
      if (this.accept == "*") {
        if (this.listType == "text") {
          return true;
        } else {
          // picture picture-card
          if (!fileType.includes("image")) {
            this.$message.error(`上传图片只能是 JPG、JPEG、PNG 格式!`);
            return false;
          }
          return true;
        }
      } else {
        if (!this.accept.includes(fileType)) {
          this.$message.error(`上传图片只能是${this.accept}格式!`);
          return false;
        }
        return true;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.hide {
  ::v-deep .el-upload--picture-card {
    display: none;
  }
}
</style>
