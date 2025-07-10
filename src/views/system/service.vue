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
          <div style="width: 1000px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="客服联系电话：" prop="mobile">
                  <el-input v-model="sales.mobile"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item label="微信二维码图片：" prop="fileUrl">
              <el-upload
                action="/api/blade-resource/oss/endpoint/put-file"
                list-type="picture-card"
                :class="{ hide: sales.fileUrl.length > 0 }"
                :limit="1"
                :headers="headers"
                :file-list="fileUrl"
                :on-preview="(file) => handlePictureCardPreview(file)"
                :on-success="(res, file) => onSuccessPhoto(res, file)"
                :on-remove="(file, fileList) => handleRemove(file, fileList)"
              >
                <i class="el-icon-plus" v-if="sales.fileUrl.length == 0"></i>
              </el-upload>
              <el-dialog :visible.sync="images.isShow">
                <img width="100%" :src="images.url" alt="" />
              </el-dialog>
            </el-form-item>
          </div>
          <el-button
            type="primary"
            @click="handleService"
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
import { saveService, getService } from "@/api/system/service";
export default {
  data() {
    return {
      sales: {
        mobile: "",
        fileUrl: [],
      },
      rules: {
        mobile: [
          { required: true, message: "请输入客服联系电话", trigger: "blur" },
        ],
        fileUrl: [
          {
            required: true,
            validator: this.fileMustUpload,
            trigger: "change",
          },
        ],
      },
      fileUrl: [],
      images: {
        isShow: false,
        url: "",
      },
    };
  },
  computed: {
    headers() {
      return headers();
    },
  },
  mounted() {
    this.fetchService();
  },
  methods: {
    handlePictureCardPreview(file) {
      this.images.url = file.url;
      this.images.isShow = true;
    },
    onSuccessPhoto(res) {
      this.sales.fileUrl.push(res.data.name);
    },
    handleRemove(file, fileList) {
      this.sales.fileUrl = this.sales.fileUrl.filter((item) => {
        console.log(item, file, fileList);
        return item != (file.response ? file.response.data.name : file.name);
      });
    },
    fileMustUpload(rule, value, callback) {
      if (!this.sales.fileUrl.length) {
        // 未上传文件
        callback("请上传微信二维码图片");
      }
      callback(); //不要忘记写这个callback
    },
    handleService() {
      this.$refs.forms.validate((valid) => {
        if (valid) {
          let data = JSON.parse(JSON.stringify(this.sales));
          data.fileUrl = data.fileUrl.join(",");
          saveService(data).then(() => {
            this.$message({
              type: "success",
              message: "操作成功!",
            });
          });
        }
      });
    },
    fetchService() {
      getService().then((res) => {
        this.sales.mobile = res.data.data.mobile;
        this.sales.fileUrl = res.data.data.fileUrl.split(",");
        this.fileUrl = [];
        for (const photo of this.sales.fileUrl) {
          this.fileUrl.push({
            name: photo,
            url: this.$store.state.common.cloudDomain + photo,
          });
        }
        console.log(this.sales, "this.sales");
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
