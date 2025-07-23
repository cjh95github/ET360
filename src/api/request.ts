import axios from 'axios'

export const service = axios.create({
  //baseURL: import.meta.env.VITE_API_URL
  baseURL: 'https://sit-fuse.mychery.com', // Assuming the API is served from the same origin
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
    return response.data
  },
  (error) => {
    console.log('fetch error')
    return Promise.reject(error)
  }
)
// 封装 GET 请求
const get = (url, params = {}, config = {}) => {
  return service.get(url, { ...config, params })
}

// 封装 POST 请求
const post = (url, data = {}, config = {}) => {
  console.log("发出请求:"+config);
  return service.post(url, data, config)
}

// 暴露 request 对象
const request = {
  get,
  post
}

export default request
