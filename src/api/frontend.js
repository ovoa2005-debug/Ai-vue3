import { request } from '@/utils/request'

export const register = (data) => {
  return request({
    url: '/user/add',
    method: 'post',
    data
  })
}

export const startSession = (data) => {
  return request({
    url: '/psychological-chat/session/start',
    method: 'post',
    data
  })
}

export const theSessionList = (params) => {
  return request({
    url: '/psychological-chat/sessions',
    method: 'get',
    params
  })
}

export const deleteSession = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}`,
    method: 'delete'
  })
}

export const getSessionDetail = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'get'
  })
}

export const addEmotionDiary = (data) => {
  return request({
    url: '/emotion-diary',
    method: 'post',
    data
  })
}

export const getKnowledgeList = (params) => {
  return request({
    url: '/knowledge/article/page',
    method: 'get',
    params
  })
}

export const getKnowledgeDetail = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'get'
  })
}