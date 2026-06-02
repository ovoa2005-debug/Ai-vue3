import axios from 'axios'
import router from '@/router'
import { ElMessage } from 'element-plus'

export const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})

//请求拦截器
request.interceptors.request.use(
  config => {
    // 可以获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['token'] = token
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)
// 响应拦截器
request.interceptors.response.use(
  response => {
    const { data, config } = response
    if (data.code === 200) {
      return data.data
    } else {
      if (data.code === -1) {
        if (config.url.includes('/login')) {
          ElMessage.error(data.msg || '登录过期，请重新登录')
          return Promise.reject('网络请求失败')
        } else {
          ElMessage.error(data.msg || '登录过期，请重新登录')
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          router.push('/login')
        }
      } else {
        // 处理其他状态码，直接返回数据
        return data.data || data
      }
    }
  },
  error => {
    console.log('请求错误:', error)
    ElMessage.error('网络请求失败，请稍后重试')
    return Promise.reject(error)
  }
)
