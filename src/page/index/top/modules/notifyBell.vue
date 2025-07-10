<template>
  <div>
    <el-popover
      placement="bottom"
      width="320"
      trigger="hover"
      @show="handlePopoverShow"
      @hide="handlePopoverHide"
      popper-class="custom-popover"
      v-model="showPopover"
    >
      <nofityList
        @route-jump="closePopover"
        @delete-notify="onDeleteNotify"
        :arr="notifyList"
      ></nofityList>

      <el-badge
        slot="reference"
        :value="badgeCount"
        :max="99"
        :hidden="!badgeCount"
        class="notify-badge"
        :class="{ 'activate-bell': isActivated }"
      >
        <i class="el-icon-bell notify"></i>
      </el-badge>
    </el-popover>
  </div>
</template>
<script>
import websocket from "@/utils/websocket.js";
import { playNotificationSound } from "@/utils/audio.js";
import nofityList from "./nofityList.vue";
import { NotifyStatusEnum, NofityTypeEnum } from "@/const/enum.js";
import { getNotifyList, upateNotifyStatus } from "@/api/client/notify";

const notifyContent = {
  [NofityTypeEnum.TELE]: "电销",
  [NofityTypeEnum.ORDER]: "审核订单",
  [NofityTypeEnum.BANGKOU]: "人工处理履约账单",
};

export default {
  name: "notifyBell",
  components: { nofityList },
  data() {
    return {
      notifyList: [],
      showPopover: false,
      isActivated: false,
      badgeCount: 0,
      msgType: NofityTypeEnum.TELE,
    };
  },
  beforeDestroy() {
    websocket.off("message", this.handleMessage);
    // websocket.off("message", this.handleMessage2);
  },
  async mounted() {
    websocket.on("message", this.handleMessage);
    await this.initNotifyList();
    // console.log("mounted");
  },
  methods: {
    async read(notifyId) {
      let formData = {
        id: notifyId,
        status: NotifyStatusEnum.READED,
      };
      // return;
      await upateNotifyStatus(formData);
    },
    processMsgText(item) {
      let content = `${item.fromUserName || "-"}指派了新的${
        notifyContent[item.type]
      }信息，请及时处理！`;
      if (item.message) {
        content += `\n消息详情：${item.message}`;
      }
      let fromUserName = item.fromUserName || "-";
      let notifyType = notifyContent[item.type];

      return {
        createTime: item.createTime,
        content,
        id: item.id,
        type: item.type,
        orderId: item.orderId,
        fromUserName,
        notifyType,
      };
    },
    generateMsgList(arr) {
      const res = [];
      arr.forEach((item) => {
        let msg = this.processMsgText(item);
        res.push(msg);
      });
      return res;
    },
    async initNotifyList() {
      let params = { status: NotifyStatusEnum.UNREAD };
      const res = await getNotifyList(params);
      // console.log("res: ", res);
      if (res.data?.code == 200) {
        this.notifyList = this.generateMsgList(res.data?.data);
        if (this.notifyList.length) {
          this.notifyStaff(this.notifyList.length);
        }
      }
    },
    async onDeleteNotify(notifyId) {
      // console.log("delete-notify: ", notifyId);
      this.badgeCount -= 1;
      let index = this.notifyList.findIndex((i) => {
        return i.id == notifyId;
      });
      if (index !== -1) {
        this.notifyList.splice(index, 1);
      }
      await this.read(notifyId);
    },
    closePopover() {
      // console.log("-----jump page close");
      this.showPopover = false;
    },
    handleMessage(msg) {
      // console.log("msg: ", typeof msg, msg);
      if (Object.values(NofityTypeEnum).indexOf(msg.type) !== -1) {
        this.msgType = msg.type;
        let item = this.processMsgText(msg);
        // console.log("item: ", item);
        this.notifyList.push(item);
        this.notifyStaff();
      }
    },

    notifyStaff(count = 1) {
      this.badgeCount += count;
      this.isActivated = true;
      setTimeout(() => {
        this.isActivated = false;
      }, 5000);
      // console.log("play notify----------");
      playNotificationSound(this.msgType);
    },

    async readNotify() {
      // console.log("read notify");
    },
    async handlePopoverShow() {
      // console.log("this.showPopover", this.showPopover);
      // this.notifyStaff();
      // await this.readNotify();
    },

    handlePopoverHide() {
      // console.log("hide");
      // 固定聚焦在该元素上，防止浏览器警告 （某些操作还是会导致警告）
      let defaultActiveElement = document.querySelector(".top-bar__img");
      defaultActiveElement?.focus();
    },
  },
  computed: {},
  watch: {},
};
</script>
<style lang="scss">
.custom-popover {
  padding: 0 !important;
}

.notify {
  font-size: 26px;
  height: 26px;
  cursor: pointer;
  line-height: 26px !important;
}

.notify-badge {
  margin: 0 10px;
}
.activate-bell {
  animation: shake 1.5s ease-in-out 3;
  transform-origin: top center;
}
@keyframes shake {
  0%,
  100% {
    transform: rotate(0deg);
  }
  10%,
  30%,
  50%,
  70%,
  90% {
    transform: rotate(-16deg);
  }
  20%,
  40%,
  60%,
  80% {
    transform: rotate(16deg);
  }
}
</style>
