const { BABEL_ENV } = process.env;
const { argv } = process;
const path = require("path");
const CompressionPlugin = require("compression-webpack-plugin");

function resolve(dir) {
  return path.join(__dirname, dir);
}

const name = argv[argv.length - 1];

module.exports = {
  css: {
    loaderOptions: {
      // 给 sass-loader 传递选项
      sass: {
        // @/ 是 src/ 的别名
        // 所以这里假设你有 `src/variables.sass` 这个文件
        // 注意：在 sass-loader v8 中，这个选项名是 "prependData"
        // additionalData:
        //   `@import "@/styles/variable.scss";
        //     @import "@/styles/mixin.scss;"`,
        additionalData(content, loaderContext) {
          const { resourcePath, rootContext } = loaderContext;
          const relativePath = path.relative(rootContext, resourcePath);
          const filePath = relativePath.replace(/\\/g, "/");
          if (
            filePath !== "src/styles/variables.scss" &&
            (filePath.indexOf("src/poster") == 0 ||
              filePath.indexOf("src/styles/poster") == 0)
          ) {
            return (
              '@import "~@/styles/variables.scss";@import "~@/styles/mixin.scss";' +
              content
            );
          }
          return content;
        },
      },
      // 默认情况下 `sass` 选项会同时对 `sass` 和 `scss` 语法同时生效
      // 因为 `scss` 语法在内部也是由 sass-loader 处理的
      // 但是在配置 `prependData` 选项的时候
      // `scss` 语法会要求语句结尾必须有分号，`sass` 则要求必须没有分号
      // 在这种情况下，我们可以使用 `scss` 选项，对 `scss` 语法进行单独配置
      // scss: {
      //   prependData: `@import "~@/styles/variable.scss";`
      // },
      // 给 less-loader 传递 Less.js 相关选项
      // less:{
      //   // http://lesscss.org/usage/#less-options-strict-units `Global Variables`
      //   // `primary` is global variables fields name
      //   globalVars: {
      //     primary: '#fff'
      //   }
      // }
    },
  },
  configureWebpack: {
    name: name,
    resolve: {
      extensions: [".ts", ".tsx", ".js", ".json"],
      alias: {
        // "@": resolve("src"),
        "@": path.resolve(__dirname, "src"),
        poster: resolve("src/poster"),
      },
    },
    plugins: [
      new CompressionPlugin({
        test: /\.js$|\.html$|\.css/,
        threshold: 10240,
        // deleteOriginAssets:false
      }),
    ],
    externals: {},
  },
  lintOnSave: true,
  productionSourceMap: false,
  chainWebpack: (config) => {
    //忽略的打包文件
    config.externals({
      vue: "Vue",
      "vue-router": "VueRouter",
      // 'vuex': 'Vuex',
      axios: "axios",
      "element-ui": "ELEMENT",
    });
    const entry = config.entry("app");
    entry.add("babel-polyfill").end();
    entry.add("classlist-polyfill").end();
    entry.add("@/mock").end();

    config.plugin("define").tap((args) => {
      args[0]["process"] = { ...args[0]["process.env"] };
      return args;
    });
  },
  // outputDir: BABEL_ENV ? `${BABEL_ENV}-dist` : "dist",
  outputDir: name != "build" ? `dist-${name}/manage` : "dist",
  devServer: {
    // 端口配置
    port: 1888,
    // 反向代理配置
    proxy: {
      "/upload": {
        target: "https://jindisc.oss-cn-hangzhou.aliyuncs.com/",
      },
      "/api": {
        // target: 'http://localhost',
        // target: 'http://rentphone.frp.shmofine.com',
        // target: 'http://manage.aijikeji.cn',
        // target: 'http://manage.nbwskj666.com',
        // target: 'http://manage.xzzuji.cn',
        // target: 'http://manage.yiguozuwu.cn',
        // target: 'http://192.168.0.60:80', // 本地联调
        target: "https://api.qbclub.club", // 本地联调
        // target: "https://api.jindisc.com", // 本地联调
        // target: "http://192.168.0.44", // hl
        // target: "http://192.168.0.211", //xyh 211
        // target: "http://192.168.0.24", //gc
        // target: "http://192.168.0.61", // 吕梁华,
        // target: 'http://manage.zsj88.cn',
        // target: 'http://manage.yiguozuwu.cn',
        ws: true,
        changeOrigin: true,
        secure: false,
        pathRewrite: (path) => {
          // console.log("path: ", path);
          let res = path.replace(/^\/api/, "");
          // console.log("replace path: ", res);
          return res;
        },
        // pathRewrite: {
        //   // '^/api': '/api'
        //   "^/api": "/",
        // },
      },
    },
    client: {
      overlay: false,
    },
  },
};
