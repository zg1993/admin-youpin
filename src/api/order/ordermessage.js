import request from '@/router/axios';


//获得订单消息通知
export const getLastOrderExamine = (params) => {    
    return request({
      url: '/api/blade-audit/orderexamine/getLastOrderExamine',
      method: 'get',
      params: {
        ...params,
      }
    })
}