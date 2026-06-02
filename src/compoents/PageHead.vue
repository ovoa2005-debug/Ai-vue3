<script setup>
const props = defineProps({
  title: {
    type: String,
    default: '标题'
  }
})
</script>
<template>
  <div class="page-head">
    <p class="page-title">{{props.title}}</p> 
    <div class="action-btn">
      <slot name="buttons"></slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.page-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  background-color: #fff;
  border-bottom: 1px solid #e5e7ed;
  margin-bottom: 20px;
}
.page-title {
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
}
.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>