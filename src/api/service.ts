/*
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-14 14:45:22
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-24 15:24:15
 * @Description: http拦截器
 */
import axios from 'axios'
import { message } from '@design-middle-center/fuse-design-vue'

export const service = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 100000,
  method: 'POST'
})

service.interceptors.request.use((config) => {
  // @ts-ignore
  config.headers = {
    ...config.headers,
    'Content-Type': 'application/json; charset=UTF-8'
  }
  return config
})

service.interceptors.response.use(
  (response) => {
    const res = response.data
    const { success, data } = res
    if (!success) {
      const errorMsg = res.message || '网络异常，请稍后再试。'
      message.error(errorMsg)
      return Promise.reject(new Error(errorMsg))
    }
    return data
  },
  (error) => {
    console.log('fetch error')
    message.error(error?.response?.data?.message || error.message)
    return Promise.reject(error)
  }
)

export default service
