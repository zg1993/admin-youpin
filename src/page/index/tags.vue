<template>
  <div class="avue-tags" v-if="showTag">
    <!-- tag盒子 -->
    <div
      v-if="contextmenuFlag"
      class="avue-tags__contentmenu"
      :style="{ left: contentmenuX + 'px', top: contentmenuY + 'px' }"
    >
      <div class="item" @click="closeOthersTags">
        {{ $t("tagsView.closeOthers") }}
      </div>
      <div class="item" @click="closeAllTags">
        {{ $t("tagsView.closeAll") }}
      </div>
    </div>
    <div
      class="avue-tags__box"
      :class="{ 'avue-tags__box--close': !website.isFirstPage }"
    >
      <el-tabs
        v-model="active"
        type="card"
        @contextmenu.native="handleContextmenu"
        :closable="tagLen !== 1"
        @tab-click="openTag"
        @edit="menuTag"
      >
        <el-tab-pane
          :key="item.value"
          v-for="item in tagList"
          :label="generateTitle(item)"
          :name="item.value"
        >
        </el-tab-pane>
      </el-tabs>
      <el-dropdown class="avue-tags__menu">
        <el-button type="primary" size="mini">
          {{ $t("tagsView.menu") }}
          <i class="el-icon-arrow-down el-icon--right"></i>
        </el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item @click.native="closeOthersTags">{{
            $t("tagsView.closeOthers")
          }}</el-dropdown-item>
          <el-dropdown-item @click.native="closeAllTags">{{
            $t("tagsView.closeAll")
          }}</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapState } from "vuex";
export default {
  name: "tags",
  data() {
    return {
      active: "",
      contentmenuX: "",
      contentmenuY: "",
      contextmenuFlag: false,
    };
  },
  created() {},
  mounted() {
    this.setActive();
    this.$EventBus.$on(
      "tag",
      ({ action, value, isOpenTag = false, isMatchAll = true }) => {
        if (!action || !value) {
          return;
        }
        console.log(action, value);
        if (action == "remove") {
          let tag, key;
          this.tagList.map((item, index) => {
            const url = item.value ? item.value : item;
            const label = !isMatchAll
              ? url.substring(0, url.indexOf("?"))
              : url;
            // console.log(label, "---", item);
            // console.log(label, "---", value);
            if (label === value) {
              tag = item;
              key = index;
              return;
            }
          });
          console.log("移除", tag);
          if (!tag) {
            return;
          }
          this.$store.commit("DEL_TAG", tag);
          if (tag.value ? tag.value : tag === this.tag.value && isOpenTag) {
            this.useTagRecordsJump(tag, key);
            // tag = this.tagList[key === 0 ? key : key - 1]; //如果关闭本标签让前推一个
            // this.openTag(tag);
          }
        }
      }
    );
  },
  beforeDestroyed() {
    this.$EventBus.$off("tag");
  },
  watch: {
    tag() {
      this.setActive();
    },
    contextmenuFlag() {
      window.addEventListener("mousedown", this.watchContextmenu);
    },
  },
  computed: {
    ...mapGetters(["tagWel", "tagList", "tag", "website", "tagRecords"]),
    ...mapState({
      showTag: (state) => state.common.showTag,
    }),
    tagLen() {
      return this.tagList.length || 0;
    },
  },
  methods: {
    generateTitle(item) {
      return this.$router.$avueRouter.generateTitle(
        item.label,
        (item.meta || {}).i18n
      );
    },
    watchContextmenu(event) {
      if (!this.$el.contains(event.target) || event.button !== 0) {
        this.contextmenuFlag = false;
      }
      window.removeEventListener("mousedown", this.watchContextmenu);
    },
    handleContextmenu(event) {
      let target = event.target;
      // 解决 https://github.com/d2-projects/d2-admin/issues/54
      let flag = false;
      if (target.className.indexOf("el-tabs__item") > -1) flag = true;
      else if (target.parentNode.className.indexOf("el-tabs__item") > -1) {
        target = target.parentNode;
        flag = true;
      }
      if (flag) {
        event.preventDefault();
        event.stopPropagation();
        this.contentmenuX = event.clientX;
        this.contentmenuY = event.clientY;
        this.tagName = target.getAttribute("aria-controls").slice(5);
        this.contextmenuFlag = true;
      }
    },
    //激活当前选项
    setActive() {
      this.active = this.tag.value;
    },

    //
    findLastTag() {
      let tag;
      while (!tag && this.tagRecords.length > 0) {
        let lastRecord = this.tagRecords.pop();
        let tagObj = this.findTag(lastRecord);
        if (tagObj) {
          tag = tagObj?.tag;
        }
      }
      return tag;
    },

    // 关闭当前标签时，跳转
    useTagRecordsJump(removeTag, index) {
      let removeRecord = this.tagRecords.pop();
      if (removeRecord == removeTag.value) {
        let lastTag = this.findLastTag();
        this.openTag(lastTag);
      }
    },
    optimizeTagJump(tag, index) {
      // 对应跳转的页面 (!important 如果对应的路由地址改变这里需要做对应修改)
      const jumpPageDict = {
        "/orderFull/view/index": "/order/orderFull", // "直购订单详情"=>直购列表
        "/order/view/index": "/order/order", // "分期订单详情" => 分期列表
        "/goods/view/index": "/goods/goods", // "商品详情" => 商品列表
        "/goods/add/index": "/goods/goods", // "编辑商品" => 商品列表
      };
      let suffixUrl = tag.value.split("?")[0];
      // console.log("suffix url: ", suffixUrl);
      let lastTag = this.tagList[index === 0 ? index : index - 1];
      if (suffixUrl in jumpPageDict) {
        let jumpUlr = jumpPageDict[suffixUrl];
        let { tag } = this.findTag(jumpUlr);
        // console.log("jump Page url tag key: ", tag, key);
        if (tag) {
          lastTag = tag;
        }
      }
      // console.log("lasttag value", lastTag.value, lastTag);
      this.openTag(lastTag);
    },
    menuTag(value, action) {
      // console.log("监听器", action, value);
      if (action === "remove") {
        let { tag, key } = this.findTag(value);
        this.$store.commit("DEL_TAG", tag);
        if (tag.value === this.tag.value) {
          // 0528 处理订单和商品的详情页面关闭后跳转到对应的列表页
          this.useTagRecordsJump(tag, key);
          // this.optimizeTagJump(tag, key);
          // tag = this.tagList[key === 0 ? key : key - 1]; //如果关闭本标签让前推一个
          // this.openTag(tag);
        }
      }
    },
    openTag(item) {
      let tag;
      if (item.name) {
        tag = this.findTag(item.name).tag;
      } else {
        tag = item;
      }
      this.$router.push({
        path: this.$router.$avueRouter.getPath({
          name: tag.label,
          src: tag.value,
          i18n: tag.meta.i18n,
        }),
        query: tag.query,
      });
    },
    closeOthersTags() {
      this.contextmenuFlag = false;
      this.$store.commit("DEL_TAG_OTHER");
    },
    findTag(value) {
      let tag, key;
      this.tagList.map((item, index) => {
        if (item.value === value) {
          tag = item;
          key = index;
        }
      });
      return { tag: tag, key: key };
    },
    closeAllTags() {
      this.contextmenuFlag = false;
      this.$store.commit("DEL_ALL_TAG");
      this.$router.push({
        path: this.$router.$avueRouter.getPath({
          src: this.tagWel.value,
        }),
        query: this.tagWel.query,
      });
    },
  },
};
</script>
