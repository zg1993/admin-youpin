// 获取一些常用的数据字典api

import request from "@/router/axios";

export function getChannelList(params = {}) {
  return request({
    url: "/api/blade-channel/channel/dict/list",
    method: "get",
    params,
  });
}
// dictionary
export function getCommonDict(params = {}) {
  return request({
    url: "/api/blade-system/dict/dictionary",
    method: "get",
    params,
  });
}


//获取字典指定的key
export function getRichText(params = {}) {
  return request({
    url: "/api/blade-system/dict/getRichText",
    method: "get",
    params,
  });
}


//设置字典指定的值
export function updateRichText(params = {}) {
  return request({
    url: "/api/blade-system/dict/updateRichText",
    method: "post",
    data:params,
  });
}
