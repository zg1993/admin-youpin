<template>
  <div>
    <el-form
      ref="forms"
      :model="versioninfo"
      label-width="140px"
      :rules="rules"
      size="small"
    >
      <div>
        <el-card>
          <div style="width: 1000px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="安卓App版本号：" prop="android_version_code">
                  <el-input
                    v-model="versioninfo.android_version_code"
                    placeholder="示例: android/v1.0.6"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="安卓强制更新版本：" prop="default_android_version_code">
                  <el-input
                    v-model="versioninfo.default_android_version_code"
                    placeholder="示例: android/v1.0.6  (用户低于此本版本号，强制更新)"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <!-- 这块后面可以做成上传文件 -->
                <el-form-item label="安卓App下载Url：" prop="android_download_url">
                  <el-input
                    v-model="versioninfo.android_download_url"
                    placeholder="示例: https://app.jindisc.com/download/app/1.0.6.apk"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="IosApp版本号：" prop="ios_version_code">
                  <el-input
                    v-model="versioninfo.ios_version_code"
                    placeholder="示例: ios/v1.0.6"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="ios强制更新版本：" prop="default_ios_version_code">
                  <el-input
                    v-model="versioninfo.default_ios_version_code"
                    placeholder="示例: ios/v1.0.6  (用户低于此本版本号，强制更新)"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <!-- 这块后面可以做成上传文件 -->
                <el-form-item label="IosApp下载Url" prop="ios_download_url">
                  <el-input
                    v-model="versioninfo.ios_download_url"
                    placeholder="示例: https://app.jindisc.com/download/app/1.0.6.ipa"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- <el-form-item label="最新APK包：" prop="fileUrl">
              <el-upload
                action="/api/blade-resource/oss/endpoint/put-file"
                list-type="picture-card"
                :class="{ hide: versioninfo.fileUrl.length > 0 }"
                :limit="1"
                :headers="headers"
                :file-list="fileUrl"
                :on-preview="(file) => handlePictureCardPreview(file)"
                :on-success="(res, file) => onSuccessPhoto(res, file)"
                :on-remove="(file, fileList) => handleRemove(file, fileList)"
              >
                <i class="el-icon-plus" v-if="versioninfo.fileUrl.length == 0"></i>
              </el-upload>
              <el-dialog :visible.sync="images.isShow">
                <img width="100%" :src="images.url" alt="" />
              </el-dialog>
            </el-form-item> -->
          </div>

          <el-alert
            v-for="(item,index) in tismsglist"
            :key="index"
            :title="item"
            type="info">
          </el-alert>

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
import { appVersion, updateVersion } from "@/api/channel/channel";
export default {
  name: "appversion",
  data() {
    return {
      tismsglist:[
        `为了确保所有用户能够获得最佳体验和最新功能，我们已设置了强制更新版本。请根据以下要求进行设置：`,
        `安卓App版本号：当前填写的版本号为 android/v1.0.0。`,
        `安卓强制更新版本：设置为 android/v1.0.1 后，所有低于此版本的安卓用户将被强制要求更新至最新版本。`,
        `安卓App下载URL：请确保提供的下载链接 https://app.jindisc.com/download/app/1.0.6.apk 有效且可访问。`,
        `iOS App版本号：当前填写的版本号为 ios/v1.0.0。`,
        `iOS强制更新版本：设置为 ios/v1.0.1 后，所有低于此版本的iOS用户将被强制要求更新至最新版本。`,
        `iOS App下载URL：请确保提供的下载链接 https://app.jindisc.com/download/app/1.0.6.ipa 有效且可访问。`,
        `请确认以上信息无误后，点击“保存”按钮以应用新的设置。`,
      ],
      versioninfo: {
        android_download_url: "",
        android_version_code: "",
        ios_version_code: "",
        ios_download_url: "",

        // 默认版本号 低于默认版本号，强制更新
        default_android_version_code:"",
        default_ios_version_code:"",

        // fileUrl: [],
      },
      rules: {
        android_version_code: [
          { required: true, message: "请输入安卓版本号", trigger: "blur" },
        ],
        default_android_version_code:[
          { required: true, message: "请输入安卓强制更新版本号", trigger: "blur" },
        ],
        android_download_url: [
          { required: true, message: "请完善安卓App下载Url", trigger: "blur" },
        ],
        ios_version_code: [
          { required: true, message: "请输入Ios版本号", trigger: "blur" },
        ],
        ios_download_url: [
          { required: true, message: "请完善IosApp下载Url", trigger: "blur" },
        ],
        default_ios_version_code:[
          { required: true, message: "请输入Ios强制更新版本号", trigger: "blur" },
        ],

        // fileUrl: [
        //   {
        //     required: true,
        //     validator: this.fileMustUpload,
        //     trigger: "change",
        //   },
        // ],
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
    this.getAppVersion();
  },
  methods: {
    handlePictureCardPreview(file) {
      this.images.url = file.url;
      this.images.isShow = true;
    },
    // onSuccessPhoto(res) {
    //   this.versioninfo.fileUrl.push(res.data.name);
    // },
    // handleRemove(file, fileList) {
    //   this.versioninfo.fileUrl = this.versioninfo.fileUrl.filter((item) => {
    //     console.log(item, file, fileList);
    //     return item != (file.response ? file.response.data.name : file.name);
    //   });
    // },
    // fileMustUpload(rule, value, callback) {
    //   if (!this.versioninfo.fileUrl.length) {
    //     // 未上传文件
    //     callback("请上传最新APK包");
    //   }
    //   callback(); //不要忘记写这个callback
    // },
    //保存
    handleService() {
      this.$refs.forms.validate((valid) => {
        if (valid) {
          let data = JSON.parse(JSON.stringify(this.versioninfo));
          //   data.fileUrl = data.fileUrl.join(",");
          let params = [];
          for (let i in data) {
            params.push({
              key: i,
              value: data[i],
            });
          }
          updateVersion(params).then((res) => {
            if(res.data.code==200){
              this.getAppVersion();
              this.$message.success("修改成功");
            }else{
              this.$message.error(res.data.message);
            }
            
          });
        }
      });
    },
    //获取之前的数据
    getAppVersion() {
      appVersion()
        .then((res) => {
          if (res.data.code == 200) {
            this.versioninfo = res.data.data;
          }
        })
        .catch((err) => {
          console.log(err);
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
