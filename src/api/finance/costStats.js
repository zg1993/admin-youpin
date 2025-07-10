import request from "@/router/axios";

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-client/cost/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};
export function getStatsCost(params = {}) {
  return request({
    url: "/api/blade-client/cost/statisticsCostType",
    method: "get",
    params,
  });
}
