import request from "@/router/axios";

// 根据用户ID拿到风控信息
// id String 用户id
// isNew String 是否刷新用户风控数据
export function getUserRiskDetail(params) {
  return request({
    url: "/api/blade-order/clientrisk/getClientIdDetail",
    // url: "/blade-order/clientrisk/getClientIdDetail",
    method: "get",
    params,
  });
}

// 用户风控查询使用的接口 0806改
export function getRiskDetail(params) {
  return request({
    url: "/api/blade-order/clientrisk/getRiskIdDetail",
    method: "get",
    params,
  });
}

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-order/clientrisk/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const getDetail = (id, isNew) => {
  return request({
    url: "/api/blade-order/clientrisk/detail",
    method: "get",
    params: {
      id,
      isNew,
    },
  });
};

export const getDetailNew = (id, isNew) => {
  return request({
    url: "/api/blade-order/clientrisk/detail/new",
    method: "get",
    params: {
      id,
      isNew,
    },
  });
};

export const getDetailCall = (id, isNew) => {
  return request({
    url: "/api/blade-order/clientrisk/detail/call",
    method: "get",
    params: {
      id,
      isNew,
    },
  });
};

export const getDetailPersonalClaim = (id, isNew) => {
  return request({
    url: "/api/blade-order/clientrisk/detail/personal/claim",
    method: "get",
    params: {
      id,
      isNew,
    },
  });
};

export const getDetailBairong = (id, isNew) => {
  return request({
    url: "/api/blade-order/clientrisk/detail/bairong",
    method: "get",
    params: {
      id,
      isNew,
    },
  });
};

export const remove = (ids) => {
  return request({
    url: "/api/blade-order/clientrisk/remove",
    method: "post",
    params: {
      ids,
    },
  });
};

export const add = (row) => {
  return request({
    url: "/api/blade-order/clientrisk/submit",
    method: "post",
    data: row,
  });
};

export const update = (row) => {
  return request({
    url: "/api/blade-order/clientrisk/submit",
    method: "post",
    data: row,
  });
};
