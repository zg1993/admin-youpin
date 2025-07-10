import request from "@/router/axios";

export const getList = (current, size, params) => {
  return request({
    url: "/api/blade-goods/new/goods/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
};

export const getDetail = (id) => {
  return request({
    url: "/api/blade-goods/new/goods/detail",
    method: "get",
    params: {
      id,
    },
  });
};

export const remove = (ids) => {
  return request({
    url: "/api/blade-goods/new/goods/delete",
    method: "post",
    params: {
      ids,
    },
  });
};

export const add = (row) => {
  return request({
    url: "/api/blade-goods/new/goods/submit",
    method: "post",
    data: row,
  });
};

export const saveOrUpdate = (row) => {
  return request({
    url: "/api/blade-goods/new/goods/saveOrUpdate",
    method: "post",
    data: row,
  });
};

export const tabs = () => {
  return request({
    url: "/api/blade-goods/goods/tabs",
    method: "get",
  });
};

export const update = (row) => {
  return request({
    url: "/api/blade-goods/new/goods/submit",
    method: "post",
    data: row,
  });
};

export function saveGiftGoods(data) {
  return request({
    url: "/api/blade-goods/activityProduct/saveOrUpdateActivityProduct",
    method: "post",
    data: data,
  });
}
