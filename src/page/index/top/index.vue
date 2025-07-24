<template>
  <div class="avue-top">
    <div class="top-bar__left">
      <div
        class="avue-breadcrumb"
        :class="[{ 'avue-breadcrumb--active': isCollapse }]"
        v-if="showCollapse"
      >
        <i class="icon-navicon" @click="setCollapse"></i>
      </div>
    </div>
    <div class="top-bar__title">
      <div class="top-bar__item top-bar__item--show" v-if="showMenu">
        <top-menu></top-menu>
      </div>
      <span class="top-bar__item" v-if="showSearch">
        <top-search></top-search>
      </span>
    </div>
    <div class="top-bar__right">
      <div class="gotoworkswitch" v-if="is_auditor">
        <el-switch
          v-model="valuework"
          @change="handleSetWork"
          active-text="上班"
          inactive-text="下班"
        >
        </el-switch>
      </div>
      <el-tooltip
        v-if="showColor"
        effect="dark"
        :content="$t('navbar.color')"
        placement="bottom"
      >
        <div class="top-bar__item">
          <top-color></top-color>
        </div>
      </el-tooltip>
      <el-tooltip
        v-if="showDebug"
        effect="dark"
        :content="logsFlag ? $t('navbar.bug') : logsLen + $t('navbar.bugs')"
        placement="bottom"
      >
        <div class="top-bar__item">
          <top-logs></top-logs>
        </div>
      </el-tooltip>
      <el-tooltip
        v-if="showLock"
        effect="dark"
        :content="$t('navbar.lock')"
        placement="bottom"
      >
        <div class="top-bar__item">
          <top-lock></top-lock>
        </div>
      </el-tooltip>
      <el-tooltip
        v-if="showTheme"
        effect="dark"
        :content="$t('navbar.theme')"
        placement="bottom"
      >
        <div class="top-bar__item top-bar__item--show">
          <top-theme></top-theme>
        </div>
      </el-tooltip>
      <!--      <el-tooltip effect="dark"-->
      <!--                  :content="$t('navbar.language')"-->
      <!--                  placement="bottom">-->
      <!--        <div class="top-bar__item top-bar__item&#45;&#45;show">-->
      <!--          <top-lang></top-lang>-->
      <!--        </div>-->
      <!--      </el-tooltip>-->
      <el-tooltip
        v-if="showFullScren"
        effect="dark"
        :content="
          isFullScren ? $t('navbar.screenfullF') : $t('navbar.screenfull')
        "
        placement="bottom"
      >
        <div class="top-bar__item">
          <i
            :class="isFullScren ? 'icon-tuichuquanping' : 'icon-quanping'"
            @click="handleScreen"
          ></i>
        </div>
      </el-tooltip>
      <!-- <notify-bell></notify-bell> -->

      <img class="top-bar__img" :src="userInfo.avatar" />
      <el-dropdown>
        <span class="el-dropdown-link">
          {{ userInfo.userName }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item>
            <router-link to="/">{{ $t("navbar.dashboard") }}</router-link>
          </el-dropdown-item>
          <el-dropdown-item>
            <router-link to="/info/index">{{
              $t("navbar.userinfo")
            }}</router-link>
          </el-dropdown-item>
          <el-dropdown-item>
            <router-link :to="{ path: '/info/modifyPwd' }">{{
              $t("navbar.modifyPassword")
            }}</router-link>
          </el-dropdown-item>
          <el-dropdown-item @click.native="logout" divided>{{
            $t("navbar.logOut")
          }}</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex";
import { fullscreenToggel, listenfullscreen } from "@/util/util";
import topLock from "./top-lock";
import topMenu from "./top-menu";
import topSearch from "./top-search";
import topTheme from "./top-theme";
import topLogs from "./top-logs";
import topColor from "./top-color";
// import topLang from "./top-lang";
import { updatework, getUser } from "@/api/system/user";
import { getLastOrderExamine } from "@/api/order/ordermessage";
import notifyBell from "./modules/notifyBell.vue";
let timer = null;
export default {
  components: {
    topLock,
    topMenu,
    topSearch,
    topTheme,
    topLogs,
    topColor,
    notifyBell,
    // topLang,
  },
  name: "topOperator",
  data() {
    return {
      valuework: false,
      is_auditor: false,
    };
  },
  filters: {},
  mounted() {
    listenfullscreen(this.setScreen);
  },
  computed: {
    ...mapState({
      showDebug: (state) => state.common.showDebug,
      showTheme: (state) => state.common.showTheme,
      showLock: (state) => state.common.showLock,
      showFullScren: (state) => state.common.showFullScren,
      showCollapse: (state) => state.common.showCollapse,
      showSearch: (state) => state.common.showSearch,
      showMenu: (state) => state.common.showMenu,
      showColor: (state) => state.common.showColor,
    }),
    ...mapGetters([
      "userInfo",
      "isFullScren",
      "tagWel",
      "tagList",
      "isCollapse",
      "tag",
      "logsLen",
      "logsFlag",
    ]),
  },
  created() {
    this.$nextTick(() => {
      this.getuserWork();
    });
  },
  beforeDestroy() {
    // console.log("top destroyed");
    if (timer) {
      clearInterval(timer);
    }
  },
  methods: {
    playNotice(id) {
      try {
        if (this.audio) {
          this.audio.play();
        } else {
          const audioSrc = require("@/assets/mp3/notice.mp3");
          this.audio = new Audio(audioSrc);
          this.audio.play();
        }
      } catch (err) {
        //报错,删除记录,继续播报
        console.info(err);
        let OrderMessage =
          JSON.parse(localStorage.getItem("OrderMessage")) || [];
        OrderMessage = OrderMessage.filter((item) => item !== id);
        localStorage.setItem("OrderMessage", JSON.stringify([...OrderMessage]));
      }
    },
    // 上下班状态 0下班 1上班 默认0 workStatus
    handleSetWork(e) {
      updatework({
        workStatus: this.valuework == true ? 1 : 0,
        id: this.userInfo.userId,
      }).then((res) => {
        this.$message({
          message: res.data.msg,
          type: "success",
        });
      });
    },
    //获取审核订单消息
    getLastOrderExamine() {
      getLastOrderExamine({
        userId: this.userInfo.userId, //这个需要换一下
      }).then((res) => {
        if (res.data.code == 200 && res.data.data.id) {
          let OrderMessage =
            JSON.parse(localStorage.getItem("OrderMessage")) || [];
          if (!OrderMessage.includes(res.data.data.id)) {
            //新订单
            localStorage.setItem(
              "OrderMessage",
              JSON.stringify([...OrderMessage, res.data.data.id])
            );
            this.playNotice(res.data.data.id); //语言通知
          } else {
            // console.info("无新订单");
          }
          //新订单来了通知
        }
      });
    },
    //获取上班状态
    getuserWork() {
      getUser(this.userInfo.userId).then((res) => {
        if (res.data.code == 200) {
          //只有审核人员才获取消息  这块赶时间，后面会回来优化
          if (
            res.data.data.roleName.indexOf("客服") != -1 ||
            res.data.data.roleName.indexOf("审核") != -1 ||
            res.data.data.roleId == "1605577471302348802"
          ) {
            //这块后期要改成 websocket
            this.is_auditor = true;
            this.valuework = res.data.data.workStatus == 1 ? true : false;
            // 0610 websocket推送
            // timer = setInterval(() => {
            //   this.getLastOrderExamine();
            // }, 20000);
          }
        }
      });
    },
    handleScreen() {
      fullscreenToggel();
    },
    setCollapse() {
      this.$store.commit("SET_COLLAPSE");
    },
    setScreen() {
      this.$store.commit("SET_FULLSCREN");
    },
    logout() {
      this.$confirm(this.$t("logoutTip"), this.$t("tip"), {
        confirmButtonText: this.$t("submitText"),
        cancelButtonText: this.$t("cancelText"),
        type: "warning",
      }).then(() => {
        // 断开websocket
        this.$websocket.close();
        this.$store.dispatch("clearDataDict");
        this.$store.dispatch("FedLogOut").then(() => {
          this.$router.push({ path: "/login" });
        });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.gotoworkswitch {
  width: 100px;
  margin-right: 60px;
}
</style>
