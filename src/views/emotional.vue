<template>
  <div>
    <PageHead title="情绪日志"></PageHead>
    <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
    <el-table style="width: 100%; margin-top: 25px;" :data="tableData">
      <el-table-column prop="id" label="用户ID" width="80"></el-table-column>
      <el-table-column prop="sessionId" label="会话ID" width="100">
        <template #default="scope">
          <el-avatar >{{ scope.row.nickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column prop="updatedAt" label="记录日期" width="120"></el-table-column>
      <el-table-column prop="moodScoreRange" label="情绪评分">
        <template #default="scope">
          <el-rate v-model="scope.row.moodScore" :max="10" disabled></el-rate>
        </template>
      </el-table-column>
      <el-table-column prop="lifeScoreRange" label="生活指标" width="120">
        <template #default="scope">
          <div>
            <p>睡眠：{{ scope.row.sleepQuality }}</p>
            <p>压力：{{ scope.row.stressLevel }}</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="emotionTriggers" label="情绪触发因素" width="120"></el-table-column>
      <el-table-column prop="diaryContent" label="日记内容" width="120"></el-table-column>
      <el-table-column label="操作" width="240" fixed="right">
        <template #default="scope">
          <el-button @click="handleDetail(scope.row)" text type="primary">详情</el-button>
          <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 详情弹窗 -->
     <el-dialog title="情绪详情" v-model="dialogVisible" width="60%" :close-on-click-modal="false">
      <!-- 用户信息 -->
       <h4>用户信息</h4>
      <div class="detail-content">
         <div class="detail-section user-info">
          <el-descriptions :border :data="detailRow" :column="2" label="用户信息">
           <el-descriptions-item label="用户名">{{ detailRow.username }}</el-descriptions-item>
           <el-descriptions-item label="昵称">{{ detailRow.nickname }}</el-descriptions-item>
           <el-descriptions-item label="用户ID">{{ detailRow.userId }}</el-descriptions-item>
           <el-descriptions-item label="记录日期">{{ detailRow.updatedAt }}</el-descriptions-item>
        </el-descriptions>
         </div>
        <!-- 情绪状态 -->
         <h4>情绪状态</h4>
        <div class="detail-section emotion-status">
          <el-descriptions :border :data="detailRow" :column="2" label="情绪状态">
          <el-descriptions-item label="情绪评分">
            <el-rate v-model="detailRow.moodScore" :max="10" disabled></el-rate>
          </el-descriptions-item>
          <el-descriptions-item label="主要情绪">
            <el-tag :type="getEmotionTagType(detailRow.dominantEmotion)">{{ detailRow.dominantEmotion }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="睡眠质量">
            {{ detailRow.sleepQuality }}/5
          </el-descriptions-item>
          <el-descriptions-item label="压力">
            {{ detailRow.stressLevel }}/5
          </el-descriptions-item>
        </el-descriptions>
        </div>
        <!-- 日记内容 --> 
         <h4>日记内容</h4>
        <div class="detail-section diary-content">
          <el-descriptions :border :data="detailRow" :column="1" label="日记内容">
            <el-descriptions-item label="情绪触发因素">{{ detailRow.emotionTriggers }}</el-descriptions-item>
            <el-descriptions-item label="日记内容">{{ detailRow.diaryContent }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
      <h4>AI情绪分析结果</h4>
      <el-descriptions :border :data="detailRow" :column="2">
        <el-descriptions-item label="主要情绪">
          <el-tag :type="getEmotionTagType(detailRow.aiAnalysisStatus)">{{ detailRow.dominantEmotion }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="情绪强度">
          <el-progress :percentage="detailRow.moodScore*10" :color="getEmotionScoreColor(detailRow.moodScore*10)" :stroke-width="8"></el-progress>
        </el-descriptions-item>
        <el-descriptions-item label="风险等级">
          <el-tag :type="getRiskLevelTagType(detailRow.riskLevel)">{{ getRiskLevelText(detailRow.riskLevel) }}</el-tag>
        </el-descriptions-item>
         <el-descriptions-item label="情绪性质">
          <el-tag :type="detailRow.isNagative ? 'danger' : 'success'">{{ detailRow.isNagative ? '负面' : '正面' }}</el-tag>
         </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PageHead from '@/compoents/PageHead.vue'
import TableSearch from '@/compoents/TableSearch.vue'
import { emotionalLog, deleteEmotionalLog } from '@/api/admin'
import { ElMessageBox, ElMessage } from 'element-plus'

const tableData = ref([])
const params = ref({})

// 情绪标签类型
const getEmotionTagType = (emotion) => {
  const emotionTypes = {
    '快乐': 'success',
    '平静': 'info',
    '兴奋': 'warning',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning'
  }
  return emotionTypes[emotion] || 'info'
}

const getAiEmotionTagType = (emotion) => {
  const emotionTagMap = {
    '快乐': 'success',
    '平静': 'success',
    '兴奋': 'warning',
    '满足': 'success',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning',
    '恐惧': 'danger',
    '沮丧': 'info',
    '压力': 'warning'
  }
  return emotionTagMap[emotion] || 'info'
}

const getEmotionScoreColor = (score) => {
  if (score >= 80) return '#f56c6c'
  if (score >= 60) return '#e6a23c'
  if (score >= 40) return '#909399'
  return '#67c23a'
}

const getRiskLevelTagType = (riskLevel) => {
  const riskTagMap = {
    0: 'success',
    1: 'info',
    2: 'warning',
    3: 'danger'
  }
  return riskTagMap[riskLevel] || 'info'
}

const getRiskLevelText = (riskLevel) => {
  const riskTextMap = {
    0: '正常',
    1: '关注',
    2: '预警',
    3: '危机'
  }
  return riskTextMap[riskLevel] || '未知风险等级'
}

// 分页参数
const pagination = ref({
  currentPage: 1,
  pageSize: 10,
  total: 0
})
const formItem = ref([
  {
    prop: 'userId',
    label: '用户ID',
    comp: 'input',
    placeholder: '请输入用户ID'
  },

  {
    prop: 'moodScreRange',
    label: '情绪评分',
    comp: 'select',
    placeholder: '请选择情绪评分',
    options: [
      {
        label: '低分（1-3分）',
        value: '1-3'
      },
      {
        label: '中分（4-6分）',
        value: '4-6'
      },
      {
        label: '高分（7-10分）',
        value: '7-10'
      }
    ]
  }
])

const handleSearch = async (formData) => {
  params.value = {
    ...formData,
    ...pagination.value
  }
  const res = await emotionalLog(params.value)
  console.log(res)
  tableData.value = res.records
  pagination.value.total = res.total
}


// 详情弹窗显示
const dialogVisible = ref(false)
const detailRow = ref({})
const handleDetail = (row) => {
  detailRow.value = row
  console.log(detailRow.value)
  dialogVisible.value = true
}

// 删除确认弹窗
const handleDelete = (row) => {
  ElMessageBox.confirm('确认删除吗？', '删除确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(() => {
    // 确认删除
    deleteEmotionalLog(row.id).then(() => {
      ElMessage.success('删除成功')
      handleSearch()
    })
  }).catch(() => {
    // 取消删除
    ElMessage.info('已取消删除')
  })
}
onMounted(() => {
  handleSearch()
})

</script>

<style scoped lang="scss">
.detail-content {
  .detail-section {
    margin-bottom: 24px;
    
    h4 {
      margin: 0 0 16px 0;
      color: #303133;
      font-size: 16px;
      
      i {
        margin-right: 8px;
        color: #409eff;
      }
    }
    
    :deep(.el-descriptions--bordered) {
      .el-descriptions-item__label {
        background-color: #fafafa !important;
        color: #909399 !important;
        font-weight: 500;
      }
      
      .el-descriptions-item__content {
        background-color: #ffffff !important;
        color: #606266 !important;
      }
    }
  }
}

// AI分析相关样式
.ai-analysis-status {
  .ai-status-tag {
    margin-bottom: 4px;
    
    i {
      margin-right: 4px;
    }
  }
  
  .ai-analysis-preview {
    font-size: 11px;
    color: #909399;
    margin-top: 2px;
  }
}

.ai-analysis-result {
  .ai-keywords-section,
  .ai-suggestion-section,
  .ai-risk-section,
  .ai-improvements-section {
    margin-top: 16px;
    padding: 12px;
    background-color: #f8f9fa;
    border-radius: 4px;
    
    h5 {
      margin: 0 0 8px 0;
      color: #606266;
      font-size: 14px;
      font-weight: 600;
      
      i {
        margin-right: 6px;
        color: #909399;
      }
    }
  }
  
  .keywords-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    
    .keyword-tag {
      background-color: #e1f3d8;
      color: #67c23a;
      border-color: #b3d8a4;
    }
  }
  
  .suggestion-content,
  .risk-content {
    line-height: 1.6;
    color: #606266;
    background-color: white;
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }
  
  .improvement-list {
    margin: 0;
    padding-left: 20px;
    
    li {
      margin-bottom: 4px;
      color: #606266;
      line-height: 1.5;
    }
  }
  
  .ai-analysis-meta {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid #ebeef5;
    
    .analysis-time {
      margin: 0;
      font-size: 12px;
      color: #909399;
      
      i {
        margin-right: 4px;
      }
    }
  }
}
</style>
