import Layout from "@/page/index/";

/**
 * 这里是自定义页面的路由
 */
export default [
  {
    path: "/goods/tags",
    component: Layout,
    redirect: "/goods/tags/index",
    children: [
      {
        path: "index",
        name: "测试页2",
        meta: {
          keepAlive: true,
          isTab: true,
          isAuth: false,
          parentPath: "/goods/goods",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/util/tags"),
      },
    ],
  },
  {
    path: "/tool/poster",
    component: Layout,
    redirect: "/tool/poster/index",
    children: [
      {
        path: "index",
        name: "模板管理",
        meta: {
          keepAlive: false,
          isTab: true,
          isAuth: false,
          parentPath: "/tool/platform",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/tool/poster"),
      },
    ],
  },
  {
    path: "/tool/template",
    component: Layout,
    redirect: "/tool/template/index",
    children: [
      {
        path: "index",
        name: "模板管理",
        meta: {
          keepAlive: false,
          isTab: true,
          isAuth: false,
          parentPath: "/tool/platform",
        },
        component: () =>
          import(/* webpackChunkName: "views" */ "@/views/tool/template"),
      },
    ],
  },
];
