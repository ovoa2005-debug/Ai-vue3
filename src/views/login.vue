<script setup>
import { reactive, ref, } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { adminLogin} from '@/api/admin'

const router = useRouter()
const formData = reactive({
  username: '',
  password: ''
})

const ruleFormRef = ref()
const rules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
})

const submitForm = async () => {
  if(!ruleFormRef.value) return
  await ruleFormRef.value.validate((valid, fields) => {
    if(valid) {
      adminLogin(formData).then(res => {
        if(!res || !res.token) {
          ElMessage.error(res?.msg || res?.message || '登录失败，请检查用户名和密码')
          return
        }
        localStorage.setItem('token', res.token)
        localStorage.setItem('userInfo', JSON.stringify(res.userInfo))
        if(res.userInfo.userType === 2) {
          router.push('/back')
        } 
        if(res.userInfo.userType === 1) {
          router.push('/')
        }
      }).catch(error => {
        ElMessage.error('登录失败：' + (error.message || '网络错误'))
      })
    }
  })
}
</script>

<template>
  <div class="container">
    <h2 class="title">
      <div class="back-home" @click="router.push('/back')">
        <el-icon><Back /></el-icon>
        <span>返回首页</span>
      </div>
      <div class="title-text">
        <h2>登录您的帐户</h2>
        <p>请输入您的登录信息</p>
      </div>
    </h2>
    <div class="form-container">
      <el-form :model="formData" ref="ruleFormRef" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" size="large" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" size="large" placeholder="请输入密码" show-password type="password"></el-input>
        </el-form-item>
        <div class="btn">
          <el-button type="primary" size="large" @click="submitForm(ruleFormRef)">登录</el-button>
        </div>
        <div class="footer">
          <p>还没有账户？</p>
          <div>
            <el-link type="primary" size="large" @click="router.push('/register')">去注册</el-link>
          </div>
        </div>
      </el-form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .container {
    width: 384px;
    .title {
      .back-home{
        margin-bottom: 60px;
      }
      .title-text {
        text-align: center;
        h2 {
          font-size: 36px;
          margin-bottom: 10px;
        }
        p{
          font-size: 18px;
          color: #666;
        }
        
      }
    }
    .form-container {
      margin-top: 30px;
      .btn {
          width: 100%;
          margin-top: 40px;
          .el-button {
            width: 100%;
          }
        }
        .footer {
          text-align: center;
          padding: 30px 0 10px;
          margin-top: 10px;
          p {
            margin: 0;
            font-size: 14px;
            color: #999;
          }
        }
      }
    }

</style>