import request from "@/router/axios";

export function getListTeleUnsale(current, size, params) {
  return request({
    url: "/api/electric/sales/order/noSale/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

export function getListTeleSale(current, size, params) {
  return request({
    url: "/api/electric/sales/order/waitingSale/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

// 手动批量分配客户
export function assignClient(data) {
  return request({
    url: "/api/electric/sales/order/allocate",
    method: "post",
    data,
  });
}

// 修改电销已分配
export function updateTeleRemarks(data) {
  return request({
    url: "/api/electric/sales/order/update",
    method: "post",
    data,
  });
}

//获取备注信息列表
export function getListTeleRemarks(current, size, params) {
  return request({
    url: "/api/electric/sales/order/content/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

// 电销统计报表
export function getStatsTeleSale(params = {}) {
  return request({
    url: "/api/electric/sales/order/saleStatistics",
    method: "get",
    params,
  });
}
