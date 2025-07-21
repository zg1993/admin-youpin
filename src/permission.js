/**
 * 全站权限配置
 *
 */
import { CODE_LIST } from "@/store/modules/mutationsType";
import router from "./router/router";
import store from "./store";
import { validatenull } from "@/util/validate";
import { getToken } from "@/util/auth";
import NProgress from "nprogress"; // progress bar
import "nprogress/nprogress.css"; // progress bar style
// import websocket from "./utils/websocket";
import { preloadAudio } from "./utils/audio";

NProgress.configure({ showSpinner: false });
const lockPage = store.getters.website.lockPage; //锁屏页
router.beforeEach(async (to, from, next) => {
  const meta = to.meta || {};
  const isMenu = meta.menu === undefined ? to.query.menu : meta.menu;
  store.commit("SET_IS_MENU", isMenu === undefined);
  // console.log("1beforeEach",to.query.name)
  // console.log("1beforeEach",to.name)
  // console.log("1beforeEach",meta.isTab)
  if (getToken()) {
    // console.log(to)
    // console.log("2beforeEach",to.query.name)
    // console.log("2beforeEach",to.name)
    // console.log("2beforeEach",meta.isTab)
    if (store.getters.isLock && to.path !== lockPage) {
      //如果系统激活锁屏，全部跳转到锁屏页
      next({ path: lockPage });
    } else if (to.path === "/login") {
      //如果登录成功访问登录页跳转到主页
      next({ path: "/" });
    } else {
      //如果用户信息为空则获取用户信息，获取用户信息失败，跳转到登录页
      if (store.getters.token.length === 0) {
        store.dispatch("FedLogOut").then(() => {
          next({ path: "/login" });
        });
      } else {
        //刷新页面重连 和重login页面进入建立websocket 连接
        if (from.path == "/login" || !from.name) {
          await preloadAudio();
          // websocket.connect();
        }
        // 常用数据字典相关逻辑
        // 如果是F5刷新页面，则重新更新部分数据字典（通过用户操作会变动）
        if (!from.name) {
          // await Promise.all[store.dispatch("getChannelListCommit"), store.dispatch("getCommonDictCommit")];
          await store.dispatch("getChannelListCommit");
        }
        if (!Object.keys(store.getters.channelList).length) {
          store.dispatch("getChannelListCommit");
        }
        if (Object.keys(store.getters.commonDict).length != CODE_LIST.length) {
          // 清除localstorage永久缓存（0521，之后可以删除）
          store.dispatch("clearLocalStorage");
          await store.dispatch("getCommonDictCommit");
        }
        const value = to.query.src || to.fullPath;
        let label = to.query.name || to.name;
        const meta = to.meta || router.$avueRouter.meta || {};
        const i18n = to.query.i18n;
        if (value.indexOf("edit") != -1) {
          label = label.replace("新增", "编辑");
        }
        // console.log(to)
        // console.log("3beforeEach",to.query.name)
        // console.log("3beforeEach",to.name)
        // console.log("3beforeEach",meta.isTab,value,label)
        if (
          meta.isTab !== false &&
          !validatenull(value) &&
          !validatenull(label)
        ) {
          // console.log("4beforeEach",meta.isTab,value,label)
          store.commit("ADD_TAG", {
            label: label,
            value: value,
            params: to.params,
            query: to.query,
            meta: (() => {
              if (!i18n) {
                return meta;
              }
              return {
                i18n: i18n,
              };
            })(),
            group: router.$avueRouter.group || [],
          });
        }
        next();
      }
    }
  } else {
    //判断是否需要认证，没有登录访问去登录页
    if (meta.isAuth === false) {
      next();
    } else {
      next("/login");
    }
  }
});

router.afterEach((to, from) => {
  NProgress.done();
  let title = store.getters.tag.label;
  let i18n = store.getters.tag.meta.i18n;
  title = router.$avueRouter.generateTitle(title, i18n);
  //根据当前的标签也获取label的值动态设置浏览器标题
  router.$avueRouter.setTitle(title, to);
});
