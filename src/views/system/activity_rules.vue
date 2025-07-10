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
                <el-form-item label="新人礼包活动规则内容：" prop="richText">
                  <WangEditor
                    v-model="sales.richText"
                    :content="content"
                    :height="500"
                  />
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
//这个里面的后面可以慢慢弃用，整合到 activity_config 里面去了。
import { headers } from "../../util/auth";
import { saveNotice, getNotice } from "@/api/system/notice";
import WangEditor from "../../components/wang-editor/index.vue";

import { getRichText, updateRichText } from "@/api/system/dataDict";
export default {
  components: {
    WangEditor,
  },
  data() {
    return {
      sales: {
        richText: "",
      },
      content: "",
      rules: {
        richText: [
          {
            required: true,
            validator: this.editorText,
            trigger: "change",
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
  },
  methods: {
    editorText(rule, value, callback) {
      if (!this.sales.richText) {
        callback("请输入协议内容");
      }
      callback();
    },
    handleNotice() {
      this.$refs.forms.validate((valid) => {
        if (valid) {
          let data = JSON.parse(JSON.stringify(this.sales));
          data.richText = encodeURIComponent(data.richText);
          updateRichText({
            code: "activity_rules",
            keyValue: 1, //dickey
            remark: data.richText,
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
        code: "activity_rules",
        keyValue: 1, //dickey
      }).then((res) => {
        console.log(res, "res");
        this.content = this.sales.richText = res.data.data.remark;
        // console.log(this.sales, "this.sales");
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
