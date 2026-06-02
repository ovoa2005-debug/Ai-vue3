import { request } from '@/utils/request'

export const adminLogin = (data) => {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}

export const categoryList = () => {
  return request({
    url: '/knowledge/category/tree',
  })
}

export const articlePage = (params) => {
  return request({
    url: '/knowledge/article/page',
    params
  })
}

export const uploadFile = (file, businessInfo) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')
  return request({
    url: '/file/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export const createArticle = (data) => {
  return request({
    url: '/knowledge/article',
    method: 'post',
    data
  })
}

export const getUpdateArticle = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'get',
  })
}

export const UpdateArticle = (id, data) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'put',
    data
  })
}

export const changeArticleStatus = (id, status) => {
  return request({
    url: `/knowledge/article/${id}/status`,
    method: 'put',
    data: {
      status
    }
  })
}
export const deleteArticle = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'delete',
  })
}

export const consultationList = (params) => {
  return request({
    url: `/psychological-chat/sessions`,
    method: 'get',
    params
  })
}

export const sessionDetail = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'get',
  })
}

export const emotionalLog = (params) => {
  return request({
    url: `/emotion-diary/admin/page`,
    method: 'get',
    params
  })
}


export const deleteEmotionalLog = (id) => {
  return request({
    url: `/emotion-diary/admin/${id}`,
    method: 'delete',
  })
}

export const getAnalyticsOverview = () => {
  return request({
    url: `/data-analytics/overview`,
    method: 'get',
  })
}

export const logout = () => {
  return request({
    url: '/user/logout',
    method: 'post',
  })
}


