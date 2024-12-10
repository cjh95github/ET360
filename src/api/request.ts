import axios from 'axios';

const service = axios.create({
  baseURL: 'http://localhost:7001',
});

service.interceptors.request.use( config => {
    return config
})

service.interceptors.response.use( response => {
    return response.data
}, error => {
    console.log('fetch error')
    return Promise.reject(error.response)
})

export default service
