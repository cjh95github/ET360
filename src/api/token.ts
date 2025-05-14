/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-09 15:32:05
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-14 10:24:48
 * @Description:
 */
import service from './service'

export default {
  queryTokens: (params) => {
    return service({
      url: '/api/queryTokens',
      params,
      method: 'get'
    })
  },
  addToken: (data) => {
    return service({
      url: '/api/addToken',
      data,
      method: 'post'
    })
  }
}
