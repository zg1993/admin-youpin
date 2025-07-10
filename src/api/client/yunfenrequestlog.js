import request from '@/router/axios';

export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-client/yunfenrequestlog/list',
    method: 'get',
    params: {
      ...params,
      current,
      size,
    }
  })
}

export const getDetail = (id) => {
  return request({
    url: '/api/blade-client/yunfenrequestlog/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-client/yunfenrequestlog/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-client/yunfenrequestlog/submit',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-client/yunfenrequestlog/submit',
    method: 'post',
    data: row
  })
}

