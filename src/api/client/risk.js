import request from "@/router/axios";

export function getList(current, size, params) {
  return request({
    url: "/api/blade-order/clientrisk/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}
