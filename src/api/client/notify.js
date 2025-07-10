import request from "@/router/axios";

// 更新消息状态
export function upateNotifyStatus(data) {
  return request({
    url: "/api/socket/message/update",
    method: "post",
    data,
  });
}

// 查询当前用户消息
export function getNotifyList(params = {}) {
  return request({
    url: "/api/socket/message/current/list",
    method: "get",
    params,
  });
}
