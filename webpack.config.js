const VueLoaderPlugin = require("vue-loader/lib/plugin");

const path = require("path");

// console.log("-----process: ", process.env);
// console.log("process NODE_ENV: ", process.env?.NODE_ENV);

module.exports = {
  mode: process.env.NODE_ENV == "development" ? "development" : "production",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "[name].[contenthash:8].js",
    chunkFilename: "[name].[contenthash:8].chunk.js",
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: "vue-loader",
      },
      // 其他规则...
    ],
  },
  plugins: [new VueLoaderPlugin()],
};
