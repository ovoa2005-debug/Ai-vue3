<script setup>
import PageHead from '@/compoents/PageHead.vue'
import { consultationList, sessionDetail } from '@/api/admin'
import { ref, onMounted } from 'vue'

const consultationData = ref([])
const showDetailDialog = ref(false)
const pagination = ref({
  currentPage: 1,
  size: 10,
  total: 0
})

const getConsultationList = async () => {
  const params = {
    ...pagination.value,
    emotionTag: ''  // 必需参数，可根据需求设置具体值
  }
  const res = await consultationList(params)
  consultationData.value = res.records || []
  pagination.value.total = res.total || 0
}
onMounted(() => {
  getConsultationList()
})

const handleChange = (val) => {
  pagination.value.currentPage = val
  getConsultationList()
}

const sessionData = ref({})
const sessionMessages = ref([])
const getSessionDetail = async (sessionId) => {
  const res = await sessionDetail(sessionId)
  sessionMessages.value = res|| []
  console.log(sessionMessages.value)
}

const viewSessionDetail = async (row) => {
  await getSessionDetail(row.id)
  showDetailDialog.value = true
  sessionData.value = row
}
</script>

<template>
  <div>
    <PageHead title="咨询列表"/>
    <el-table :data="consultationData" style="width: 100%">
      <el-table-column label="会话ID" width="100">
        <template #default="scope">
          <el-avatar > {{ scope.row.userNickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column label="情绪日志">
        <template #default="scope">
          <div class="session-title">{{scope.row.sessionTitle}}</div>
          <div class="session-preview">{{scope.row.lastMessageContent}}</div>
        </template>
      </el-table-column>
      <el-table-column label="消息数" width="200">
        <template #default="scope">
          {{scope.row.messageCount}}
        </template>
      </el-table-column>
      <el-table-column label="咨询时间" width="200">
        <template #default="scope">
          {{scope.row.lastMessageTime}}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button size="small" @click="viewSessionDetail(scope.row)">查看详情</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination 
      :page-size="pagination.size" 
      layout="prev, pager, next" 
      :total="pagination.total"
      @change="handleChange" />
    <!-- 弹窗详情页 -->
    <el-dialog
      v-model="showDetailDialog"
      title="会话详情"
      width="70%"
      :close-on-click-modal="false"
    >
      <!-- 会话详情内容 -->
       <div class="session-detail">
        <div class="detail-header">
          <div class="session-title">用户：{{sessionData.userNickname}}</div>
          <div class="session-preview">开始时间：{{sessionData.startedAt}}</div>
          <div class="session-preview">消息数：{{sessionData.messageCount}}</div>
        </div>
        <div class="detail-content">
          <h4>对话记录</h4> 
          <div class="message-list">
            <div v-for="message in sessionMessages" 
             :key="message.id" 
             class="message-item"
             :class="message.senderType === 1 ? 'user-message':'bot-message'">
             <span>{{message.senderType === 1 ? '用户':'AI助手'}}</span>
             <div class="time">{{message.createdAt}}</div>
              <div class="message-content">{{message.content}}</div>
            </div>
          </div>
        </div>
        
       </div>
    </el-dialog>

  </div>
</template>

<style lang="scss" scoped>
.session-title {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}
.session-preview {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.session-detail {
  max-height: 70vh;
  overflow-y: auto;
  .detail-header {
    margin-bottom: 20px;
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }
  .detail-content {
    h4 {
      margin: 16px 0;
      color: #333;
      font-size: 16px;
      font-weight: 500;
    }
  }
  .message-list {
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 16px;
    background: #fff;
  }
  .message-item {
    margin-bottom: 12px;
    padding: 12px;
    border-radius: 8px;
    background: #f8f9fa;
    border: 1px solid #e9ecef;
    &:last-child {
      margin-bottom: 0;
    }
    &.user-message {
      background: #e8f4fd;
    }
    &.bot-message {
      background: #f0f9f0;
    }
    .time {
      font-size: 12px;
      color: #999;
      margin-top: 4px;
    }
    .message-content {
      color: #333;
      line-height: 1.6;
      white-space: pre-wrap;
      margin-top: 8px;
      font-size: 14px;
    }
  }
}
</style>