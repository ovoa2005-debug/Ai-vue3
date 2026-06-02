<script setup>
import { ref } from 'vue'
const robotUrl = new URL('@/assets/image/robot-fill.png', import.meta.url).toString()

</script>

<template>
  <div class="auth-layout">
    <div class="left-section">
      <div class="content">
        <h2 class="title">心理AI助手</h2>
        <p class="description">这是一个基于AI的心理咨询助手,帮助用户解决心理问题</p>
        <div class="robot">
          <el-image :src="robotUrl" alt="心理AI助手"></el-image>
        </div>
      </div>
    </div>
    <div class="right-section">
      <router-view></router-view>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.auth-layout {
  display: flex;
  height: 100%;
  .left-section {
    display: flex;
    flex: 1;
    background: linear-gradient(90deg, rgb(74, 156, 140) 0%, rgb(61, 138, 122) 100%) rgba(74, 156, 140, 0.95);
    align-items: center;
    justify-content: center;
    .content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 30px;
        .text {
            width: 460px;
            margin-top: 20px;
            font-size: 20px;
            color: #fff;
        }
        .title {
          font-size: 40px;
          font-weight: bold;
          // line-height: 1.2;
          margin-bottom: 20px;
          color: #fff;
        }
        .robot {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 260px;
            height: 260px;
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.2);
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1),inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
      }
    }
    .right-section {
      display: flex;
      flex: 1;
      height: 100vh;
      align-items: center;
      justify-content: center;
      background: #fff;
    }


}
</style>
