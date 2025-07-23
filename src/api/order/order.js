import request from "@/router/axios";

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-order/new/order/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};
// 优品花订单列表
export const getListYph = (current, size, params) => {
  return request({
    url: "/api/blade-order/order/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};
export const getListApproval = (current, size, params) => {
  return request({
    url: "/api/blade-order/order/waitingExamine/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const approvalOrder = (data) => {
  return request({
    url: "/api/blade-order/order/audit",
    method: "post",
    data,
  });
};

export const getDetail = (id) => {
  return request({
    url: "/api/blade-order/new/order/detail",
    method: "get",
    params: {
      id,
    },
  });
};

export const remove = (ids) => {
  return request({
    url: "/api/blade-order/order/remove",
    method: "post",
    params: {
      ids,
    },
  });
};
/**
 * 审核通过
 * @param orderId
 * @returns {*}
 */
export const audit = (orderId, examineId) => {
  return request({
    url: "/api/blade-order/new/order/audit",
    method: "post",
    params: {
      orderId,
      examineId,
    },
  });
};

/**
 * 审核通过(二审审核通过)
 * @param orderId
 * @returns {*}
 */
export const auditSecond = (params) => {
  return request({
    url: "/api/blade-order/new/order/audit",
    method: "post",
    params,
  });
};

/**
 * 审核拒绝
 * @param orderId
 * @returns {*}
 */
export const refused = ({ orderId, examineId, note, type }) => {
  return request({
    url: "/api/blade-order/new/order/refused",
    method: "post",
    params: {
      orderId,
      examineId,
      note,
      type,
    },
  });
};

/**
 * 买断审核通过
 * @param orderId
 * @returns {*}
 */
export const auditBuyout = (orderId, depositType) => {
  return request({
    url: "/api/blade-order/order/auditBuyout",
    method: "post",
    params: {
      orderId,
      depositType,
    },
  });
};

/**
 * 归还审核通过
 * @param orderId
 * @returns {*}
 */
export const auditReturn = (orderId, examineId) => {
  return request({
    url: "/api/blade-order/order/auditReturn",
    method: "post",
    params: {
      orderId,
    },
  });
};

/**
 * 归还审核拒绝
 * @param orderId
 * @returns {*}
 */
export const returnRefused = (orderId, examineId) => {
  return request({
    url: "/api/blade-order/order/returnRefused",
    method: "post",
    params: {
      orderId,
    },
  });
};

/**
 * 买断审核拒绝
 * @param orderId
 * @returns {*}
 */
export const buyoutRefused = (orderId, examineId) => {
  return request({
    url: "/api/blade-order/order/buyoutRefused",
    method: "post",
    params: {
      orderId,
    },
  });
};

export const add = (row) => {
  return request({
    url: "/api/blade-order/order/submit",
    method: "post",
    data: row,
  });
};

export const update = (row) => {
  return request({
    url: "/api/blade-order/new/order/update",
    method: "post",
    data: row,
  });
};

export const entryForm = (row) => {
  return request({
    url: "/api/blade-order/order/entryForm",
    method: "post",
    data: row,
  });
};

export const expressList = (orderId) => {
  return request({
    url: "/api/blade-order/new/order/expressList",
    method: "Post",
    params: {
      orderId,
    },
  });
};

export const allotTenant = (ids, tenantId) => {
  return request({
    url: "/api/blade-order/new/order/allot/tenant",
    method: "post",
    params: {
      ids,
      tenantId,
    },
  });
};

export const cancle = (orderId) => {
  return request({
    url: "/api/blade-order/new/order/cancle",
    method: "Post",
    params: {
      orderId,
    },
  });
};

//手动发送签约短信
export const sendContractMsgapi = (data) => {
  return request({
    url: "/api/blade-order/new/order/create",
    method: "get",
    params: {
      ...data,
    },
  });
};

export const download = (contractNo) => {
  return request({
    url: "/api/blade-order/order/download",
    method: "get",
    params: {
      contractNo,
    },
  });
};

/**
 * 撤换按钮
 * @param orderId
 * @param typeId
 * @param status
 * @returns {*}
 */
export const changeBt = (orderId, typeId, status) => {
  return request({
    url: "/api/blade-order/order/changeBt",
    method: "post",
    params: {
      orderId,
      typeId,
      status,
    },
  });
};

export const settlement = (data) => {
  return request({
    url: "/api/blade-order/order/settlement",
    method: "post",
    data: data,
  });
};

export const received = (orderId, clientId) => {
  return request({
    url: "/api/blade-order/new/order/received",
    method: "post",
    params: {
      orderId,
      clientId,
    },
  });
};

export const black = (orderId, clientId) => {
  return request({
    url: "/api/blade-order/order/black",
    method: "post",
    params: {
      orderId,
      clientId,
    },
  });
};

export const homeStatistics = () => {
  return request({
    url: "/api/blade-order/new/order/homeStatistics",
    method: "get",
    params: {},
  });
};

export const orderTab = (params = {}) => {
  return request({
    url: "/api/blade-order/new/order/orderTab",
    method: "get",
    params,
  });
};

export const getOrderList = (current, size, params) => {
  return request({
    url: "/api/blade-order/new/order/orderList",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const exportOrder = (current, size, params) => {
  return request({
    url: "/api/blade-order/order/export-order",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const calls = (clientId) => {
  return request({
    url: "/api/blade-order/new/order/calls",
    method: "get",
    params: {
      clientId,
    },
  });
};

// 后管订单明细中修改订单的套餐信息
export const changeInstallThaliInfo = (params) => {
  return request({
    url: "/api/blade-order/new/order/changeInstallThaliInfo",
    method: "post",
    data: params,
    // params: params
  });
};
