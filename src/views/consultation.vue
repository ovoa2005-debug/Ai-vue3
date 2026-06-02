<template>
  <div class="consultation-container">
    <div class="sidebar">
      <div class="ai-assistant-info">
        <div class="breathing-circle">
          <el-image :src="iconUrl1" style="width: 25px; height: 25px;" fit="contain" />
        </div>
        <h3 class="assistant-name">小徐心理健康AI助手</h3>
        <div class="online-status">
          <div class="status-dot"></div>
          <div class="status-text">在线服务中</div>
        </div>
      </div>
      <!-- 情绪花园 -->
       <div class="emotion-garden">
        <div class="garden-title">
                情绪花园
            </div>
        <div class="garden-header">
            
            <div class="emotion-info">
                <div class="emotion-name">中性</div>
                <div class="emotion-score">50</div>
            </div>
            <div class="warm-tips">
                <div class="emotion-status-text">
                    <span class="status-label">今天感觉</span>
                    <span class="status-emotion">{{currentEmotion.isNegative?'需要关注':'很不错'}}</span>
                </div>
                <div class="emotion-intensity">
                    <span class="intensity-dots">
                        <span v-for="dot in 3" :key="dot" class="dot" :class="{'active': getDotActive(currentEmotion.emotionScore) >= dot}"></span>
                    </span>
                    <span class="intensity-text">{{currentEmotion.emotionScore}}</span>
                </div>
                <div class="warm-suggestion">
                    <span class="suggestion-label">建议</span>
                    <span class="suggestion-text">{{currentEmotion.isNegative?'多休息':'多运动'}}</span>
                </div>
                <div class="healing-actions">
                    <el-button type="primary" @click="handleHealingAction">开始治疗</el-button>
                </div>
            </div>
        </div>
       </div>
      <!-- 会话列表 -->
       <div class="session-history">
        <h4>会话列表</h4>
        <div class="session-list">
          <div v-for="session in sessionList" :key="session.id" @click="handleSelectSession(session)" class="session-item">
            <div class="session-info">
                <div class="session-title">
                    <span>{{session.sessionTitle}}</span>
                </div>
                <div class="session-meta">
                    <span class="session-time">{{session.startedAt}}</span>
                </div>
                <div class="session-preview">
                    <span>{{session.lastMessageContent}}</span>
                </div>
                <div class="session-stats">
                    <span>
                        <el-icon>
                            <ChatRound />
                        </el-icon>
                        {{session.messageCount || 0}}
                    </span>
                    <span>
                        <el-icon>
                            <Clock />
                        </el-icon>
                        {{session.durationMinutes || 0}}分钟
                    </span>
                </div>  
            </div>
            <div class="session-actions">
                <el-button text type="danger" @click="handleDeleteSession(session.id)">
                    <el-icon>
                        <DeleteFilled />
                    </el-icon>
                </el-button>
            </div>
          </div>
        </div>
       </div>
    </div>
    <div class="chat-main">
        <div class="chat-header">
          <div class="header-left">
            <div class="chat-avatar">
              <el-image :src="iconUrl2" style="width: 25px; height: 25px;" fit="contain" />
            </div>
            <div class="chat-info">
              <h2>小徐心理健康AI助手</h2>
              <p>您贴心AI心理健康助手</p>
            </div>
          </div>
          <el-button circle @click="createNewSession">
            <el-icon>
              <Plus />
            </el-icon>
          </el-button>
        </div>
        <div class="chat-messages">
            <div class="message-item ai-message" v-if="message.length === 0">
                <div class="message-avatar">
                  <el-image :src="iconUrl1" style="width: 18px; height: 18px;" fit="contain" />
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        欢迎来到小徐心理健康AI助手，我是您的心理健康助手，我可以帮助您解决心理健康问题。
                    </div>
                    <div class="message-time">
                        刚刚
                    </div>
                </div>
            </div>
            <!-- 对话消息列表 -->
             <div v-for="item in message" :key="item.id" class="message-item" :class="item.senderType === 2 ? 'ai-message' : 'user-message'">
                <div class="message-avatar">
                <el-image v-if="item.senderType === 2" :src="iconUrl1" style="width: 18px; height: 18px;" fit="contain"></el-image>   
                <el-image v-if="item.senderType === 1" :src="iconUrl3" style="width: 18px; height: 18px;" fit="contain" />
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        <!-- 显示AI助手输入中状态 -->
                        <div v-if="item.senderType === 2 && isAiTping" class="typing-indicator">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                        </div>
                        <!-- AI错误提示 -->
                        <div v-else-if="item.isError" class="error-message">
                           <p>{{ item.content }}</p>
                        </div>
                        <!-- 显示用户消息 -->
                        <MarkdownRenderer v-else-if="item.senderType===2 && !item.isError" :content="item.content" :is-ai-message="true"/>
                        <p v-else-if="item.content" v-html="formatMessage(item.content)"></p>
                    </div>
                    <div class="message-time">
                        {{item.senderType === 2 && isAiTping ? '正在输入中...' : item.createdAt}}
                    </div>
                </div>
             </div>

        </div>
        <div class="chat-input">
            <div class="input-container">
              <el-input v-model="userMessage" 
              placeholder="请输入您想要分享的内容.." 
              clearable
              type="textarea"
              :rows="3"
              :disabled="isAiTping"
              @keydown.enter="handleKeyDown"
              class="message-input"/>
              <div class="input-footer">
                <span>按住Enter发送，shirt+Enter换行</span>
                <span>{{ userMessage.length }}/500</span>
              </div>

            </div>
            <el-button :disabled="userMessage.length>500||!userMessage"  class="send-btn" @click="sendMessage">
              <el-icon>
                <Promotion />
              </el-icon>
            </el-button>
        </div>
      </div>
    </div>
</template>
<script setup>
import { ElMessage } from 'element-plus'
import { ref, onMounted } from 'vue'
import MarkdownRenderer from '@/compoents/MarkdownRenderer.vue'
import { fetchEventSource } from '@microsoft/fetch-event-source'
import { startSession, theSessionList, deleteSession, getSessionDetail } from '@/api/frontend'

const iconUrl1 = new URL('@/assets/image/robot-fill.png', import.meta.url).href
const iconUrl2 = new URL('@/assets/image/like.png', import.meta.url).href
const iconUrl3 = new URL('@/assets/image/users.png', import.meta.url).href
const isLogin = ref(false)
const isAiTping = ref(false)

// 定义对话消息
const message = ref([])
const sessionList = ref([])
const userMessage = ref('')
const sendMessage = () => {
    if (userMessage.value.trim() === '') {
        return
    }
    if(isAiTping.value) {
        ElMessage.error('AI助手正在输入中,请稍后再试')
        return
    }
    const messageText = userMessage.value.trim()
    userMessage.value = ''
    // 没有对话和临时对话时,默认创建新会话
    if(currentSession.value.status === 'TEMP') {
        startNewSession(messageText)
    } else {
        // 旧会话,直接发送消息
        const userMsg = {
            id:`user_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
            content:messageText,
            senderType:1,
            createdAt:new Date().toISOString(),
        }
        message.value.push(userMsg)
        startAIResponse(currentSession.value.sessionId, messageText)
    }
}

const startNewSession = (messageText) => {
    // 构建会话参数
    const sessionParams = {
        initialMessage:messageText
    }
    if(currentSession.value.sendMessage === '新会话 ') {
        sessionParams.sessionTitle = `小徐心理健康AI助手  - ${new Date().toLocaleString()}`
    } else {
      // 旧会话,使用旧会话标题
        sessionParams.sessionTitle = currentSession.value.sessionTitle
    }
    startSession(sessionParams).then((res) => {
      const sessionData = {
        sessionId: res.sessionId,
        status:res.status,
        sessionTitle: sessionParams.sessionTitle,
      }
      // 如果是是临时对话要更新为正式会话
      if(currentSession.value.status === 'TEMP') {
        Object.assign(currentSession.value, sessionData)
      } else {
        // 旧会话,直接赋值
        currentSession.value = sessionData
      }
      // 刷新会话列表
      getSessionList()
      // 添加用户消息
      const userMsg = {
          id:`user_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
          content:messageText,
          senderType:1,
          createdAt:new Date().toISOString(),
      }
      message.value.push(userMsg)

      //开始流式对话
      startAIResponse(currentSession.value.sessionId, messageText)
    })
}

const startAIResponse = (sessionId,userMessage) => {
    if(isAiTping.value) {
        ElMessage.error('AI助手正在输入中,请稍后再试')
        return
    }
    isAiTping.value = true

    const aiMessage = {
        id:`ai_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
        content:'',
        senderType:2,
        createdAt:new Date().toISOString(),
    }
    message.value.push(aiMessage)
    // 流式接口的调用
    const ctrl = new AbortController()
    fetchEventSource('/api/psychological-chat/stream',{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'token':localStorage.getItem('token'),
            'accept':'text/event-stream'
        },
        body:JSON.stringify({
            sessionId,
            userMessage
        }),
        signal:ctrl.signal,
        onopen:(response) => {
            console.log(response)
            if(response.headers.get('content-type') !== 'text/event-stream') {
               ElMessage.error('服务器返回非流式响应类型,请稍后再试')
            }
        },
        onmessage:(event) => {
            const raw = event.data.trim()
            if(raw === '') {
                return
            }
            const eventname = event.event
            // 获取当前会话的AI消息
            const aiMessage = message.value[message.value.length-1]
            if(eventname === 'done') {
                isAiTping.value = false
                ctrl.abort()
                return
            }
            const payload = JSON.parse(raw)
            const ok = String(payload.code) === '200'
            if(ok && payload.data && payload.data.content) {
                aiMessage.content += payload.data.content
            } else {
                ElMessage.error('服务器返回错误响应,请稍后再试')
            }
        },
        onerror:(error) => {
            console.error('流式响应错误:', error)
            ElMessage.error('流式响应错误,请稍后再试')
            throw error
        },
        onclose:() => {
            console.log('流式响应关闭')
        }
    })
}
const currentEmotion = ref({
    primaryEmotion:'中性',
    emotionScore:50,
    isNegative:false,
})
// 计算当前情感强度的点是否激活
const getDotActive = (score) => {
    if(score >= 61) {
        return 3
    } else if(score >= 31) {
        return 2
    } else {
        return 1
    }
}

const handleHealingAction = () => {
    ElMessage.success('开始治疗功能开发中...')
}

const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
        sendMessage()
    }
    sendMessage()
}
// 新建会话
const currentSession = ref(null)
const createNewSession= () => {
  // 创建新会话
    const newSession = {
        sessionId: `temp_${Date.now()}`,
        status:'TEMP',
        sessionTitle:'新会话'
    }
    currentSession.value = newSession
}

// 获取会话列表
const getSessionList = () => {
  theSessionList({
    pageNum:1,
    pageSize:10
  }).then((res) => {
    console.log(res.records)
    sessionList.value = res.records
    console.log(sessionList.value)
  })
}
// 点击会话列表项,切换到该会话
const handleSelectSession = (session) => {
    getSessionDetail(session.id).then((res) => {
        console.log(res)
        message.value = res
        console.log(message.value)
    })
    currentSession.value = session
    // 更新当前会话
    const sessionData = {
        sessionId: "session_"+session.id,
        status: "ACTIVE",
        sessionTitle: session.sessionTitle,
    }
    currentSession.value = sessionData
}
// 删除会话
const handleDeleteSession = (sessionId) => {
    deleteSession(sessionId).then((res) => {
        ElMessage.success('删除成功')
        // 刷新会话列表
        getSessionList()    
    })
}

// 换行逻辑
const formatMessage = (message) => {
    return message.replace(/\n/g, '<br>')
}
onMounted(() => {
    getSessionList()
  // 初始化时创建新会话
    createNewSession()
})
// 定义当前会话对象
</script>

<style lang="scss" scoped>
.consultation-container {
    margin: 0 auto;
    width: 1200px;
    display: flex;
    gap: 20px;
    padding: 20px;
    .sidebar {
        width: 320px;
        .ai-assistant-info {
            margin-bottom: 20px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 8px 32px rgba(251, 146, 60, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04);
            border: 1px solid rgba(251, 146, 60, 0.08);
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            .breathing-circle {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 12px;
                animation: breathing 4s ease-in-out infinite;
                box-shadow: 0 6px 24px rgba(251, 146, 60, 0.25);
                position: relative;
            }
            .assistant-name {
                font-size: 16px;
                font-weight: 700;
                background: linear-gradient(135deg, #fb923c, #f59e0b);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-align: center;
                background-clip: text;
                margin: 0 0 12px;
            }
            .online-status {
                display: flex;
                align-items: center;
                justify-content: center;
                color: #059669;
                font-size: 12px;
                font-weight: 600;
                .status-dot {
                    width: 8px;
                    height: 8px;
                    background: #059669;
                    border-radius: 50%;
                    margin-right: 8px;
                    animation: pulse 2s infinite;
                    box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
                }
            }
        }
        .session-history {
            background: white;
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
            min-height: 250px;
            display: flex;
            flex-direction: column;
            h4 {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                margin: 0 0 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                
            }
            .session-list {
                overflow-y: auto;
                max-height: 200px;
                scrollbar-width: thin;
                scrollbar-color: rgba(64, 150, 255, 0.3) transparent;
                .session-item {
                    position: relative;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    padding: 12px;
                    margin-bottom: 8px;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                    &:hover {
                        background: #f8f9ff;
                        border-color: #e6f0ff;
                    }
                    &.active {
                        background: #e6f0ff;
                        border-color: #4096ff;
                    }
                    .session-info {
                        flex: 1;
                        .session-title {
                            font-weight: 500;
                            font-size: 14px;
                            color: #333;
                            margin-bottom: 4px;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                        .session-meta {
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            margin-bottom: 6px;
                            .session-time {
                                font-size: 12px;
                                color: #999;
                            }
                        }
                        .session-preview {
                            width: 200px;
                            font-size: 12px;
                            color: #666;
                            margin-bottom: 6px;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }
                        .session-stats {
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            span {
                                font-size: 12px;
                                color: #999;
                                display: flex;
                                align-items: center;
                                gap: 4px;
                            }
                        }
                    }
                    .session-actions {
                        position: absolute;
                        top: 10px;
                        right: 12px;
                    }
                }
                .no-sessions-text {
                    text-align: center;
                    font-size: 14px;
                    color: #999;
                }
            }
        }
        .emotion-garden {
            background: linear-gradient(135deg, #fef9e7 0%, #fcf4e6 50%, #f6f0e8 100%);
            border-radius: 20px;
            padding: 16px;
            margin-bottom: 20px;
            box-shadow: 0 8px 32px rgba(252, 244, 230, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
            position: relative;
            overflow: hidden;
            min-height: 300px;
            
            .garden-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
                position: relative;
                z-index: 2;
                .garden-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 16px;
                    font-weight: 600;
                    color: #8b4513;
                }
            }
            .emotion-info {
                margin: 0 auto;
                width: 80px;
                height: 80px;
                border-radius: 50%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 10;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.8);
                background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
                color: #fff;
                .emotion-name {
                    font-size: 15px;
                    font-weight: 600;
                    line-height: 1;
                    margin-bottom: 2px;
                }
                .emotion-score {
                    font-size: 14px;
                    font-weight: 700;
                    opacity: 0.9;
                }
            }
            .warm-tips {
                text-align: center;
                margin-bottom: 16px;
                .emotion-status-text {
                    margin-bottom: 12px;
                    .status-label {
                        font-size: 14px;
                        color: #8b7355;
                        margin-right: 8px;
                    }
                    .status-emotion {
                        font-size: 16px;
                        font-weight: 600;
                        padding: 4px 12px;
                        border-radius: 16px;
                        display: inline-block;
                    }
                }
                .emotion-intensity {
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    .intensity-dots {
                        display: flex;
                        gap: 4px;
                        .dot {
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: #e0e0e0;
                            transition: all 0.3s ease;
                            &.active {
                                background: linear-gradient(135deg, #ff9a9e, #fecfef);
                                transform: scale(1.2);
                                box-shadow: 0 2px 8px rgba(255, 154, 158, 0.4);
                            }
                        }
                    }
                    .intensity-text {
                        font-size: 12px;
                        color: #8b7355;
                        font-weight: 500;
                    }
                }
                .warm-suggestion {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8));
                    border-radius: 16px;
                    padding: 12px;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.6);
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
                    .suggestion-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .suggestion-content {
                        text-align: left;
                        flex: 1;
                        .suggestion-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #8b7355;
                            margin-bottom: 6px;
                        }
                        .suggestion-text {
                            font-size: 13px;
                            color: #6b5b47;
                            line-height: 1.5;
                        }
                    }
                }
                .healing-actions {
                    margin-bottom: 16px;
                    .actions-title {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        font-size: 14px;
                        font-weight: 600;
                        color: #8b7355;
                        margin-bottom: 16px;
                    }
                    .actions-list {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        .action-item {
                            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
                            border-radius: 12px;
                            padding: 12px;
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            border: 1px solid rgba(255, 255, 255, 0.5);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
                            text-align: left;
                            .action-icon {
                                font-size: 14px;
                                color: #ffd700;
                                flex-shrink: 0;
                            }
                            .action-text {
                                font-size: 12px;
                                color: #6b5b47;
                                line-height: 1.4;
                                flex: 1;
                            }
                        }
                    }
                }
                .risk-notice {
                    background: linear-gradient(135deg, #fff9e6, #ffeaa7);
                    border-radius: 16px;
                    padding: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    border: 1px solid rgba(255, 234, 167, 0.6);
                    box-shadow: 0 6px 20px rgba(255, 234, 167, 0.3);
                    .notice-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .notice-content {
                        flex: 1;
                        .notice-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #d4840f;
                            margin-bottom: 6px;
                        }
                        .notice-text {
                            font-size: 13px;
                            color: #b8740c;
                            line-height: 1.5;
                        }
                    }
                }
            }
        }
    }
    .chat-main {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 252, 250, 0.98) 100%);
        border-radius: 20px;
        box-shadow: 0 12px 40px rgba(251, 146, 60, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(251, 146, 60, 0.1);
        backdrop-filter: blur(10px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        flex: 1;
        .chat-header {
            background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
            color: white;
            padding: 20px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: relative;
            flex-shrink: 0;
            .header-left {
                display: flex;
                align-items: center;
                .chat-avatar {
                    width: 48px;
                    height: 48px;
                    background: rgba(255, 255, 255, 0.25);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    position: relative;
                    z-index: 1;
                }
                .chat-info {
                    h2 {
                        font-size: 20px;
                        font-weight: 700;
                        margin-bottom: 4px;
                    }
                    p {
                        font-size: 14px;
                    }
                }
            }
        }
        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 252, 248, 0.05) 100%);
            min-height: 0;
            max-height: calc(100vh - 200px);
            scrollbar-width: thin;
            scrollbar-color: rgba(251, 146, 60, 0.3) transparent;
            .message-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                .message-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    color: white;
                    flex-shrink: 0;
                }
                &.ai-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #fb923c, #f59e0b);
                        box-shadow: 0 4px 12px rgba(251, 146, 60, 0.3);
                    }
                }
                &.user-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #6b7280, #4b5563);
                        box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
                    }
                }
                .message-content {
                    max-width: 70%;
                    .message-bubble {
                        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
                        border-radius: 16px;
                        padding: 12px 16px;
                        position: relative;
                        animation: fadeInUp 0.4s ease-out;
                        border: 1px solid rgba(251, 146, 60, 0.1);
                        box-shadow: 0 4px 16px rgba(251, 146, 60, 0.05);
                        .typing-indicator {
                            display: flex;
                            gap: 4px;
                            padding: 8px 0;
                            .typing-dot {
                                width: 8px;
                                height: 8px;
                                background: #ccc;
                                border-radius: 50%;
                                animation: typing 1.5s ease-in-out infinite;
                                &:nth-child(2) {
                                    animation-delay: 0.2s;
                                }
                                &:nth-child(3) {
                                    animation-delay: 0.4s;
                                }   
                            }
                        }
                        /* 错误消息样式 */
                        .error-message {
                            background: linear-gradient(135deg, #FEF2F2 0%, #FECACA 100%);
                            border: 1px solid #F87171;
                            border-radius: 12px;
                            padding: 12px 16px;
                            color: #991B1B;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        }
                    }
                    .message-time {
                        font-size: 12px;
                        color: #999;
                        margin-top: 4px;
                    }
                }
            }
        }
        .chat-input {
            border-top: 1px solid rgba(251, 146, 60, 0.1);
            padding: 20px 24px;
            display: flex;
            gap: 12px;
            align-items: flex-end;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 252, 248, 0.7) 100%);
            backdrop-filter: blur(10px);
            flex-shrink: 0;
            .input-container {
                flex: 1;
            }
            .input-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 12px;
                color: #78716c;
                font-weight: 500;
            }
            .send-btn {
                height: 60px;
                width: 60px;
                border-radius: 16px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%) !important;
                border: none !important;
                box-shadow: 0 6px 20px rgba(251, 146, 60, 0.25);
                transition: all 0.3s ease;
            }

        }

    }
}
</style>
