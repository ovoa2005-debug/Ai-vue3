<template>
  <div class="container">
    <div class="title">
        <div class="title-text">
            <h2>创建您的用户</h2>
            <p>请填写注册信息</p>
        </div>
    </div>
    <div class="form-container">
        <el-form label-position="top" :model="formData" :rules="rules" ref="formRef" label-width="120px">
            <el-form-item label="用户名" prop="username" size="large">
                <el-input v-model="formData.username" placeholder="请输入用户名"></el-input>
            </el-form-item>
            <el-form-item label="密码" prop="password" size="large">
                <el-input v-model="formData.password" placeholder="请输入密码" type="password" show-password></el-input>
            </el-form-item>
            <el-form-item label="确认密码" prop="confirmPassword" size="large"> 
                <el-input v-model="formData.confirmPassword" placeholder="请输入确认密码" type="password" show-password></el-input>
            </el-form-item>
            <el-form-item label="邮箱" prop="email" size="large">
                <el-input v-model="formData.email" placeholder="请输入邮箱"></el-input>
            </el-form-item>
            <el-form-item label="昵称" prop="nickname" size="large">
                <el-input v-model="formData.nickname" placeholder="请输入昵称"></el-input>
            </el-form-item>
            <el-form-item label="手机号" prop="phone" size="large">
                <el-input v-model="formData.phone" placeholder="请输入手机号"></el-input>
            </el-form-item>
            <el-form-item label="性别" prop="gender">
                <el-radio-group v-model="formData.gender">
                    <el-radio label="0">男</el-radio>
                    <el-radio label="1">女</el-radio>
                </el-radio-group>
            </el-form-item>
            <el-form-item>
                <el-button class="btn" type="primary" size="large" @click="submitForm(formRef)">注册</el-button>
            </el-form-item>
        </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { register } from '@/api/frontend'
import { ElMessage } from 'element-plus'
import router from '@/router'

const formData = ref({
    "username": "",
    "email": "",
    "nickname": "",
    "phone": "",
    "password": "",
    "confirmPassword": "",
    "gender": 0,
    "userType": 1
})

const rules = ref({
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ],
    confirmPassword: [
        { required: true, message: '请确认密码', trigger: 'blur' }
    ],
    email: [
        { required: true, message: '请输入邮箱', trigger: 'blur' }
    ]
})

const formRef = ref(null)

const submitForm = async (formEl) => {
    await formEl.validate((valid) => {
        register(formData.value).then(res => {
          if(res.code==="BUSINESS_ERROR"){
            ElMessage.error(res.msg)
            return
          }
          ElMessage.success(res.msg)
          router.push('/auth/login')
        })
    })
}
</script>
<style lang="scss" scoped>
.container {
    width: 420px;
    max-width: 100%;
    .flex-box {
        display: flex;
        align-items: center;
    }
    .title {
        .title-text {
            text-align: center;
            h2 {
                font-size: 36px;
                margin-bottom: 10px;
            }
            p {
                font-size: 18px;
                color: #6b7280;
            }
        }
    }
    .form-container {
        margin-top: 30px;
        .btn {
            margin-top: 20px;
            width: 100%;
        }
        .footer {
            padding: 30px;
            text-align: center;
        }
    }
}
</style>