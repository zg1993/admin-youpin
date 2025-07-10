<template>
  <div class="main" v-show="visible">
    <i class="icon el-icon-circle-close" @click="onClose"></i>
    <i class="icon left el-icon-arrow-left" @click="onLeft"></i>
    <i class="icon right el-icon-arrow-right" @click="onRight"></i>
    <div class="mask">
      <div class="image-container">
        <img
          :src="currentImage"
          alt=""
          :style="{ transform: `scale(${scale}) rotate(${rotateDeg}deg)` }"
        />
      </div>
    </div>
    <div class="toolbar">
      <i
        v-for="(item, index) of iconsBar"
        :key="index"
        :class="item.cls"
        @click="item.func"
      ></i>
    </div>
  </div>
</template>
<script>
export default {
  name: "imagePreview",
  props: {
    previewSrcList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      iconsBar: [
        { cls: "el-icon-zoom-out", func: this.zoomOut },
        { cls: "el-icon-zoom-in", func: this.zoomIn },
        { cls: "reset el-icon-refresh", func: this.reset },
        {
          cls: "el-icon-refresh-left",
          func: () => {
            return this.rotate(-90);
          },
        },
        {
          cls: "el-icon-refresh-right",
          func: () => {
            return this.rotate(90);
          },
        },
      ],
      currentIndex: 0,
      visible: false,
      // visible: true,
      scale: 1,
      rotateDeg: 0,
    };
  },
  mounted() {},
  computed: {
    currentImage() {
      return (
        this.previewSrcList[this.currentIndex]?.url ||
        this.previewSrcList[this.currentIndex]
      );
    },
  },
  methods: {
    show(index) {
      this.reset();
      this.currentIndex = index;
      this.visible = true;
    },
    onClose() {
      this.visible = false;
    },
    onLeft() {
      this.reset();

      let lenght = this.previewSrcList.length;
      if (this.currentIndex == 0) {
        this.currentIndex = lenght - 1;
      } else {
        this.currentIndex -= 1;
      }
    },
    onRight() {
      this.reset();
      let length = this.previewSrcList.length;
      if (this.currentIndex == length - 1) {
        this.currentIndex = 0;
      } else {
        this.currentIndex += 1;
      }
    },
    zoomOut() {
      if (this.scale > 0.3) {
        this.scale -= 0.2;
      }
    },
    zoomIn() {
      if (this.scale < 2) {
        this.scale += 0.2;
      }
    },
    rotate(edg) {
      this.rotateDeg += edg;
    },
    reset() {
      this.scale = 1;
      this.rotateDeg = 0;
    },
  },
  watch: {},
};
</script>
<style lang="scss" scoped>
.main {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 9999;

  .icon {
    position: absolute;
    right: 40px;
    top: 40px;
    z-index: 1024; // 随意设置的
    width: 40px;
    height: 40px;
    font-size: 30px;
    color: #fff;
    cursor: pointer;
  }
  .left {
    top: 50%;
    left: 40px;
  }
  .right {
    top: 50%;
  }

  .mask {
    display: flex;
    position: relative;
    justify-content: center;
    height: 100%;
    width: 100%;
    .image-container {
      img {
        height: 100vh;
        width: auto;
        transition: transform 0.3s ease-in-out;
      }
    }
  }
  .toolbar {
    display: flex;
    background-color: #606266;
    border-radius: 22px;
    padding: 10px 23px;
    width: 280px;
    position: absolute;
    bottom: 30px;
    left: calc(50% - 140px);
    justify-content: space-around;
    i {
      font-size: 23px;
      color: #fff;
    }
    .reset {
      margin: 0 12px;
    }
  }
}
</style>
