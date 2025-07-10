<template>
  <div class="chat-container" v-loading="loading">
    <!-- 左侧用户列表 -->
    <div class="user-list">
      <div class="search-box">
        <el-input
          placeholder="搜索用户"
          prefix-icon="el-icon-search"
          v-model="searchKeyword"
        />
      </div>
      <el-scrollbar
        class="user-scroll"
        ref="userScroll"
        v-show="this.users.length"
      >
        <div
          v-for="(user, index) in filteredUsers"
          :key="user.id"
          class="user-item"
          :class="{ active: currentUser.id === user.id }"
          @click="selectUser(user, index)"
        >
          <el-badge is-dot :hidden="!user.unread" class="unread-badge">
            <el-avatar :src="user.head_image" size="small"></el-avatar>
          </el-badge>
          <div class="user-info">
            <span class="username">{{ user.nickname }}</span>
            <span class="last-msg">{{ user.content }}</span>
          </div>

          <el-tag v-if="user.online" size="mini" type="success">在线</el-tag>
        </div>
      </el-scrollbar>
    </div>

    <!-- 右侧聊天区 -->
    <div class="chat-area">
      <!-- 当前对话用户信息 -->
      <div class="chat-header">
        <el-avatar :src="currentUser.head_image" :size="40"></el-avatar>
        <div class="user-meta">
          <h4>{{ currentUser.nickname }}</h4>
          <span class="status" v-show="false">{{
            currentUser.online ? "在线" : "离线"
          }}</span>
        </div>
      </div>

      <!-- 消息展示区 -->
      <el-scrollbar
        class="message-scroll"
        ref="messageScroll"
        @scroll="handleScroll"
      >
        <div v-show="barLoading" class="bar-loading-indicator">
          <i class="el-icon-loading"></i>
        </div>
        <div class="message-container" ref="messageList">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="[
              'message-bubble',
              msg.userId === currentUser.id ? 'received' : 'sent',
            ]"
          >
            <div
              v-if="msg.messageType == 1"
              class="message-content message-text"
              v-html="formatMessage(msg.content)"
            ></div>
            <div
              v-if="msg.messageType == 2"
              class="message-content message-img"
            >
              <el-image
                :src="msg.content"
                :preview-src-list="[msg.content]"
                fit="contain"
              ></el-image>
            </div>
            <div class="message-time">
              {{ formatDisplayTime(msg.createTimeNum) }}
            </div>
          </div>
        </div>
      </el-scrollbar>

      <!-- 消息输入区 -->
      <div class="input-area">
        <div class="input-area-toolbar" v-show="true">
          <el-popover
            placement="top-start"
            width="300"
            trigger="click"
            class="emoji-picker"
            content="表情"
          >
            <span slot="reference">
              <el-tooltip content="表情" placement="top">
                <el-button icon="el-icon-star-off" circle></el-button>
              </el-tooltip>
            </span>
            <emoji-picker @select="insertEmoji"></emoji-picker>
          </el-popover>
          <el-upload
            v-show="false"
            class="toolbar-img"
            action="/api/upload"
            :show-file-list="false"
            :before-upload="beforeUpload"
          >
            <el-tooltip content="发送图片" placement="top">
              <el-button icon="el-icon-picture" circle></el-button>
            </el-tooltip>
          </el-upload>
        </div>
        <div class="input-area-message">
          <el-input
            type="textarea"
            :rows="4"
            v-model="inputMsg"
            @keyup.enter.native="sendMessage"
            placeholder="输入消息..."
            resize="none"
          ></el-input>
          <el-tooltip content="发送消息" placement="top">
            <el-button
              class="send-btn"
              type="primary"
              icon="el-icon-position"
              circle
              @click="sendMessage"
              :disabled="!inputMsg.trim()"
            ></el-button>
          </el-tooltip>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import EmojiPicker from "./modules/EmojiPicker.vue";
import { mapGetters } from "vuex";
import {
  getChatUserList,
  getChatHistory,
  sendMsg,
} from "@/api/service/chat.js";
// import dayjs from "dayjs";
import { formatDisplayTime, loadScript } from "@/util/util";

export default {
  name: "chatService",
  components: { EmojiPicker },
  data() {
    return {
      formatDisplayTime,
      hasMore: true,
      barLoading: false,
      client: undefined,
      loading: true,
      searchKeyword: "",
      activeUser: 0, // 数组index
      reconnectNum: 3,
      usersDict: {},
      users: [
        // {nickname: '', content: '', head_image:'',id:""}
      ],
      messages: [
        // {
        //   user_id: "",
        //   content: "您好，请问有什么可以帮您？",
        //   head_image:"",
        //   create_time: "",
        // },
      ],
      inputMsg: "",
    };
  },
  async mounted() {
    await loadScript("https://unpkg.com/mqtt/dist/mqtt.min.js");
    // 绑定el-scrollbar滚动事件
    // this.addEventScroll();
    // console.log("--------- mounted");
    this.connectToMqtt();
    // console.log("mqtt client: ", mqtt);
    await this.initUsersRegion();
    this.activeUser = 0;
    await this.initChatRegion();
  },

  async activated() {},
  computed: {
    ...mapGetters(["userInfo", "permission"]),
    currentUser() {
      if (this.users.length) {
        return this.users[this.activeUser];
      } else {
        return {};
      }
    },
    filteredUsers() {
      return this.users.filter((user) => {
        return user.nickname
          .toLowerCase()
          .includes(this.searchKeyword.toLowerCase());
      });
    },
  },
  beforeDestroy() {
    // console.log("befor destroy", this.client);
    this.disconnectMqtt();
    this.$refs.messageScroll.$el
      .querySelector(".el-scrollbar__wrap")
      ?.removeEventListener("scroll", this.handleScroll);
    this.$refs.userScroll.$el
      .querySelector(".el-scrollbar__wrap")
      ?.removeEventListener("scroll", this.handleScroll);
  },
  methods: {
    addEventScroll() {
      const msgScrollWrap = this.$refs.messageScroll.$el.querySelector(
        ".el-scrollbar__wrap"
      );
      const userScrollWrap = this.$refs.userScroll.$el.querySelector(
        ".el-scrollbar__wrap"
      );
      if (msgScrollWrap) {
        msgScrollWrap.addEventListener("scroll", this.handleScroll);
      }
      if (userScrollWrap) {
        userScrollWrap.addEventListener("scroll", this.handleScroll);
      }
    },
    loadMessages({ scrollHeight }) {
      console.log("---- load message", this.barLoading, !this.hasMore);

      console.log("++", this.barLoading || !this.hasMore);

      if (this.barLoading || !this.hasMore) return;
      this.barLoading = true;
      try {
        // 记录当前的滚动高度
        this.prevScrollHeight = this.$refs.messageList?.scrollHeight || 0;
        // api调用
        const news = Array.from({ length: 10 }, (_, index) => {
          return {
            user_id: "",
            content: `${index}您好，请问有什么可以帮您？`,
            head_image: "",
            create_time: "",
          };
        });

        if (news.length > 0) {
          this.messages = [...news, ...this.messages];
          console.log("load msg: ", this.messages);
          // if(news.length< 20){
          if (this.messages.length > 100) {
            this.hasMore = false;
          } else {
            console.log("分页加载更多");
          }
        } else {
          this.hasMore = false;
        }
      } catch (e) {
        console.error("加载消息失败:", e);
        this.$message.error("加载消息失败");
      } finally {
        this.barLoading = false;
      }
    },
    handleScroll(event) {
      const { scrollTop, scrollHeight, clientHeight } = event.target;
      // console.log("scrollHeight: ", scrollHeight);
      // console.log(
      // "this.ref scrollHeight: ",
      // this.$refs.messageList?.scrollHeight
      // );
      // console.log()
      // 滚动到顶部加载更多
      if (scrollTop < 50) {
        this.loadMessages(event.target);
      }
    },
    disconnectMqtt() {
      if (this.client) {
        console.log("mqtt disconnect");
        this.client?.end();
      }
    },
    toMqttMsg(data) {
      try {
        // const text = new TextDecoder("utf-8").decode(data);
        const text = JSON.parse(data.toString()).data;
        return text;
      } catch (err) {
        console.log(err);
      }
    },
    async onMessage(topic, data) {
      // console.log(topic, data);
      // console.log(typeof data);
      let msg = this.toMqttMsg(data);
      console.log("msg:", msg);
      if (msg) {
        if (Number.isFinite(msg.userId)) {
          if (msg.userId in this.usersDict) {
            this.usersDict[msg.userId].content = msg.content;
          }

          if (msg.userId == this.currentUser.id) {
            // this.messages.unshift(msg);
            await this.initChatRegion();
            // this.messages = [msg, ...this.messages]
            // console.log("this.mesaage: ", this.messages);
            // this.messages = this.messages;
            // this.$set(this, "messages", this.messages);
          } else {
            await this.newMsg(msg);
          }
        }

        // console.log("msg: ", msg);
        // console.log("typof msg", typeof msg);
      }
    },
    connectToMqtt() {
      try {
        let count = 0;
        // console.log(process.env);
        const brokerUrl = process.env.VUE_APP_MQTT_BROKER; // Mosquitto WebSocket URL
        console.log("brokerUrl: ", brokerUrl);
        const topic = "KE_FU/+";
        if (this.client && this.client.connnect) return;
        this.client = mqtt.connect(brokerUrl);
        // console.log("this.mqtt client", this.client);
        this.client.on("connect", () => {
          this.client.subscribe(topic, (err) => {
            if (err) {
              console.log("订阅失败", err);
            }
          });
        });
        this.client.on("message", this.onMessage);
        this.client.on("error", (err) => {
          console.log("on error");
        });
        this.client.on("close", () => {
          count += 1;
          if (count > this.reconnectNum) {
            this.disconnectMqtt();
          }
          console.log("mqtt client close");
        });
      } catch (e) {
        console.log("connectToMqtt: ", e);
      }
    },

    async initChatRegion() {
      try {
        // this.loading = true;
        // console.log("chat User id: ", this.currentUser.id);
        if (!this.currentUser.id) return;
        let data = {
          current: 1,
          size: 100,
          userId: this.currentUser.id,
          userType: "service",
        };
        const res = await getChatHistory(data);
        // console.log("res: ", res);
        if (res?.data?.code == 200) {
          this.messages = res?.data?.data?.reverse();
          // console.log("----------after get history");
        } else {
          this.messages = [];
        }
      } catch (e) {
        console.log("catch error", e);
      } finally {
        // console.log("-----finally");
        // this.loading = false;
        this.scrollToBottom("auto");
      }
    },

    async newMsg(msg) {
      try {
        let sendId = String(msg.userId);
        if (sendId in this.usersDict) {
          this.usersDict[sendId].unread = true;
        } else {
          await this.initUsersRegion();
        }
      } catch (e) {
        console.log("----", e);
      }
    },
    async initUsersRegion() {
      try {
        // let userInfo = this.$store.getters.userInfo;
        let data = {
          current: 1,
          size: 800,
          // userId: this.userInfo?.userId,
          // id: 7849,
        };
        this.loading = true;
        const res = await getChatUserList(data);
        const usersMap = {}; // 用户id和用户内容映射
        if (res?.data?.code == 200) {
          this.users = res?.data?.data;

          this.users.forEach((item, index) => {
            item.index = index;
            usersMap[item.id] = item;
          });
          // console.log("----------after get users");
        } else {
          this.users = [];
        }
        this.usersDict = usersMap;
        // console.log("init ---- this.usersDict: ", usersMap);
      } catch (e) {
        console.log("---", e);
      } finally {
        this.loading = false;
      }
    },
    async selectUser(user, index) {
      this.activeUser = index;
      // user.unread = false;
      // 这里应加载该用户的聊天记录
      this.currentUser.unread = false;
      await this.initChatRegion();
      this.$nextTick(() => {
        this.usersDict[this.currentUser.id].unread = false;
      });
    },

    async send(content) {
      let userId = this.userInfo.userId;
      let receiverId = this.currentUser.id;
      let msg = {
        userId,
        serviceId: userId,
        receiverId: receiverId,
        topic: `KE_FU/${receiverId}`,
        content,
        messageType: 1,
      };
      const res = await sendMsg(msg);
      if (res?.data?.code == 200) {
        await this.initChatRegion();
      } else {
        this.$message({ message: "消息发送失败，请重试！", type: "error" });
      }
    },
    async sendMessage() {
      console.log("-------send msg");
      if (!this.inputMsg.trim()) return;
      // 通过后端接口调用发送
      if (this.currentUser.id) {
        await this.send(this.inputMsg);
      } else {
        this.$message({ type: "warning", message: "请选择聊天用户！" });
      }
      // this.messages.push({
      //   sender: "user",
      //   content: this.inputMsg,
      //   time: new Date(),
      // });

      this.inputMsg = "";
      this.scrollToBottom();
    },
    insertEmoji(emoji) {
      this.inputMsg += emoji;
    },
    formatMessage(content) {
      // console.log("---format msg: ", content);
      return content
        .replace(/\n/g, "<br>")
        .replace(/\[img\](\S+)\[\/img\]/g, '<img src="$1" class="chat-image">');
    },
    // behavior smooth 滚动动画 auto 缺省值表示浏览器会自动选择滚动时的过渡效果
    scrollToBottom(behavior = "smooth") {
      this.$nextTick(() => {
        const scrollbar = this.$refs.messageScroll;
        scrollbar.$el.querySelector(".el-scrollbar__wrap").scrollTo({
          top: scrollbar.$el.querySelector(".el-scrollbar__wrap").scrollHeight,
          behavior, // 可选平滑滚动
        });
      });
    },
    beforeUpload(file) {
      // 处理图片上传
      return false; // 示例中禁用自动上传
    },
  },
};
</script>

<style scoped lang="scss">
.chat-container {
  display: flex;
  height: calc(100vh - 114px);
  background: #f5f7fa;
}

/* 左侧用户列表样式 */
.user-list {
  width: 280px;
  border-right: 1px solid #e6e6e6;
  background: white;
  display: flex;
  flex-direction: column;
}

.search-box {
  padding: 15px;
  border-bottom: 1px solid #e6e6e6;
}

.user-scroll {
  flex: 1;
  overflow: hidden;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  position: relative;
  transition: background 0.3s;
}

.user-item:hover {
  background: #f5f7fa;
}

.user-item.active {
  background: #e6f7ff;
}

.user-info {
  margin-left: 10px;
  flex: 1;
  overflow: hidden;
}

.username {
  display: block;
  font-weight: 500;
  margin-bottom: 3px;
}

.last-msg {
  color: #909399;
  font-size: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}

.unread-badge {
  // position: absolute;
  // right: 40px;
  // top: 15px;
}

/* 右侧聊天区样式 */
.chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: white;
}

.chat-header {
  padding: 15px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
}

.user-meta {
  margin-left: 10px;
}

.user-meta h4 {
  margin: 0 0 3px 0;
}

.status {
  color: #67c23a;
  font-size: 12px;
}

.message-scroll {
  flex: 1;
  padding: 20px;
  overflow: hidden;
}

.message-container {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.message-bubble {
  max-width: 70%;
  margin-bottom: 15px;
  .message-text {
    box-shadow: 0 0 2px 2px rgba(100, 100, 100, 0.1);
  }
  .message-img {
    height: 160px;
    .el-image {
      max-width: 24%;
      max-height: 140px;
      border-radius: 4px;
    }
  }
}

.message-content {
  padding: 10px 15px;
  border-radius: 4px;
  line-height: 1.5;
  word-break: break-word;
}

.message-time {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.sent {
  align-self: flex-end;
}

.sent .message-text {
  background: #409eff;
  color: white;
  // border-top-right-radius: 0;
}

.received {
  align-self: flex-start;
}

.received .message-text {
  background: #f5f5f5;
  // border-top-left-radius: 0;
}

.input-area {
  height: 160px;
  padding: 4px 15px;
  border-top: 1px solid #e6e6e6;
  display: flex;
  flex-direction: column;
  justify-content: center;
  &-toolbar {
    display: flex;
    margin-bottom: 4px;

    .toolbar-img,
    .emoji-picker {
      .is-circle {
        padding: 8px;
        border: none;
      }
    }
  }
  &-message {
    display: flex;
    align-items: center;
    ::v-deep textarea {
      border: none;
      padding: 5px 8px;
    }
    .send-btn {
      margin: 0 6px;

      height: 40px;
    }
  }
}

.emoji-picker {
  margin-right: 10px;
}

.send-group {
  margin-left: 10px;
}

.chat-image {
  max-width: 200px;
  max-height: 200px;
  margin: 5px 0;
  border-radius: 4px;
}
.bar-loading-indicator {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}
</style>
