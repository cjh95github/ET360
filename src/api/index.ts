import request from './request'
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
