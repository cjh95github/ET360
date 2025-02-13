import request, { service as http } from './request'
import { getHeaderParams } from '../utils/util'
const ODIN_BASE_URL = import.meta.env.VITE_ODIN_BASE_URL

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

export const getOdinTheme = () => {
  const headerParams = getHeaderParams('frontConfig/getByCode', 'code', '[odin]')
  console.log('headerParams...', headerParams)
  return http({
    url: `${ODIN_BASE_URL}/api/config/frontConfig/getByCode`,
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

export const setOdinTheme = (data) => {
  const headerParams = getHeaderParams('frontConfig/saveOrEdit', 'code', '[odin]')
  console.log('headerParams...', headerParams)
  return http({
    url: `${ODIN_BASE_URL}/api/config/frontConfig/saveOrEdit`,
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
