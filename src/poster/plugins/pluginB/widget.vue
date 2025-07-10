<template>
  <div class="plugin-a">
    <input
      class="input"
      v-if="type == 'input'"
      :value="value"
      ref="input"
      readonly="readonly"
      :placeholder="placeholder"
      :style="textStyle"
    />
    <!--    <input type="checkbox"  class="input" v-if="type == 'checkBox'"  v-model="wState.value" :style="textStyle">选择</input>-->
    <div class="input" v-if="type == 'checkBox'">
      <input type="checkbox" id="awesome" />
      <label for="awesome">Awesome!</label>
    </div>
    <portal v-if="isActive" :to="$data.$controlTarget">
      <widget-control :item="item" />
    </portal>
  </div>
</template>

<script>
import PluginB from "./constructor";
import widgetControl from "./widgetControl";
import { pluginWrap } from "../helpers";
export default {
  components: { widgetControl: pluginWrap(widgetControl) },
  mixins: [PluginB.widgetMixin()],
  data() {
    return {};
  },
  computed: {
    type() {
      return this.item.type;
    },
    textStyle() {
      return this.wState.style;
    },
    placeholder() {
      return this.wState.attrs.placeholder;
    },
    placeholderColor() {
      return this.wState.placeholderStyle.color;
      // return "#FF0909"
    },
    placeholderFontSize() {
      return this.wState.placeholderStyle.fontSize;
      // return "#FF0909"
    },
  },
  watch: {
    placeholderColor(newVal) {
      document.body.style.setProperty("--placeholderColor", newVal);
    },
    placeholderFontSize(newVal) {
      document.body.style.setProperty("--placeholderFontSize", newVal + "px");
    },
  },
  mounted() {
    // 解决input颜色问题，动态的值
  },
  methods: {
    executeContextCommand(command) {
      this.$message.success("插件测试命令");
    },
    getMenuList() {
      return [
        {
          label: "接口配置",
          command: "test",
        },
      ];
    },
  },
};
</script>
<style lang="scss" scoped>
.plugin-a {
  width: 100%;
  height: 100%;
  color: #000;
  /* position: relative; */
  /* z-index: 2; */
  display: flex;
  .input {
    flex: 1;
    height: 100%;
    padding: 0;
    box-sizing: border-box;
    ::v-deep input {
      height: 100%;
    }
  }
  button {
    flex: 1;
    height: 100%;
    padding: 0;
    box-sizing: border-box;
  }
}
</style>
<style lang="css" scoped>
:root {
  --placeholderColor: #888;
  --placeholderFontSize: 14px;
  --placeholderFontStyle: "normal";
}
input::-webkit-input-placeholder {
  color: var(--placeholderColor) !important;
  font-size: var(--placeholderFontSize) !important;
  font-style: var(--placeholderFontStyle) !important;
}
/* 隐藏复选框 */
input[type="checkbox"] {
  /*隐藏掉原先实际的 checkbox 框，之所以没用 display:none; 这种简单直接的方式，是因为这种方法会把它从键盘 tab 键切换焦点的队列中完全删除*/
  position: absolute;
  clip: rect(0, 0, 0, 0);
}

/* 模拟复选框 */
/* 未选中时的样式 */
input[type="checkbox"] + label::before {
  content: "\a0"; /*填充内容：不换行空格*/
  display: inline-block;
  vertical-align: 0.2em;
  width: 0.8em;
  height: 0.8em;
  margin-right: 0.2em;
  border-radius: 0.2em;
  border: solid 1px #c6c6c6;
  text-indent: 0.15em;
  line-height: 0.65;
}

/* 选中时的样式 */
input[type="checkbox"]:checked + label::before {
  content: "\2713"; /*对号的 Unicode字符*/
  color: black; /*对号的颜色*/
  background: #5ad8ff; /*对号的背景颜色*/
}
</style>
