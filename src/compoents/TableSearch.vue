<script setup>
import { ref, computed } from 'vue'
const formData = ref({
  title:'',
  categoryId:''
})

const props = defineProps({
  formItem: {
    type: Array,
    default: () => []
  }
})
const {formItem} = props
const formItemAttr = computed(() => {
  return formItem.map(item => ({
    ...item,
    col: {
      xs: 24,
      sm: 12,
      md: 8,
      lg: 6,
      xl: 6
    }
  }))
})

const emit = defineEmits(['search'])

const isComp = (comp) => {
  return comp === 'input' ? 'el-input' : 'el-select'
}

const handleSearch = () => {
  emit('search', formData.value)
}

const ruleFormRef = ref()

const handleReset = (formEl) => {
  if(!formEl){ return}
  formEl.resetFields() 
  emit('search', formData.value)
}
</script>


<template>
  <el-form ref="ruleFormRef" :model="formData">
    <el-row :gutter="24">
      <template v-for="item in formItemAttr":key="item.prop" >
      <el-col v-bind="item.col">
        <el-form-item :label="item.label" :prop="item.prop">
        <component 
        :is="isComp(item.comp)" 
        :placeholder="item.placeholder"
        v-model="formData[item.prop]">
          <template v-if="item.comp === 'select'">
            <el-option label="全部" value="全部"></el-option>
            <el-option v-for="option in item.options" :key="option.value" :label="option.label" :value="option.value"></el-option>
          </template>
        </component>
      </el-form-item>
      </el-col>
      </template>
    </el-row>
      <el-row type="flex" class="button-row">
        <el-button type="primary" @click="handleSearch">查询</el-button>
        <el-button @click="handleReset(ruleFormRef)">重置</el-button>
      </el-row>
  </el-form>
</template>

<style lang="scss" scoped>
.el-form {
  background: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  
  .button-row {
    justify-content: flex-start;
    margin-top: 16px;
  }
}
</style>

