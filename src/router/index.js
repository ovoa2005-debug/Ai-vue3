import { createRouter, createWebHistory } from 'vue-router'
import BackLayout from '@/compoents/BackendLayout.vue'
import FrontendLayout from '@/compoents/FrontendLayout.vue'
const backendRoutes = [
  {
    path: '/back',
    redirect: '/back/dashboard',
    name: 'backend',
    component: BackLayout,
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/dashboard.vue'),
        meta: {
          title: '数据分析',
          icon: 'PieChart'
        }
      },
      {
        path: 'knowledge',
        name: 'knowledge',
        component: () => import('@/views/knowledge.vue'),
        meta: {
          title: '知识文章',
          icon: 'Message'
        }
      },
      {
        path: 'consultations',
        name: 'consultations',
        component: () => import('@/views/consultations.vue'),
        meta: {
          title: '咨询记录',
          icon: 'ChatLineSquare'
        }
      },
      {
        path: 'emotional',
        name: 'emotional',
        component: () => import('@/views/emotional.vue'),
        meta: {
          title: '情绪日志',
          icon: 'User'
        }
      }
    ]
  },
  {
    path: '/auth',
    component: () => import('@/compoents/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('@/views/login.vue'),
        meta: {
          title: '登录',
        }
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('@/views/register.vue'),
        meta: {
          title: '注册',
        }
      }
    ]
  },
]
const frontendRoutes = [
  {
    path: '/',
    component: FrontendLayout,
    meta: {
      title: '首页',
    },
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/home.vue'),
      },
      {
        path: 'consultation',
        name: 'consultation',
        component: () => import('@/views/consultation.vue'),
        meta: {
          title: 'AI咨询',
        }
      },
      {
        path: 'emotion-diary',
        name: 'emotion-diary',
        component: () => import('@/views/emotionDiary.vue'),
        meta: {
          title: '情绪日志',
        }
      },
      {
        path: 'knowledge',
        name: 'knowledge',
        component: () => import('@/views/frontendKnowledge.vue'),
        meta: {
          title: '知识文章',
        }
      },
      {
        path: 'knowledge/article/:id',
        name: 'article-detail',
        component: () => import('@/views/articleDetail.vue'),
        props: true,
      },
    ]
  }
]
const router = createRouter({
  history: createWebHistory(),

  routes: [
    ...backendRoutes,
    ...frontendRoutes,
  ],
})
// 路由守卫
// 登录后才能访问后台路由
router.beforeEach((to, from) => {
  const token = localStorage.getItem('token')
  if (token) {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'))
    if (userInfo.userType === 2) {
      if (to.path.startsWith('/back')) {
        return true
      } else {
        return '/back/dashboard'
      }
    } else if (userInfo.userType === 1) {
      if (to.path.startsWith('/back') || to.path.startsWith('/auth')) {
        return '/'
      } else {
        return true
      }
    } else {
      return '/auth/login'
    }
  } else {
    if (to.path.startsWith('/back')) {
      return '/auth/login'
    } else {
      return true
    }
  }
})
export default router
