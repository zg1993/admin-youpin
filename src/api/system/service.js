import request from '@/router/axios';

export const saveService = (data) => {
  return request({
    url: '/api/blade-system/contact/save',
    method: 'post',
    data
  })
}
export const getService = () => {
  return request({
    url: '/api/blade-system/contact/getOne',
    method: 'get',
    
  })
}
