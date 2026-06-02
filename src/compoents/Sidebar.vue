<script setup>
  import { useRouter } from 'vue-router'
  import { useAdminStore } from '@/stores/admin'
  const adminStore = useAdminStore()
  const router = useRouter()
  const handleOpen = (key, keyPath) => {
    console.log(key, keyPath)
  }
  const handleClose = (key, keyPath) => {
    console.log(key, keyPath) 
  }
  const iconUrl = new URL('@/assets/image/机器人.png', import.meta.url).href
</script>

<template>
  <el-aside :width="adminStore.isCollapsed ? '64px' : '264px'">
     <el-menu
        default-active="2"
        :collapse-transition="false"
        :collapse="adminStore.isCollapsed"
        @open="handleOpen"
        @close="handleClose"
        class="menu-style"
      >
        <div class="brand">
          <el-image style="width: 50px; height: 50px; margin-right: 10px;" 
          :src="iconUrl" 
           alt="logo" ></el-image>
          <div v-show="!adminStore.isCollapsed" class="info-card">
            <h1 class="brand-title">心理健康AI助手</h1>
            <p class="brand-subtitle">管理后台</p>
          </div>
        </div>
        <el-menu-item @click="router.push(`/back/${item.path}`)" v-for="item in router.options.routes[0].children" :key="item.path" :index="item.path">
          <el-icon><component :is="item.meta.icon" /></el-icon>
          <span>{{item.meta.title}}</span>
       </el-menu-item>
      </el-menu>
  </el-aside>
</template>

<style lang="scss" scoped>
.menu-style {
  height: 100%;
  .brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding:10px ;
  background-color: #fff;
  border-bottom: 1px solid #e5e7ed;
  .info-card {
    .brand-title {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 5px;
      color: #1f2937;
    }
    .brand-subtitle {
      font-size: 14px;
      color: #6b6b6b;
    }
  }
 }
}
</style>