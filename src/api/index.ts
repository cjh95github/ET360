import request from './request'
const api = {
    getData() {
        return request.get('/api/getData')
    }
}
export default api
