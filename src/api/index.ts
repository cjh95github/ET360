import request, { service as http } from './request'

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
  loginOdin(data) {
    return request.post('/api/loginToOdin', data)
  },
  getThemeConfig(data) {
    return request.get('/api/getThemeConfig', data)
  },
  uploadImage(data,config) {
    console.log('Uploading image with data:', data,config);
    return request.post('/api/uploadImg', data,config)
  }
}
export default api
