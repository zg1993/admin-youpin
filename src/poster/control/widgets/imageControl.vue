<template>
  <div class="image-control">
    <el-collapse v-model="activeNames">
      <el-collapse-item name="image">
        <template #title>
          <div class="header">
            图片
          </div>
        </template>
        <div class="setting-content">
            <div class="add-image-widget">
                <el-button
                        class="add-image"
                        size="mini"
                        type="plain"
                        @click="selectImgHandler"
                >更换图片</el-button>
                <input ref="input" type="file" style="display:none" @change="selectImg">
            </div>
        </div>
      </el-collapse-item>
        <el-collapse-item name="link">
            <template #title>
                <div class="header">交互</div>
            </template>
            <setting-content>
                <setting-item label="跳转地址">
                    <div style="display: flex;flex-direction: column;">
                        <el-checkbox v-model="isLink">是否跳转</el-checkbox>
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
import { commonMixin } from './common/mixins'
import {mapActions, mapState} from "../../poster.vuex";
import { validateImage } from '@/utils/imageHelpers'
import { uploadActivityImgAssets } from '@/api/activity'

export default {
  mixins: [commonMixin],
  data() {
    return {
      activeNames: ['image', 'position']
    }
  },
    computed: {
        ...mapState([
            'posterItems',
            'activeItems',
        ]),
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
    methods: {
        ...mapActions(['updateWidgetState']),
        selectImgHandler() {
            this.$refs.input.click()
        },
        async selectImg({ currentTarget: inputNode }) {
            try {
                const file = inputNode.files
                const imgFile = file && file[0]
                await validateImage(imgFile)
                const src = await uploadActivityImgAssets(imgFile)
                this.updateWidgetState({
                    keyPath: 'src',
                    value: src,
                    widgetId: this.item.id
                })
            } catch (e) {
                console.error(e)
            } finally {
                inputNode.value = ''
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.image-control {
  width: 100%;
  .header {
    box-sizing: border-box;
    padding: 0 20px;
  }
  .setting-content {
    background-color: rgb(238, 238, 238);
    box-sizing: border-box;
    padding: 0 20px 10px;
  }
  .setting-item {
    .title {
    }
    .content {
      input {
        width: 100%;
        height: 34px;
        border: 1px solid rgb(117, 117, 117);
        box-sizing: border-box;
        padding: 0 4px;
      }
    }
  }
}
</style>
<style lang="scss" scoped>
    .add-image-widget {
        width: 100%;
        box-sizing: border-box;
        padding: 10px;
    .add-image {
        width: 100%;
    }
    }
</style>
