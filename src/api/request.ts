import axios from 'axios'

const service = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

service.interceptors.request.use((config) => {
  return config
})

service.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.log('fetch error')
    return Promise.reject(error.response)
  }
)
// 封装 GET 请求
const get = (url, params = {}, config = {}) => {
  return service.get(url, { ...config, params })
}

// 封装 POST 请求
const post = (url, data = {}, config = {}) => {
  return service.post(url, data, config)
}

// 暴露 request 对象
const request = {
  get,
  post
}

export default request
