<script setup>
import { useAdminStore } from '@/stores/admin'
import { logout } from '@/api/admin'
const adminStore = useAdminStore()
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()
const handleCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      logout().then(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        router.push('/auth/login')
        ElMessage.success('退出登录成功')
      })
    }).catch(() => {
      ElMessage.info('已取消退出登录')
    })
  }
}

</script>
<template>
  <div class="navbar">
    <!-- 导航栏 -->
    <div class="flex-box">
      <el-button @click="adminStore.toggleCollapse">
        <el-icon><Expand /></el-icon>
      </el-button>
      <p class="page-title">{{ route.meta.title }}</p>
    </div>
    <!-- 下拉菜单按钮 -->
    <div class="flex-box">
    <el-dropdown @command="handleCommand">
      <div class="flex-box">
        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"></el-avatar>
        <p class="user-name">admin</p>
        <el-icon>
          <arrow-down />
        </el-icon>
      </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.navbar{
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  border-bottom: 1px solid #e5e7ed;
  padding: 0 15px;
  .flex-box{
  display: flex;
  align-items: center;
  justify-content: center;
 }
 .page-title {
      margin-left: 20px;
      font-size: 26px;
      font-weight: bold;
      color: #1f2937;
  }
  .user-name {
        margin: 0 5px;
        font-weight: bold;
  }
}

</style>