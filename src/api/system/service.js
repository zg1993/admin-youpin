import request from "@/router/axios";

export const saveService = (data) => {
  return request({
    url: "/api/blade-system/contact/save",
    method: "post",
    data,
  });
};
export const getService = () => {
  return request({
    url: "/api/blade-system/contact/getOne",
    method: "get",
  });
};

export const getServiceList = (current, size, params) => {
  return request({
    url: "/api/blade-system/contact/list",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const deleteService = (ids) => {
  return request({
    url: "/api/blade-system/contact/remove",
    method: "post",
    params: { ids },
  });
};
