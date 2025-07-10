import request from "@/router/axios";

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-channel/channel/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

//渠道商统计
export function getChanneStatList(current, size, params) {
  return request({
    url: "/api/blade-channel/channel/client/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

export const getOrderList = (current, size, params) => {
  return request({
    url: "/api/blade-channel/channel/orderList",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const getDetail = (id) => {
  return request({
    url: "/api/blade-channel/channel/detail",
    method: "get",
    params: {
      id,
    },
  });
};

export const remove = (ids) => {
  return request({
    url: "/api/blade-channel/channel/remove",
    method: "post",
    params: {
      ids,
    },
  });
};

export const add = (row) => {
  return request({
    url: "/api/blade-channel/channel/submit",
    method: "post",
    data: row,
  });
};

export const update = (row) => {
  return request({
    url: "/api/blade-channel/channel/submit",
    method: "post",
    data: row,
  });
};

export const putChannelHtml = (row) => {
  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  };
  return request({
    url: "/api/blade-resource/oss/endpoint/put-bucket-file-by-name",
    method: "POST",
    data: row,
    header: {
      "Content-Type":
        "multipart/form-data; boundary=----WebKitFormBoundaryVCFSAonTuDbVCoAN",
    },
  });
};

export const setChannelHtml = (row) => {
  return request({
    url: "/api/blade-channel/channel/setChannelHtml",
    method: "post",
    data: row,
  });
};

export const appVersion = () => {
  return request({
    url: "/api/blade-channel/channel/app_version",
    method: "get",
    params: {},
  });
};

//设置APP版本更新
export const updateVersion = (data) => {
  return request({
    url: "/api/blade-channel/channel/app_version/update",
    method: "post",
    data: data,
  });
};

// 渠道商报表
export function getChanneStatListByDays(current, size, params) {
  return request({
    // url: "/api/blade-channel/channelStatisticsDay/list",
    // url: "/api/blade-channel/channelstatisticsDay/list",
    url: "/api/blade-channel/channelstaTisticsDay/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

// 设置渠道列表启用、停用状态
export const setChannelStatus = (params) => {
  return request({
    url: "/api/blade-channel/channel/setEffectState",
    method: "get",
    params,
  });
};
