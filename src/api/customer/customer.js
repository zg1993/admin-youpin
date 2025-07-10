import request from '@/router/axios';


export const blockIndex = (params) => {
  return request({
    url: '/api/blade-platform/index',
    method: 'get',
    params
  })
}
export const updateNotaryTemplate = (data) => {
  return request({
    url: '/api/blade-platform/twc/notary/template/update',
    method: 'POST',
    data
  })
}
export const resetTwcNotaryPlatform = (data) => {
  return request({
    url: '/api/blade-platform/twc/notary/reset',
    method: 'POST',
    data
  })
}
export const prepareTwcNotaryPlatform = (data) => {
  return request({
    url: '/api/blade-platform/twc/notary/prepare',
    method: 'POST',
    data
  })
}
export const createAuditOrder = (data) => {
  return request({
    url: '/api/blade-platform/twc/lease/audit/create',
    method: 'POST',
    data
  })
}
export const getList = (current, size, params) => {
  return request({
    url: '/api/blade-customer/customer/page',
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
    url: '/api/blade-customer/customer/detail',
    method: 'get',
    params: {
      id
    }
  })
}

export const remove = (ids) => {
  return request({
    url: '/api/blade-customer/customer/remove',
    method: 'post',
    params: {
      ids,
    }
  })
}

export const add = (row) => {
  return request({
    url: '/api/blade-customer/customer/save',
    method: 'post',
    data: row
  })
}

export const update = (row) => {
  return request({
    url: '/api/blade-customer/customer/update',
    method: 'post',
    data: row
  })
}
export const recharge = (row) => {
  return request({
    url: '/api/blade-customer/customer/recharge',
    method: 'post',
    data: row
  })
}

