import request, { service as http } from './request'
import { getHeaderParams } from '../utils/util'
// const ODIN_BASE_URL = import.meta.env.VITE_ODIN_BASE_URL

const api = {
  getData() {
    return request.get('/api/getData')
  },
  addUser() {
    return request.post('/addUser')
  },
  setThemeConfig(data) {
    return request.post('/api/setThemeConfig', data)
  },
  getThemeConfig(data) {
    return request.get('/api/getThemeConfig', data)
  }
}
export default api

export const getOdinTheme = (env) => {
  const headerParams = getHeaderParams('frontConfig/getByCode', 'code', '[odin]')
  console.log('headerParams...', headerParams)
  const baseMap = {
    dev: 'https://odin-chery-dev.mychery.com',
    sit: 'https://odin-chery-sit.mychery.com',
    uat: 'https://odin-uat.mychery.com',
    prod: 'https://odin.mychery.com'
  }
  return http({
    url: `${baseMap[env]}/api/config/frontConfig/getByCode`,
    params: {
      code: 'odin'
    },
    method: 'get',
    headers: {
      ...headerParams,
      'Content-Type': 'application/json; charset=UTF-8'
    }
  })
}

export const setOdinTheme = (data, env) => {
  const headerParams = getHeaderParams('frontConfig/saveOrEdit', 'code', '[odin]')
  console.log('headerParams...', headerParams)
  const baseMap = {
    dev: 'https://odin-chery-dev.mychery.com',
    sit: 'https://odin-chery-sit.mychery.com',
    uat: 'https://odin-uat.mychery.com',
    prod: 'https://odin-uat.mychery.com'
  }
  return http({
    url: `${baseMap[env]}/api/config/frontConfig/saveOrEdit`,
    method: 'post',
    data: {
      code: 'odin',
      ...data
    },
    params: {
      code: 'odin'
    },
    headers: {
      ...headerParams,
      'Content-Type': 'application/json; charset=UTF-8'
    }
  })
}
