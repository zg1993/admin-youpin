<template>
  <setting-content>
      <setting-item label="锁定比例">
        <el-checkbox v-model="equalRatio">锁定</el-checkbox>
      </setting-item>
    <setting-item label="宽度">
      <input v-model.number="dragInfo.w" type="number">
    </setting-item>
    <setting-item label="高度">
      <input v-model.number="dragInfo.h" type="number">
    </setting-item>
    <setting-item label="距顶部距离">
      <input v-model.number="dragInfo.y" type="number">
    </setting-item>
    <setting-item label="距左侧距离">
      <input v-model.number="dragInfo.x" type="number">
    </setting-item>
    <setting-item label="旋转角度">
      <input v-model.number="dragInfo.rotateZ" type="number">
    </setting-item>
  </setting-content>
</template>

<script>
import { settingContent, settingItem } from 'poster/commonUI'
import {mapActions} from "../../../poster.vuex";

export default {
  components: { settingContent, settingItem },
  props: {
    dragInfo: {
      type: Object,
      default() {
        return {}
      },
      require: true
    },
      item: {
          type: Object,
          default() {
              return {}
          },
      }
  },
  data() {
    return {equalRatio:false,run:false,rate:0,old:null}
  },
    watch: {
        equalRatio: function (val, olVal) {
            if (val == true){
                this.rate = (this.dragInfo.w*1.0)/this.dragInfo.h;
                this.updateWidgetState({
                    keyPath: 'rate',
                    value: this.rate,
                    widgetId: this.item.id
                })
            }
            this.updateWidgetState({
                keyPath: 'equalRatio',
                value: val,
                widgetId: this.item.id
            })
        },
        dragInfo: {
            handler: function (val, olVal){
                if (this.old&&val.w != this.old.w && this.equalRatio && !this.run){
                    this.run = true;
                    var h = this.toDecimal(Number.parseFloat(val.w/this.rate),2);
                    this.$nextTick(()=>{
                        if (h>100){
                            h = Number.parseInt(h);
                        }
                        console.log('dragInfo.w3',h)
                        this.dragInfo.h = h
                    })
                }else if (this.old&&val.h != this.old.h && this.equalRatio && !this.run){
                    this.run = true;
                    var w = this.toDecimal(Number.parseFloat(val.h*this.rate),2);
                    this.$nextTick(()=>{
                        if (w>100){
                            w = Number.parseInt(w);
                        }
                        console.log('dragInfo.w3',w)
                        this.dragInfo.w = w
                    })
                }else{
                    this.run = false;
                }
                this.old = JSON.parse(JSON.stringify(val));
            },
            deep: true
        },
    },
  methods: {
      ...mapActions(['updateWidgetState']),
      toDecimal(src,pos) {
          return Math.round(src*Math.pow(10, pos))/Math.pow(10, pos);
        }
  },
    mounted() {

    },
}
</script>
<style lang="scss" scoped></style>
