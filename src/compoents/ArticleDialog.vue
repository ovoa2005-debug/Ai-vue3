<script setup>
import { ref, computed, nextTick,watch } from 'vue'
import { ElDialog, ElMessage } from 'element-plus'
import { uploadFile ,UpdateArticle } from '@/api/admin'
import { baseURL } from '@/config'
import RichTextEditor from '@/compoents/RichTextEditor.vue'
import { createArticle } from '@/api/admin'

const props = defineProps({
  dialogVisble: {
    type: Boolean,
    default: false
  },
  categoryOptions: {
    type: Array,
    default: () => []
  },
  currentArticle: {
    type: Object,
    default: () => (null)
  }
})

const emit = defineEmits(['close', 'update:dialogVisble', 'success'])

const dialogVisibleInternal = computed({
  get: () => props.dialogVisble,
  set: (val) => emit('update:dialogVisble', val)
})

const isEdit = computed(() => !!formData.value.id)
const imgUrl = ref('')
const formRef = ref(null)

const formData = ref({
  title: '',
  content: '',
  coverImage: '',
  categoryId: '',
  summary: '',
  tags: [],
  id: ''
})

const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠', 
  '冥想', '正念', '放松', '心理健康', '自我成长',
  '人际关系', '工作压力', '学习方法', '生活技巧'
]

const rules = ref({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { max: 200, message: '文章标题最多200个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择所属分类', trigger: 'change' }
  ],
  summary: [
    { required: true, message: '请输入文章摘要', trigger: 'blur' },
    { max: 1000, message: '文章摘要最多1000个字符', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' }
  ]
})

const handleClose = () => {
  emit('update:currentArticle', null)
  // 退出弹窗时，重置表单数据
  emit('close')
   // 重置表单数据
 if (isEdit.value) {
    formData.value = {
      title: '',
      content: '',
      coverImage: '',
      categoryId: '',
      summary: '',
      tags: [],
      id: ''
    }
    // 重置上传相关数据
    businessId.value = ''
    imgUrl.value = ''
    uploadUrl.value = ''
    // 重置富文本编辑器
    if (editorInstance.value) {
      editorInstance.value.clear()
    }
    dialogVisibleInternal.value = false
  }
}

const uploadUrl = ref('')
const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isImage) {
    ElMessage.error('请上传图片文件')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过5MB')
    return false
  }
  return true
}

const businessId = ref('')
const handleUploadRequest = async ({ file }) => {
   businessId.value = crypto.randomUUID()
  try {
    if(!isEdit.value) {
      const fileData = await uploadFile(file, { businessId: businessId.value })
      console.log(fileData)
      imgUrl.value = baseURL + fileData.filePath
      console.log(imgUrl.value)
      formData.value.coverImage = imgUrl.value
      uploadUrl.value = imgUrl.value
    } else {
      await UpdateArticle(formData.value.id, formData.value).then(() => {
        emit('success')
        handleClose()
      })
    }
  } catch (error) {
    ElMessage.error('上传失败，请重试')
  }
}

const handleDelete = () => {
  imgUrl.value = ''
  uploadUrl.value = ''
  formData.value.coverImage = ''
}

// 富文本（v-model 已自动处理，不需要额外更新）
const btnPreview = ref(false)


const handleContentChange = (data) => {
  formData.value.content = data.html
  console.log(data)
}

const editorInstance = ref(null)
const handleEditorCreate = (editor) => {
  editorInstance.value = editor
  if (formData.value.content && editor) {
    nextTick(() => {
      editor.setHTML(formData.value.content)
    })
  }
}

const loading = ref(false)
const handleSubmit = async () => {
  try {
    const valid = await formRef.value.validate()
    if (valid) {
      loading.value = true
      const content = typeof formData.value.content === 'object' 
        ? formData.value.content.html 
        : formData.value.content
      const submitData = {
        ...formData.value,
        categoryId: parseInt(formData.value.categoryId, 10),
        tags: formData.value.tags.join(','),
        content: content
      }
      
      if (isEdit.value) {
        // 编辑模式：使用现有id，调用更新接口
        await UpdateArticle(formData.value.id, submitData)
        ElMessage.success('编辑成功')
      } else {
        // 新增模式：生成新id，调用创建接口
        submitData.id = crypto.randomUUID()
        await createArticle(submitData)
        ElMessage.success('新增成功')
      }
      
      loading.value = false
      emit('success')
      handleClose()
    }
  } catch (error) {
    loading.value = false
    console.error('提交失败:', error)
    ElMessage.error('提交失败，请重试')
  }
}

// 新增或者编辑文章
watch(() => props.currentArticle, (newVal) => {
  if (newVal) {
    formData.value = {
      ...newVal,
      // 将 tags 字符串转换为数组
      tags: typeof newVal.tags === 'string' && newVal.tags.trim() 
        ? newVal.tags.split(',') 
        : (newVal.tags || [])
    }
    businessId.value = newVal.id
    imgUrl.value = baseURL + newVal.coverImage
  }
})
</script>
<template>
  <el-dialog
    title="新增文章"
    v-model="dialogVisibleInternal"
    width="60%"
    @close="handleClose"
  >
    <template #header>
      <div>{{ isEdit? '编辑文章' : '新增文章' }}</div>
    </template>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit></el-input>
      </el-form-item>
      <el-form-item label="所属分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择分类">
          <el-option v-for="item in categoryOptions" :key="item.value" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
      <!-- 文章摘要 -->
      <el-form-item label="文章摘要" prop="summary">
        <el-input v-model="formData.summary" :rows="4" type="textarea" placeholder="请输入文章摘要(可选)" maxlength="1000" show-word-limit></el-input>
      </el-form-item>
      <!-- 文章标签 -->
      <el-form-item label="文章标签">
        <el-select v-model="formData.tags" placeholder="请选择标签" multiple filterable allow-create>
          <el-option v-for="(item, index) in commonTags" :key="index" :label="item" :value="item"></el-option>
        </el-select>
      </el-form-item>
      <!-- 上传图片 -->
      <el-form-item label="封面图片" prop="coverImage">
        <el-upload
          class="avatar-uploader"
          action="#"
          :before-upload="beforeUpload"
          :http-request="handleUploadRequest"
          accept="image/*"
          :show-file-list="false"
        >
          <div v-if="!uploadUrl" class="avatar-placeholder">
            <p>点击上传</p>
          </div>
          <div v-else class="cover-preview">
            <img :src="uploadUrl" class="cover-image" alt="封面图片">
            <el-button type="danger" size="small" @click="handleDelete">删除</el-button>
          </div>
        </el-upload>
      </el-form-item>
      <!-- 富文本 -->
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor 
          v-model="formData.content"
          placeholder="请输入文章内容,支持Markdown格式"
          :max-char-count="5000"
          @change="handleContentChange"
          @create="handleEditorCreate"
                   />
      </el-form-item>
    </el-form>
    <!-- 底部按钮 -->
     <div v-if="btnPreview">
      <h3>文章内容预览</h3>
      <div v-html="formData.content"></div>
     </div>
    <template #footer>
      <el-button  type="primary" @click="btnPreview= !btnPreview">{{ btnPreview? '关闭预览' : '预览效果' }}</el-button>
      <el-button type="primary" @click="handleClose">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit">{{ isEdit? '更新' : '提交' }}</el-button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.avatar-placeholder {
  width: 200px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8b8b8b;
  background: #f6f8fa;
  cursor: pointer;
  border-radius: 4px;
  border: 1px dashed #d9d9d9;
}

.cover-preview {
  position: relative;
  width: 200px;
}

.cover-image {
  width: 200px;
  height: 120px;
  display: block;
  object-fit: cover;
  border-radius: 4px;
}

.cover-preview .el-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.3s;
}

.cover-preview:hover .el-button {
  opacity: 1;
}

.cover-preview:hover .cover-image {
  opacity: 0.7;
}
</style>
