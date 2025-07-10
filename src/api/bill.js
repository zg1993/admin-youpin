import request from "@/router/axios";

//手动代扣
export const directPay = (data) => {
  return request({
    url: "/api/hft/quickPay/directPay",
    method: "post",
    data: data,
  });
};

// 修改分期金额
export const amountApply = (data) => {
  return request({
    url: "/api/channel/orderPay/modify/amountApply",
    method: "get",
    params: data,
  });
};

//申请线下履约
export function offlinePromiseApply(data) {
  return request({
    url: "/api/channel/orderPay/offlinePerformance",
    method: "get",
    params: data,
  });
}

//完结账单
export function endBiillApply(data) {
  return request({
    url: "/api/channel/orderPay/completeBillApply",
    method: "get",
    params: data,
  });
}
//延迟到期账单申请
export function delayBillApply(data) {
  return request({
    url: "/api/channel/orderPay/delayBillExprApply",
    method: "get",
    params: data,
  });
}

// 针对每期账单可以拆分子账单
export const billSplit = (data) => {
  return request({
    url: "/api/channel/orderPay/billSplit",
    method: "post",
    data: data,
  });
};

//线上流水明细
export function getOnlineDetailList(current, size, params) {
  return request({
    url: "/api/channel/orderPay/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

//线上流水明细金额统计
export function getOnlineMoneyStats(params = {}) {
  return request({
    url: "/api/channel/orderPay/onLine/statistAmount",
    method: "get",
    params,
  });
}

//线下流水明细金额统计
export function getOfflineMoneyStats(params = {}) {
  return request({
    url: "/api/channel/orderPay/offLine/statistAmount",
    method: "get",
    params,
  });
}

//   MODIFY_BILL_AMOUNT("修改账单分期金额", "1"),
//   DELAY_BILL_EXPIRA("延迟账单到期", "2"),
//   COMPLETE_BILL("完结账单", "3"),
//   OFFLINE_PERFORMANCE("线下履约", "4");
//线下履约列表
export function getCommonBillList(current, size, params) {
  return request({
    url: "/api/channel/orderPay/applyRecord/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

// 账单金额变更申请、延迟账单到期、完结账单、线下履约记录审批(申请列表的操作栏 审批操作)
// params = {applyId, approvalResult, approvedType,reason}
// approvedType1:修改账单分期金额 2:延迟账单到期 3:完结账单 4:线下履约
// approvalResult审批状态 APPROVED,REJECTED
export function approveBillRecord(params) {
  return request({
    url: "/api/channel/orderPay/approvedRecord",
    method: "get",
    params,
  });
}

// 线下流水明细数据接口
export function getOfflineDetailList(current, size, params) {
  return request({
    url: "/api/channel/orderPay/applyRecord/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}
