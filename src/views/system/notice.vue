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
            <el-form-item label="图片：" prop="fileUrl">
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

            <el-row>
              <el-col :span="24">
                <el-form-item label="通知内容：" prop="richText">
                  <WangEditor v-model="sales.richText" :content="content" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="通知展示次数：" prop="num">
                  <el-input-number
                    v-model="sales.num"
                    :min="1"
                    :max="100"
                    @change="handleChange"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否展示：" prop="status">
                  <el-switch
                    v-model="sales.status"
                    :active-value="2"
                    :inactive-value="1"
                  >
                  </el-switch>
                </el-form-item>
              </el-col>
            </el-row>
          </div>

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
import { saveNotice, getNotice } from "@/api/system/notice";
import WangEditor from "../../components/wang-editor/index.vue";
export default {
  components: {
    WangEditor,
  },
  data() {
    return {
      sales: {
        num: 0,
        fileUrl: [],
        richText: "",
        status: 1, //1关闭 2开启
      },
      content: "",
      rules: {
        num: [
          { required: true, message: "请输入通知展示次数", trigger: "blur" },
        ],
        richText: [
          {
            required: true,
            validator: this.editorText,
            trigger: "change",
          },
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
        callback("请上传图片");
      }
      callback();
    },
    editorText(rule, value, callback) {
      if (!this.sales.richText) {
        callback("请输入通知内容");
      }
      callback();
    },
    handleNotice() {
      this.$refs.forms.validate((valid) => {
        if (valid) {
          let data = JSON.parse(JSON.stringify(this.sales));
          data.fileUrl = data.fileUrl.join(",");
          data.num = Number(data.num);
          data.richText = encodeURIComponent(data.richText);
          saveNotice(data).then(() => {
            this.$message({
              type: "success",
              message: "操作成功!",
            });
          });
        }
      });
    },
    fetchService() {
      getNotice().then((res) => {
        this.sales.num = Number(res.data.data.num);
        this.content = this.sales.richText = res.data.data.richText;
        this.sales.fileUrl = res.data.data.fileUrl.split(",");
        this.sales.status = res.data.data.status;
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
