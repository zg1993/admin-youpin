import request from "@/router/axios";

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-thestartai/thestartai/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};
// export const remove = (ids) => {
//   return request({
//     url: "/api/blade-report/report/rest/remove",
//     method: "post",
//     params: {
//       ids,
//     },
//   });
// };
