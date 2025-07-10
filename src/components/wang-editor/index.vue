<template>
  <div>
    <div ref="editor" style="text-align: left"></div>
  </div>
</template>

<script>
import E from "wangeditor";

export default {
  name: "WangEditor",
  data() {
    return {
      editor: null, // WangEditor 实例
    };
  },
  props: {
    content: {
      type: String,
      default: "",
    },
    height: {
      type: Number,
      default: 300,
    },
  },
  watch: {
    // 当父组件传入的 content 变化时，更新编辑器内容
    content(newContent) {
      if (this.editor && newContent !== this.editor.txt.html()) {
        this.editor.txt.html(newContent);
      }
    },
  },
  mounted() {
    // 初始化 WangEditor
    this.editor = new E(this.$refs.editor);
    this.editor.config.onchange = () => {
      // 编辑器内容变化时，触发 input 事件传递给父组件
      this.$emit("input", this.editor.txt.html());
    };
    this.editor.config.height = this.height;
    // 配置菜单和其他设置
    this.editor.config.menus = [
      "head", // 标题
      "bold", // 粗体
      "fontSize", // 字号
      "italic", // 斜体
      "foreColor", // 文字颜色
      "backColor", // 背景颜色
      "justify", // 对齐方式
      "lineHeight", // 行高
      "underline", // 下划线
      "strikeThrough", // 删除线
      // "image", // 图片
      "link", // 链接
      "list", // 列表
      "undo", // 撤销
      "redo", // 重做
    ];
    this.editor.config.zIndex = 1000;
    this.editor.config.colors.push("#FF0000");
    this.editor.config.colors.push("#FFA500");
    this.editor.config.colors.push("green");
    this.editor.config.colors.push("yellow");
    // 创建编辑器
    this.editor.create();
    // 设置初始内容
    if (this.content) {
      this.editor.txt.html(this.content);
    }
  },
  beforeDestroy() {
    // 销毁编辑器实例，释放资源
    if (this.editor) {
      this.editor.destroy();
    }
  },
};
</script>

<style scoped>
/* 可以根据需要调整编辑器样式 */
</style>
