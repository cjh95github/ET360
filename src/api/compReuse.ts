/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-05-09 15:32:05
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @LastEditTime: 2025-05-22 14:03:17
 * @Description:
 */
import service from './service'
const basePath = `/api/lib-stats`
const baseMap = {
  dev: 'http://172.25.169.20:32991' + basePath,
  sit: 'https://superstar.mychery.com:6443' + basePath,
  uat: 'https://superstar.mychery.com:6443' + basePath,
  prod: 'https://superstar.mychery.com:6443' + basePath
}
const isDev = process.env.NODE_ENV === 'development'
baseMap.dev = isDev ? baseMap.prod : baseMap.prod
export default {
  /**
   * 获取所有项目的组件库使用情况
   * @param params
   */
  getAllProjectsLibUsages: (params) => {
    return service({
      url: `${baseMap.dev}/getAllProjectsLibUsages`,
      params,
      method: 'get'
    })
  },
  /**
   * 根据组件库名称获取所有项目最近一次提交的统计数据
   * @param params
   */
  getLatestStatsByLibName: (params) => {
    return service({
      url: `${baseMap.dev}/getLatestStatsByLibName`,
      params,
      method: 'get'
    })
  },
  /**
   * 获取所有项目的数据
   * @param params
   */
  getAllProjectsData: (params) => {
    return service({
      url: `${baseMap.dev}/getAllProjectsData`,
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
  }
}
