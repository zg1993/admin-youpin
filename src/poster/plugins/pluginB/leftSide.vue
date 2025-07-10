<template>
  <div class="add-form-widget">
    <el-button class="add-text" size="mini" type="plain" @click="add('input')">输入框</el-button>
<!--    <el-button class="add-text" size="small" type="plain" @click="add('checkBox')" >选中框</el-button>-->
  </div>
</template>

<script>
import PluginB from './constructor'
export default {
  methods: {
    add(type) {
      this.$pluginHelpers.addWidget(new PluginB({type:type}))
    }
  }
}
</script>

<style>
.add-form-widget {
  width: 100%;
  box-sizing: border-box;
  padding: 0px 10px;
  .presupposition-item {
    padding: 12px 0 !important;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
    cursor: pointer;
    &:hover {
      color: $colorTheme !important;
    }
  }
  .add-text {
    margin-left: 0px !important;
    width: 100%;
    margin-top: 10px;
  }
}
</style>
