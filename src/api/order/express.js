import request from "@/router/axios";

// 修改发货地址信息
export const modifyExpressAddress = (data) => {
  return request({
    url: "/api/blade-express/sendgoods/replaceAddress",
    method: "post",
    data,
  });
};
