<template>
  <div class="text-control">
    <el-collapse v-model="activeNames">
        <el-collapse-item v-if="item.type=='input'" name="placeholder">
            <template #title>
                <div class="header">
                    提示文字样式
                </div>
            </template>
            <setting-content>
                <setting-item label="提示文字">
                    <input v-model="placeholderlabel" size="small" />
                </setting-item>
                <setting-item label="参数名称">
                    <input v-model="placeholderKey" size="small" />
                </setting-item>
                <setting-row>
                    <template #left>
                        <setting-item label="颜色">
                            <el-color-picker v-model="placeholderInColor" size="small" />
                        </setting-item>
                    </template>
                    <template #right>
                        <setting-item label="字号">
                            <input v-model.number="placeholderInFontSize" type="number">
                        </setting-item>
                    </template>
                </setting-row>
            </setting-content>
        </el-collapse-item>
        <el-collapse-item v-if="item.type=='checkBox'" name="placeholder">
            <template #title>
                <div class="header">
                    文字相关
                </div>
            </template>
            <setting-content>
                <setting-item label="显示文字">
                    <input v-model="placeholderlabel" size="small" />
                </setting-item>
                <setting-item label="参数名称">
                    <input v-model="placeholderKey" size="small" />
                </setting-item>
                <setting-row>
                    <template #left>
                        <setting-item label="颜色">
                            <el-color-picker v-model="placeholderInColor" size="small" />
                        </setting-item>
                    </template>
                    <template #right>
                        <setting-item label="字号">
                            <input v-model.number="placeholderInFontSize" type="number">
                        </setting-item>
                    </template>
                </setting-row>
            </setting-content>
        </el-collapse-item>
      <el-collapse-item name="text">
        <template #title>
          <div class="header">
            文字样式
          </div>
        </template>
        <setting-content>
          <setting-row>
            <template #left>
              <setting-item label="颜色">
                <el-color-picker v-model="inColor" size="small" />
              </setting-item>
            </template>
            <template #right>
              <setting-item label="字号">
                <input v-model.number="inFontSize" type="number">
              </setting-item>
            </template>
          </setting-row>
          <setting-item label="对齐方式">
            <radio-group v-model="inTextAlign" :list="textAlignList">
              <template #left>
                <i class="icon-align-left" />
              </template>
              <template #center>
                <i class="icon-align-center" />
              </template>
              <template #right>
                <i class="icon-align-right" />
              </template>
            </radio-group>
            <!-- <el-radio-group v-model="inTextAlign" size="mini">
                <el-radio-button label="左对齐" />
                <el-radio-button label="居中" />
                <el-radio-button label="右对齐" />
              </el-radio-group> -->
          </setting-item>
          <setting-row>
            <template #left>
              <setting-item label="行间距">
                <input v-model.number="inLineHeight" type="number">
              </setting-item>
            </template>
            <template #right>
              <setting-item label="字间距">
                <input v-model.number="inLetterSpacing" type="number">
              </setting-item>
            </template>
          </setting-row>
          <setting-item label="格式">
            <radio-group v-model="inTextFormat" :list="textFotmatList">
              <!-- <template #bold>
                  <i class="icon-align-left" />
                </template>
                <template #italic>
                  <i class="icon-align-center" />
                </template> -->
            </radio-group>
            <!-- <el-radio-group v-model="inTextAlign" size="mini">
                <el-radio-button label="左对齐" />
                <el-radio-button label="居中" />
                <el-radio-button label="右对齐" />
              </el-radio-group> -->
          </setting-item>
        </setting-content>
      </el-collapse-item>
      <el-collapse-item name="borderAndBackground">
        <template #title>
          <div class="header">边框和背景</div>
        </template>
        <setting-content>
          <setting-item label="背景颜色">
              <el-color-picker
                      v-model="inBackgroundColor"
                      show-alpha
                      size="small"
              />
<!--            <el-color-picker v-model="inBackgroundColor" size="small" />-->
          </setting-item>
          <setting-item label="内边距">
            <input v-model.number="inPadding" type="number">
          </setting-item>
          <!-- <setting-item label="字体样式">
                <input v-model.number="inPadding" type="number">
              </setting-item> -->
          <setting-item label="边框颜色、宽度">
            <el-color-picker v-model="inBorderColor" size="small" />
            <input v-model.number="inBorderWidth" type="number">
          </setting-item>
          <setting-item label="边框样式">
            <radio-group v-model="inBorderStyle" :list="borderStyleList" />
          </setting-item>
        </setting-content>
      </el-collapse-item>
      <el-collapse-item name="position">
        <template #title>
          <div class="header">
            位置
          </div>
        </template>
        <position-control :drag-info="dragInfo" :item="item"/>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import { controlMixin } from '../helpers'
export default {
  mixins: [controlMixin],
  data() {
    return {
      activeNames: ['text', 'position', 'borderAndBackground'],
      textAlignList: [
        { label: '左对齐', value: 'left' },
        { label: '居中', value: 'center' },
        { label: '右对齐', value: 'right' }
      ],
      textFotmatList: [
        { label: '粗体', value: 'bold' },
        { label: '斜体', value: 'italic' },
        { label: '划线', value: 'line-through' }
      ],
      borderStyleList: [
        { label: '实线', value: 'solid' },
        { label: '虚线', value: 'dashed' },
        { label: '双线', value: 'double ' },
        { label: '点线', value: 'dotted ' }
      ]
    }
  },
  computed: {
    inColor: {
      get() {
        return this.style.color
      },
      set(val) {
        this.updateStyle('color', val)
      }
    },
    inFontSize: {
      get() {
        return parseInt(this.style.fontSize)
      },
      set(val) {
        this.updateStyle('fontSize', val + 'px')
      }
    },
    inPadding: {
      get() {
        return parseInt(this.style.padding)
      },
      set(val) {
        this.updateStyle('padding', val + 'px')
      }
    },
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
    inLineHeight: {
      get() {
        return parseInt(this.style.lineHeight)
      },
      set(val) {
        this.updateStyle('lineHeight', val + '%')
      }
    },
    inLetterSpacing: {
      get() {
        return parseInt(this.style.letterSpacing)
      },
      set(val) {
        this.updateStyle('letterSpacing', val + 'px')
      }
    },
    inTextAlign: {
      get() {
        return this.style.textAlign
      },
      set(val) {
        this.updateStyle('textAlign', val)
      }
    },
    inBackgroundColor: {
      get() {
        return this.style.backgroundColor
      },
      set(val) {
        this.updateStyle('backgroundColor', val?val:'transparent')
      }
    },
    inTextFormat: {
      get() {
        const result = []
        if (this.style.fontWeight === 'bold') {
          result.push('bold')
        }
        if (this.style.fontStyle === 'italic') {
          result.push('italic')
        }
        if (this.style.textDecoration === 'line-through') {
          result.push('line-through')
        }
        return result
      },
      set(list) {
        const operation = list._operation
        const value = list._value
        const newValue = operation === 'add' ? value : ''
        if (value === 'bold') {
          this.updateStyle('fontWeight', newValue)
        } else if (value === 'italic') {
          this.updateStyle('fontStyle', newValue)
        } else if (value === 'line-through') {
          this.updateStyle('textDecoration', newValue)
        }
      },
    },
      placeholderlabel: {
          get() {
              return this.wState.attrs.placeholder
          },
          set(val) {
              this.updateWidgetState({
                  keyPath: 'attrs.placeholder',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      placeholderKey: {
          get() {
              return this.wState.attrs.key
          },
          set(val) {
              this.updateWidgetState({
                  keyPath: 'attrs.key',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      placeholderInColor: {
          get() {
              return this.wState.placeholderStyle.color
          },
          set(val) {
              this.updateWidgetState({
                  keyPath: 'placeholderStyle.color',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      placeholderInFontSize: {
          get() {
              return this.wState.placeholderStyle.fontSize
          },
          set(val) {
              this.updateWidgetState({
                  keyPath: 'placeholderStyle.fontSize',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
      placeholderInTextFormat: {
          get() {
              return this.wState.placeholderStyle.fontStyle
          },
          set(val) {
              this.updateWidgetState({
                  keyPath: 'placeholderStyle.fontStyle',
                  value: val,
                  widgetId: this.item.id
              })
          }
      },
  }
}
</script>

<style lang="scss" scoped>
.text-control {
  width: 100%;
  .header {
    box-sizing: border-box;
    padding: 0 20px;
    /* border-style: dashed; */
  }
}
</style>
