import request from "@/router/axios";

export function getListDishonest(current, size, params) {
  return request({
    url: "/api/client/dishonest/page",
    method: "get",
    params: {
      ...params,
      current,
      size,
    },
  });
}

export function getDetailDishonest(id) {
  return request({
    url: "/api/client/dishonest/detail",
    method: "get",
    params: {
      id,
    },
  });
}

export function updateDishonest(data) {
  return request({
    url: "/api/client/dishonest/saveOrUpdate   ",
    method: "post",
    data,
  });
}

export function deleteDishonest(ids) {
  return request({
    url: "/api/client/dishonest/remove",
    method: "post",
    params: { ids },
  });
}
