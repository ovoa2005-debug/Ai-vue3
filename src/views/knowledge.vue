<script setup>
import { ref, onMounted } from 'vue'
import { Timer } from '@element-plus/icons-vue'
import PageHead from '@/compoents/PageHead.vue'
import TableSearch from '@/compoents/TableSearch.vue'
import { categoryList ,articlePage, getUpdateArticle, changeArticleStatus,deleteArticle} from '@/api/admin'
import ArticleDialog from '@/compoents/ArticleDialog.vue'
import { ElMessageBox ,ElMessage } from 'element-plus'

const dialogVisble = ref(false)

const categoryListData = ref([{ label: '全部', value: '' }])
const articleListData = ref([])
const categoryMap= ref([])
const categoryOptions = ref([])
const pagination = ref({
  currentPage:1,
  size:10,
  total:0
})

const formItem = ref([
  { comp: 'input', prop: 'title', label: '文章标题', placeholder: '请输入文章标题' },
  {
    comp: 'select', prop: 'categoryId', label: '分类', placeholder: '请选择分类',
    options: [{ label: '全部', value: '' }]
  },
  {
    comp: 'select', prop: 'status', label: '状态', placeholder: '请选择状态',
    options: [
      { label: '全部', value: '' },
      { label: '草稿', value: '0' },
      { label: '已发布', value: '1' },
      { label: '已下线', value: '2' }
    ]
  }
])
const getCategoryList = async () => {
  const res = await categoryList()
  categoryListData.value = res || []
}
const handleSearch = async (formData) => {
  const params = {
    ...formData,
    ...pagination.value
  }
  const res = await articlePage(params)
  articleListData.value = res.records || []
  pagination.value.total = res.total || 0
}
const handleChange = (val) => {
  pagination.value.currentPage = val
  handleSearch()
}
const handleClose = () => {
  dialogVisble.value = false
}
const initCategoryOptions = () => {
  categoryListData.value.forEach(item => {
    categoryMap.value[item.id] = item.categoryName
    categoryOptions.value.push({
      label: item.categoryName,
      value: item.id
    })
  })
  formItem.value[1].options = categoryOptions.value
  console.log(categoryOptions.value)
}
// 编辑文章
const currentArticle = ref(null)
const handleEdit = async (row) => {
 if(!row.id) {
   currentArticle.value = {}
   dialogVisble.value = true
   return }
 console.log(row)
 const res = await getUpdateArticle(row.id)
 dialogVisble.value = true
 currentArticle.value = res || { }
 }
// 新增成功后刷新列表
const handleSuccess = () => {
  dialogVisble.value = false
  handleSearch()
}

// 发布文章
const handlePublish = async (row) => {
  ElMessageBox.confirm(
    `确定发布${row.title}吗？`, 
    '确认',
     {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    const res = await changeArticleStatus(row.id, 1)
    if(res.code === 200) {
      ElMessage.success('发布成功')
      handleSearch()
    }
  })
}
// 下线文章
const handleUnpublish = async (row) => {
  ElMessageBox.confirm(
    `确定下线${row.title}吗？`, 
    '确认',
     {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    const res = await changeArticleStatus(row.id, 2)
    if(res.code === 200) {
      ElMessage.success('下线成功')
      handleSearch()
    }
  })
}
// 删除文章
const handleDelete = async (row) => {
  ElMessageBox.confirm(
    `确定删除${row.title}吗？`, 
    '确认',
     {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    const res = await deleteArticle(
      row.id
    )
    if(res.code === 200) {
      ElMessage.success('删除成功')
      handleSearch()
    }
  })
}
onMounted(async () => {
  await getCategoryList()
  handleSearch()
  initCategoryOptions()
})
</script>
<template>
  <div>
    <PageHead title="知识文章">
      <template #buttons>
        <el-button type="primary" @click="handleEdit({})">添加</el-button>
      </template>
    </PageHead>
    <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
    <el-table style="width: 100% ; margin-top: 25px;"  :data="articleListData">
      <el-table-column label="文章标题" fixed="left">
        <template #default="scope">
          <div style="display: flex; align-items: center;">
            <el-icon> <timer /></el-icon>          
            <span>{{scope.row.title}}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column width="200" label="分类">
        <template #default="scope">
          <div style="display: flex; align-items: center;">
            <el-icon> <timer /></el-icon>          
            <span>{{categoryMap[scope.row.categoryId]}}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" width="150" label="作者"></el-table-column>
      <el-table-column prop="readCount" width="150" label="阅读量"></el-table-column>
      <el-table-column prop="publishedAt" width="150" label="发布时间"></el-table-column>
      <el-table-column width="240" label="操作" fixed="right">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button @click="handlePublish(scope.row)" v-if="scope.row.status == 0||scope.row.status == 2" type="success" text>发布</el-button>
          <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status == 1" type="warning" text>下线</el-button>
          <el-button @click="handleDelete(scope.row)" type="danger" size="small" text>删除</el-button>
        </template>
      </el-table-column>
    </el-table>
     <el-pagination 
      :page-size="pagination.size" 
      layout="prev, pager, next" 
      :total="pagination.total"
      @change="handleChange" />
    <ArticleDialog v-model="dialogVisble" :currentArticle="currentArticle" @close="handleClose" :categoryOptions="categoryOptions" @success="handleSuccess"></ArticleDialog>
  </div>
</template>
