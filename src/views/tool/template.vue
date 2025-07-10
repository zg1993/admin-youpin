<template>
  <div style="width: 100%;height: 100%">
    <el-card class="box-card" style="margin-left: 10px;margin-right: 10px;height: 100%;">
      <div style="width: 100%;height: 100%;display: flex;">
        <div style="width: 50%;padding-top: 40px;padding-left: 10px;margin-right: 20px">
          <avue-form ref="form" v-model="form" :option="option" @submit="handleSubmit">
            <template slot-scope="{size}" slot="menuForm">
              <el-button type="primary"
                         :size="size"
                         @click="$refs.form.submit()">提交并预览</el-button>
            </template>
          </avue-form>
          <div style="font-size: 12px">
            1 不限制图片的分辨率<br>
            2 登录背景框距离图片顶部高度固定为图片长度的52%
            比如图片高960 则登录背景框距离图片顶部 960*0.52 = 499.2<br>
            3 为了上传的图片自适应所有分辨率而不变形，图片宽度屏幕宽度一样，高度自适应，且图片位于屏幕中间
            必须设置屏幕背景颜色，颜色尽量和屏幕颜色一致，这样如果图片的高度不够充满屏幕，背景颜色自动填充
          </div>
        </div>
        <div style="flex: 1;height: 100%">
          <iframe ref="iframe" style="height:844px;width: 390px;" :src="getSrc"></iframe>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import {update,getDetail} from "@/api/channel/channel";

export default {
  components: {},
  name: "",
  data() {
    return {
      id: 0,
      time: 0,
      chanelCode:null,
      option:{
        submitBtn:false,
        emptyBtn:false,
        labelWidth:100,
        column: [
          {
            label: '页面背景颜色',
            span: 24,
            prop: 'bgColor',
            rules: [{
              required: true,
              message: "请输入背景颜色",
              trigger: "blur"
            }]
          }, {
            label: '按钮背景颜色',
            span: 24,
            prop: 'btBgColor',
            rules: [{
              required: true,
              message: "请输入按钮背景颜色",
              trigger: "blur"
            }]
          }, {
            label: '按钮文字颜色',
            span: 24,
            prop: 'btColor',
            rules: [{
              required: true,
              message: "请输入按钮文字颜色",
              trigger: "blur"
            }]
          }, {
            label: '背景图片',
            prop: 'bgimage',
            span: 24,
            type: 'upload',
            listType: 'picture-img',
            propsHttp: {
              home: this.$store.state.common.cloudDomain,
              res: "data",
              url: 'name',
              name: 'originalName'
            },
            action: '/api/blade-resource/oss/endpoint/put-file',
            rules: [{
              required: true,
              message: "请上传背景图片",
              trigger: "blur"
            }]
          },
        ]
      },
      form: {
        id:null,
        bgColor: "#4081f6",
        btBgColor: "#4081f6",
        btColor: "#fff",
        bgimage: null
      }
    }
  },
  computed: {
    getSrc() {
      let geturl = window.location.href
      let getqyinfo = geturl.split('?')[1]
      let getqys = new URLSearchParams( getqyinfo)
      const entries = getqys.entries();
      const obj = Object.fromEntries(entries);
      this.chanelCode = obj.chanelCode
      this.form.id = Number.parseInt(obj.id)
      let url = (window.location.host+"").replace("manage","api")+"/api/login/h5?channelCode=" + this.chanelCode + "&time=" + this.time;
      console.log("url",url)
      return "https://"+url;
    },
  },
  mounted() {
    this.detail();
    // window.location.href="/api/login/h5?channelCode="+this.getQueryString("chanelCode");
    console.log(this.$refs.iframe.src)
  },
  methods: {
    detail(){
      getDetail(this.form.id).then(res => {
        this.form = res.data.data;
      });
    },
    handleSubmit(form, done) {
      this.rowUpdate(form,done)
    },
    rowUpdate(form,done) {
      form.channelHtml = "/api/login/h5?channelCode="+this.chanelCode
      update(form).then(() => {
        done();
        this.prview()
        this.$message({
          type: "success",
          message: "保存成功!"
        });
      }, error => {
        window.console.log(error);
      });
    },
    prview() {
      this.time = new Date().getTime()
    },
    getQueryString(name) {
      console.log(window.location)
      var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
      var r = window.location.search.substr(1).match(reg);
      if (r != null) return unescape(r[2]);
      return null;
    }
  },
}
</script>

<style scoped>

</style>
