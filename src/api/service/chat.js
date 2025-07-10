import request from "@/router/axios";

// export function getChatUserList(current, size, params = {}) {
export function getChatUserList(data = {}) {
  return request({
    url: "/api/blade-kefu/kefu/lastHistory",
    method: "post",
    data,
    // params: {
    // ...params,
    // current,
    // size,
    // },
  });
}

// export function getChatHistory(current, size, params = {}) {
export function getChatHistory(data) {
  return request({
    url: "/api/blade-kefu/kefu/chatHistory",
    method: "post",
    data,
  });
}

export function sendMsg(data) {
  return request({
    url: "/api/blade-kefu/kefu/send",
    method: "post",
    data,
  });
}
