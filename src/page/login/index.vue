<template>
  <div
    style="
      height: 100%;
      display: flex;
      flex-direction: column;
      background: url(http://www.17sucai.com/preview/242158/2015-01-10/%E7%99%BB%E5%BD%95/images/cloud.jpg)
        0 bottom repeat-x #049ec4;
    "
  >
    <div
      style="
        color: white;
        padding-top: 10px;
        padding-left: 10px;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 100;
      "
    >
      {{ getTitle() }}
    </div>
    <div class="login-container" @keyup.enter.native="handleLogin">
      <top-color v-show="false"></top-color>
      <div class="login-weaper animated bounceInDown">
        <div class="login-left">
          <div class="login-time">
            {{ time }}
          </div>
          <img class="img" src="/img/logo.png" alt="" />
          <p class="title">{{ $t("login.info") }}</p>
        </div>
        <div class="login-border">
          <div class="login-main">
            <h4 class="login-title">
              {{ website.title }}
              <top-lang></top-lang>
            </h4>
            <el-tabs>
              <el-tab-pane label="账号登录">
                <userLogin></userLogin>
              </el-tab-pane>
              <!-- <el-tab-pane label="手机登录" style="height: 309px">
                <codeLogin ></codeLogin>
              </el-tab-pane> -->
            </el-tabs>
          </div>
        </div>
      </div>
    </div>
    <div
      style="
        width: 100%;
        text-align: center;
        padding-bottom: 20px;
        font-size: 14px;
        color: white;
        background-color: #049ec4;
      "
    >
      <div>Copyright 2022-2023 {{ company }} 版权所有</div>
      <a
        href="https://beian.miit.gov.cn/#/Integrated/index"
        style="color: white"
        >{{ beian }}</a
      >
    </div>
  </div>
</template>
<script>
import userLogin from "./userlogin";
import { mapGetters } from "vuex";
import { dateFormat } from "@/util/date";
import { validatenull } from "@/util/validate";
import topLang from "@/page/index/top/top-lang";
import topColor from "@/page/index/top/top-color";
import { getQueryString, getTopUrl } from "@/util/util";
export default {
  name: "login",
  components: {
    userLogin,
    topLang,
    topColor,
  },
  data() {
    return {
      time: "",
      company: process.env.VUE_APP_COMPANY,
      beian: process.env.VUE_APP_BEIAN,
      activeName: "user",
      socialForm: {
        tenantId: "000000",
        source: "",
        code: "",
        state: "",
      },
    };
  },
  watch: {
    $route() {
      this.handleLogin();
    },
  },
  created() {
    this.handleLogin();
    this.getTime();
  },
  mounted() {
    console.log(process.env);
  },
  computed: {
    ...mapGetters(["website", "tagWel"]),
  },
  props: [],
  methods: {
    getTitle() {
      return process.env.VUE_APP_COMPANY;
    },
    getTime() {
      setInterval(() => {
        this.time = dateFormat(new Date());
      }, 1000);
    },
    handleLogin() {
      const topUrl = getTopUrl();
      const redirectUrl = "/oauth/redirect/";
      this.socialForm.source = getQueryString("source");
      this.socialForm.code = getQueryString("code");
      this.socialForm.state = getQueryString("state");
      if (
        validatenull(this.socialForm.source) &&
        topUrl.includes(redirectUrl)
      ) {
        let source = topUrl.split("?")[0];
        source = source.split(redirectUrl)[1];
        this.socialForm.source = source;
      }
      if (
        !validatenull(this.socialForm.source) &&
        !validatenull(this.socialForm.code) &&
        !validatenull(this.socialForm.state)
      ) {
        const loading = this.$loading({
          lock: true,
          text: "第三方系统登录中,请稍后。。。",
          spinner: "el-icon-loading",
        });
        this.$store
          .dispatch("LoginBySocial", this.socialForm)
          .then(() => {
            window.location.href = topUrl.split(redirectUrl)[0];
            this.$router.push({ path: this.tagWel.value });
            loading.close();
          })
          .catch(() => {
            loading.close();
          });
      }
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/login.scss";
</style>
<style lang="scss" scoped>
::v-deep .el-tabs__content {
  height: 340px !important;
}
::v-deep .el-tabs__nav {
  width: 100%;
}
::v-deep .el-tabs__item {
  width: 50%;
  text-align: center;
}
</style>
