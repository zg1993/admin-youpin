import Layout from "@/page/index/";

export default [
  {
    path: "/wel",
    component: Layout,
    redirect: "/wel/index",
    children: [
      {
        path: "index",
        name: "首页",
        meta: {
          i18n: "dashboard",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/wel/index"),
      },
    ],
  },
  {
    path: "/client",
    component: Layout,
    redirect: "/client/client",
    // name: "用户列表",
    children: [
      {
        path: "client",
        name: "用户列表",
        meta: {
          i18n: "dashboard",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/client/client.vue"),
      },
    ],
  },
  {
    path: "/test",
    component: Layout,
    redirect: "/test/index",
    children: [
      {
        path: "index",
        name: "测试页",
        meta: {
          i18n: "test",
        },
        component: () =>
          import(
            /* webpackChunkName: "views" */ "@/views/audit/approvalList.vue"
          ),
        // component: () =>
        // import(/* webpackChunkName: "views" */ "@/views/system/menu.vue"),
      },
    ],
  },
  {
    path: "/info",
    component: Layout,
    redirect: "/info/index",
    children: [
      {
        path: "index",
        name: "个人信息",
        meta: {
          i18n: "info",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/user/info"),
      },
      {
        path: "modifyPwd",
        name: "修改密码",
        meta: {
          i18n: "modifyPwd",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/user/modifyPwd.vue"),
      },
    ],
  },
];
