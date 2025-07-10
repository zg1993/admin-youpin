<template>
  <div class="rect-control">
    <el-collapse v-model="activeNames">
      <el-collapse-item name="link">
        <template #title>
          <div class="header">交互</div>
        </template>
        <setting-content>
          <setting-item label="跳转地址">
            <div style="display: flex;flex-direction: column;">
              <el-checkbox v-model="isLink">是否跳转</el-checkbox>
              <input v-model.number="linkUrl" :placeholder="wState.interaction.linkPlaceholder" :disabled="!isLink">
            </div>
          </setting-item>
            <setting-item label="携带参数">
                <div style="display: flex;flex-direction: column;">
                    <el-select
                            v-model="params"
                            multiple
                            value-key="id"
                            :disabled="!isLink"
                            size="mini"
                            popper-class="selectItem"
                            collapse-tags
                            placeholder="请选择">
                        <el-option
                                v-for="item in posterItems"
                                v-if="item.wState?.enCheck"
                                :key="item.id"
                                :label="item.id"
                                :value="item">
                            <span style="float: left">{{ item.id }}</span>
                            <el-checkbox v-model="item.wState.isCheck" @click.stop="" style="float: right; color: #8492a6; font-size: 13px" >验证</el-checkbox>
                        </el-option>
                    </el-select>
                </div>
            </setting-item>
        </setting-content>
      </el-collapse-item>
      <el-collapse-item name="borderAndBackground">
        <template #title>
          <div class="header">边框和背景</div>
        </template>
        <setting-content>
          <setting-item label="背景颜色">
            <el-color-picker v-model="inBackgroundColor" size="small" />
          </setting-item>
          <setting-item label="边框颜色、宽度">
            <el-color-picker v-model="inBorderColor" size="small" />
            <input v-model.number="inBorderWidth" type="number">
          </setting-item>
          <setting-item label="边框样式">
            <radio-group v-model="inBorderStyle" :list="borderStyleList" />
          </setting-item>
          <setting-item label="左上角弧度">
            <el-slider
              v-model="inBorderTopLeftRadius"
              style="width:100%"
              @input="borderRadiusInput('tl')"
              @change="borderRadiusChange"
            />
          </setting-item>
          <setting-item label="右上角弧度">
            <el-slider
              v-model="inBorderTopRightRadius"
              style="width:100%"
              @input="borderRadiusInput('tr')"
              @change="borderRadiusChange"
            />
          </setting-item>
          <setting-item label="左下角弧度">
            <el-slider
              v-model="inBorderBottomLeftRadius"
              style="width:100%"
              @input="borderRadiusInput('bl')"
              @change="borderRadiusChange"
            />
          </setting-item>
          <setting-item label="右下角弧度">
            <el-slider
              v-model="inBorderBottomRightRadius"
              style="width:100%"
              @input="borderRadiusInput('br')"
              @change="borderRadiusChange"
            />
          </setting-item>
        </setting-content>
      </el-collapse-item>
      <el-collapse-item name="position">
        <template #title>
          <div class="header">
            位置
          </div>
        </template>
        <position-control :drag-info="dragInfo" />
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import { commonMixin } from './common/mixins';
import Index from "../../index";
import {mapState,mapActions} from "../../poster.vuex";

export default {
    components: {Index},
    mixins: [commonMixin],
  data() {
    return {
      activeNames: ['position', 'borderAndBackground'],
      borderStyleList: [
        { label: '实线', value: 'solid' },
        { label: '虚线', value: 'dashed' },
        { label: '双线', value: 'double ' },
        { label: '点线', value: 'dotted ' }
      ],
      borderRadiusInit: {}
    }
  },
  computed: {
      ...mapState([
          'posterItems',
          'activeItems',
      ]),
    inBorderColor: {
      get() {
        return this.style.borderColor
      },
      set(val) {
        this.updateStyle('borderColor', val)
      }
    },
    inBorderWidth: {
      get() {
        return parseInt(this.style.borderWidth)
      },
      set(val) {
        this.updateStyle('borderWidth', val + 'px')
      }
    },
    inBorderStyle: {
      get() {
        return this.style.borderStyle
      },
      set(val) {
        this.updateStyle('borderStyle', val)
      }
    },
    inBackgroundColor: {
      get() {
        return this.style.backgroundColor
      },
      set(val) {
        this.updateStyle('backgroundColor', val)
      }
    },
    inBorderTopLeftRadius: {
      get() {
        return parseInt(this.style.borderTopLeftRadius)
      },
      set(val) {
        this.updateStyle('borderTopLeftRadius', val + '%', false /** no pushHistory */)
      }
    },
    inBorderTopRightRadius: {
      get() {
        return parseInt(this.style.borderTopRightRadius)
      },
      set(val) {
        this.updateStyle(
          'borderTopRightRadius',
          val + '%',
          false /** no pushHistory */
        )
      }
    },
    inBorderBottomLeftRadius: {
      get() {
        return parseInt(this.style.borderBottomLeftRadius)
      },
      set(val) {
        this.updateStyle(
          'borderBottomLeftRadius',
          val + '%',
          false /** no pushHistory */
        )
      }
    },
    inBorderBottomRightRadius: {
      get() {
        return parseInt(this.style.borderBottomRightRadius)
      },
      set(val) {
        this.updateStyle(
          'borderBottomRightRadius',
          val + '%',
          false /** no pushHistory */
        )
      }
    },
      isLink: {
          get() {
              return this.wState.interaction.isLink
          },
          set(val) {
              console.log(val)
              this.updateWidgetState({
                  keyPath: 'interaction.isLink',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      linkUrl: {
          get() {
              return this.wState.interaction.linkUrl
          },
          set(val) {
              console.log(val)
              this.updateWidgetState({
                  keyPath: 'interaction.linkUrl',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      params: {
          get() {
              return this.wState.interaction.params
          },
          set(val) {
              console.log(val)
              this.updateWidgetState({
                  keyPath: 'interaction.params',
                  value: val,
                  widgetId: this.item.id
              })
          }
      }
  },
  mounted() {
    console.log(this.item,this.posterItems)
  },
  methods: {
      ...mapActions(['updateWidgetState']),
    borderRadiusInput(flag) {
      // el-slider初始化时会派发input事件
      // 所以在初始化时候忽略该事件
      // 防止往撤销的历史栈里添加数据
      if (!this.borderRadiusInit[flag]) {
        this.borderRadiusInit[flag] = true
        return
      }
      if (!this.borderRadiusDragging) {
        this.borderRadiusDragging = true
        this.pushHistory()
      }
    },
    borderRadiusChange() {
      this.borderRadiusDragging = false
    }
  }
}
</script>
<style lang="scss" scoped>
.rect-control {
  width: 100%;
  .header {
    box-sizing: border-box;
    padding: 0 20px;
    /* border-style: dashed; */
  }
}

</style>
<style lang="css" scoped>
  ::v-deep .el-select-dropdown__item {
    padding-right: 0px !important;
  }
</style>
