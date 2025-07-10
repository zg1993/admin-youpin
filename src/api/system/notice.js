import request from '@/router/axios';

export const saveNotice = (data) => {
  return request({
    url: '/api/blade-system/promote/save',
    method: 'post',
    data
  })
}
export const getNotice = () => {
  return request({
    url: '/api/blade-system/promote/getPromote',
    method: 'get',
    
  })
}
