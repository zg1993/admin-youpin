import qs from "qs";
import { getToken } from "@/util/auth";

class GlobalWebSocket {
  constructor() {
    this.url = "";
    this.socket = null;
    this.listeners = new Map(); // 存储事件监听器
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
    // this.isNormalClose = false;
    this.lastReceiveTime = 0;
    this.heartbeatInterval = 30000; // 心跳间隔
    this.reconnectDelay = 5000; // 重连延迟
    this.heartbeatTimer = null;
    this.reconnectTimer = null;
    this.isExplicitClose = false;
  }

  connect() {
    this.isExplicitClose = false;
    let url = process.env.VUE_APP_WEBSOCKET_URL;
    let params = {
      "blade-auth": getToken(),
    };
    let urlAuth = url + "?" + qs.stringify(params);
    this.url = urlAuth;
    this.socket = new WebSocket(this.url);

    // 基础事件监听
    this.socket.onopen = () => {
      console.log("WebSocket 已连接");
      this.reconnectAttempts = 0; // 重置重连计数器
      this.lastReceiveTime = Date.now();
      this.startHeartbeat();
      this.dispatch("open");
    };

    this.socket.onmessage = (event) => {
      this.lastReceiveTime = Date.now();
      // 检测心跳消息（后端发来的心跳通常带有特定字段） // 心跳消息，不需要业务处理
      if (event.data instanceof Blob && event.data.size == 0) {
        return;
      }
      let msg = this.parasePayload(event.data);
      this.dispatch("message", msg);
    };

    this.socket.onclose = () => {
      console.log("WebSocket 断开连接");
      this.clearup();
      this.dispatch("close");
      if (!this.isExplicitClose) {
        this.handleReconnect();
      }
    };

    this.socket.onerror = (error) => {
      console.error("WebSocket 错误:", error);
      this.dispatch("error", error);
    };
  }

  // 自动重连逻辑
  handleReconnect() {
    if (this.isExplicitClose) return;
    this.clearReconnect();
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.calculateReconnectDelay();
      console.log(`尝试第 ${this.reconnectAttempts} 次重连... ${delay}`);
      this.reconnectTimer = setTimeout(() => this.connect(), delay);
    }
  }

  // 添加事件监听
  on(event, callback) {
    // console.log("----dispath listeners: ", this.listeners);
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  // 移除事件监听
  off(event, callback) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      this.listeners.set(
        event,
        callbacks.filter((cb) => cb !== callback)
      );
    }
  }

  // 触发事件
  dispatch(event, ...args) {
    // console.log("----dispath event: ", event);
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((cb) => cb(...args));
    }
  }

  // 发送消息
  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      try {
        this.socket.send(JSON.stringify(data));
      } catch (e) {
        console.error("发送消息失败:", e);
      }
    } else {
      console.error("WebSocket 未连接");
    }
  }

  startHeartbeat() {
    this.clearHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      this.checkConnection();
    }, this.heartbeatInterval);
  }
  // 检测连接状态
  checkConnection() {
    const diffTime = Date.now() - this.lastReceiveTime;
    if (diffTime > this.heartbeatInterval * 2) {
      console.warn("连接无响应，强制关闭");
      this.socket.close(); // 会触发onclose和重连逻辑
    }
  }

  // 清理资源
  clearup() {
    this.clearHeartbeat();
    this.clearReconnect();
  }

  // 清除重连定时器
  clearReconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  // 清除心跳定时器
  clearHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  parasePayload(data) {
    try {
      let msg = JSON.parse(data);
      return msg;
    } catch (e) {
      return data;
    }
  }

  // 主动关闭连接
  close() {
    this.clearup();
    if (this.socket) {
      this.isExplicitClose = true;
      console.log("关闭 websocket 连接");
      this.socket.close();
      this.socket = null;
    }
  }

  // 计算重连延迟（指数退避）
  calculateReconnectDelay() {
    const baseDelay = this.reconnectDelay;
    const maxDelay = 30000; // 最大延迟30秒
    return Math.min(
      maxDelay,
      baseDelay * Math.pow(2, this.reconnectAttempts - 1)
    );
  }
}

const websocket = new GlobalWebSocket();

// 实例化并导出（单例模式）
// 使用直接 this.$websocket.on('message', this.handleMessage); handle处理自己的消息逻辑

// 页面刷新或离开时关闭websocket
window.addEventListener("beforeunload", (event) => {
  websocket.close();
});
window.addEventListener("unload", () => {
  websocket.close();
});

export default websocket;
