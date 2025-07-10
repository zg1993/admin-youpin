import request from "@/router/axios";

// 获取所有优惠券列表
// export const getAllOrderInfo = (current, size, params) => {
export const getAllOrderInfo = (params) => {
  return request({
    // url: "/api/cardCoupons/getAllOrderInfo",
    url: "/api/jie/coupon/goods/list",
    method: "get",
    params: {
      ...params,
      // current,
      // size,
    },
  });
};

//支付宝账号查询
export const alipayAccountSearch = (mobile, goodsId) => {
  return request({
    url: "/api/jie/coupon/other/getAlipayAccount",
    method: "get",
    params: {
      mobile,
      goodsId,
    },
  });
};

//充值
export const rechargeCoupons = (data) => {
  return request({
    url: "/api/jie/coupon/order/create",
    method: "post",
    data,
  });
};

//消费券列表
export const getCouponsList = (params) => {
  return request({
    url: "/api/jie/coupon/list",
    method: "get",
    params: {
      ...params,
    },
  });
};

// 余额查询
export function getCouponsBalance(customerOrderNo) {
  return request({
    url: "/api/jie/coupon/customer/balance",
    method: "get",
    params: {
      customerOrderNo,
    },
  });
}
