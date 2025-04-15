/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-14 15:23:48
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-14 19:07:06
 * @Description:
 */
import service from './service'

export default {
  addTheme: (data) => {
    return service({
      url: `/api/addThemeConfig`,
      data,
      method: 'post',
      headers: {
        token: data.token || sessionStorage.getItem('token')
      }
    })
  },
  editTheme: (data) => {
    return service({
      url: `/api/updateThemeConfig`,
      data,
      method: 'post',
      headers: {
        token: data.token || sessionStorage.getItem('token')
      }
    })
  },
  getThemeList: (params) => {
    return service({
      url: `/api/getThemeList`,
      params,
      method: 'get'
    })
  },
  getThemeConfig: (params) => {
    return service({
      url: `/api/getThemeConfig`,
      params,
      method: 'get'
    })
  }
}
