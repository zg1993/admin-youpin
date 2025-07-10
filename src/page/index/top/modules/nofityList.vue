<template>
  <div class="main">
    <div
      v-for="item in arr"
      :key="item.id"
      class="item"
      @mouseenter="hoverId = item.id"
      @mouseleave="hoverId = null"
      @click="readNotify(item)"
    >
      <div
        class="item-content"
        :title="item.content.length > 20 ? item.content : ''"
      >
        <!-- {{ item.content }} -->
        <span class="attention">{{ item.fromUserName }}</span
        >指派了新的<span class="attention">{{ item.notifyType }}</span
        >信息，请及时处理！
      </div>
      <div class="item-time">{{ formatDisplayTime(item.createTime) }}</div>
      <el-button
        v-show="hoverId == item.id"
        class="item-delete"
        @click.stop="onDeleteNotify(item)"
        icon="el-icon-delete"
        type="info"
        circle
        size="mini"
      ></el-button>
    </div>
    <div style="text-align: center; line-height: 64px" v-show="arr.length == 0">
      暂无新消息
    </div>
  </div>
</template>
<script>
import { formatDisplayTime } from "@/util/util";
import { NofityTypeEnum } from "@/const/enum";
import { mapGetters } from "vuex";

let goPageDict = {
  [NofityTypeEnum.TELE]: "/client/teleSales",
  [NofityTypeEnum.ORDER]: "/audit/waitingaudit",
  [NofityTypeEnum.BANGKOU]: "/order/view/index",
};

export default {
  name: "notifyList",
  props: {
    arr: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      formatDisplayTime,
      data: {},
      hoverId: null,
    };
  },
  mounted() {
    // this.arr = Array.from({ length: 20 }, (_, i) => {
    //   return {
    //     content: `消息内容${i}`,
    //     createTime: "2025-05-27 17:52:15",
    //     id: String(i),
    //   };
    // });
  },
  computed: {
    ...mapGetters(["tagList", "tag"]),
  },
  methods: {
    async onDeleteNotify(item) {
      // console.log("delete ", item.id);
      this.$emit("delete-notify", item.id);
    },
    readNotify(item) {
      // test
      // console.log("-----jump: ");
      let goPage;
      if (item.type == NofityTypeEnum.BANGKOU) {
        goPage = goPageDict[item.type] + `?orderId=${item.orderId}&payModel=0`;
        if (this.tag?.value == goPage) {
          return;
        } else {
          let tag;
          if (this.tag?.value.startsWith(goPageDict[item.type])) {
            tag = this.tag;
          } else {
            tag = this.tagList.find((val) =>
              val?.value?.startsWith(goPageDict[item.type])
            );
          }
          if (tag) {
            // console.log("del tag: ", tag);
            this.$store.commit("DEL_TAG", tag);
          }
        }
        // console.log("this.taglist", this.tagList, this.tag);
      } else {
        goPage = goPageDict[item.type];
      }
      this.$router.push({
        path: goPage,
      });
      this.$emit("route-jump");
      this.onDeleteNotify(item);
    },
  },
  watch: {},
};
</script>
<style scoped lang="scss">
@mixin ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.main {
  min-height: 64px;
  max-height: 250px;
  overflow: auto;
  .item:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
  .item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    padding: 0px 16px;
    height: 64px;
    cursor: pointer;
    &-content {
      margin-bottom: 4px;
      color: #333;
      @include ellipsis;
      width: 100%;
    }
    &-time {
      color: #999;
    }
    &-delete {
      position: absolute;
      right: 10px;
    }
  }
  .attention {
    color: #409eff;
    font-weight: 600;
  }
}
</style>
