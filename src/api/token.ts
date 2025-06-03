/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-09 15:32:05
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @LastEditTime: 2025-05-22 14:03:17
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
  },
  updateToken: (data) => {
    return service({
      url: '/api/updateToken',
      data,
      method: 'post'
    })
  },
  removeToken: (data) => {
    return service({
      url: '/api/removeToken',
      data,
      method: 'post'
    })
  },
}
