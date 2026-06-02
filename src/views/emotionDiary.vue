<template>
    <div class="emotionDiary-container">
        <div class="header-section">
            <div class="header-content">
                <el-image :src="imgUrl1" alt="情绪日志" style="width: 60px; height: 60px;" />
                <h1>情绪日志</h1>
            </div>
        </div>
        <div class="content">
            <div class="diary-card">
                <h2 class="title">今日情绪评分</h2>
                <div class="section">
                    <p>您今天整体状态评分如何?(1-10分)</p>
                    <div class="rate">
                        <el-rate 
                        v-model="diaryForm.moodScore"
                        :texts="emotionStatus"
                        :show-text="true"
                        :max="10"
                        :min="1"
                        size="large"
                        />
                    </div>
                </div>
            </div>
            <!-- 主要情绪 -->
            <div class="diary-card">
                <h2 class="title">主要情绪</h2>
                <div class="emotion-grid">
                    <div v-for="item in emotionStatusOptions" :key="item.name" class="emotion-card" :class="{'selected':item.name === diaryForm.dominantEmotion}" @click="selectEmotion(item.name)">
                        <el-image :src="item.url" alt="情绪" style="width: 50px; height: 50px;" />
                        <div class="emotion-name">{{item.name}}</div>
                    </div>
                </div>
            </div>
            <!-- 详细记录 -->
            <div class="diary-card">
                <h2 class="title">详细记录</h2>
                <div class="detail-form">
                    <div class="form-group">
                        <label for="form-label">情绪触发因素</label>
                        <el-input v-model="diaryForm.emotionTriggers" placeholder="今天怎么了？" type="textarea" :rows="3" maxlength="1000" show-word-limit />
                    </div>
                    <div class="form-group">
                        <label for="form-label">今日感想</label>
                        <el-input v-model="diaryForm.diaryContent" placeholder="写下今天的想法，发生什么事情了？" type="textarea" :rows="5" maxlength="2000" show-word-limit /> 
                    </div>
                    <!-- 生活指标 -->
                     <div class="life-indicators">
                        <div class="indicator-group">
                            <div class="form-label">睡眠质量</div>
                            <el-select v-model="diaryForm.sleepQuality" placeholder="请选择睡眠质量">
                                <el-option label="很差" :value="1" />
                                <el-option label="较差" :value="2" />
                                <el-option label="一般" :value="3" />
                                <el-option label="良好" :value="4" />
                                <el-option label="优秀" :value="5" />
                            </el-select>

                        </div>
                        <div class="indicator-group">
                            <div class="form-label">压力水平</div>
                            <el-select v-model="diaryForm.stressLevel" placeholder="请选择压力水平">
                                <el-option label="很低" :value="1" />
                                <el-option label="较低" :value="2" />
                                <el-option label="中等" :value="3" />
                                <el-option label="较高" :value="4" />
                                <el-option label="很高" :value="5" />
                            </el-select>

                        </div>
                     </div>
                     <div class="action-buttons">
                        <el-button @click="resetForm">重置</el-button>
                        <el-button type="primary" @click="submitForm">提交</el-button>
                     </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
import { addEmotionDiary } from '@/api/frontend'

const emotionStatus = ['绝望崩溃', '消沉抑郁', '焦虑烦躁', '低落不悦', '平静淡然', '轻松惬意', '愉悦舒心', '欢欣满足', '兴奋欣喜', '极致幸福']
// 情绪选项
const emotionStatusOptions = [
    { name:'开心',url: new URL('@/assets/image/开心.png', import.meta.url).href},
    { name:'平静',url: new URL('@/assets/image/平静.png', import.meta.url).href},
    { name:'焦虑',url: new URL('@/assets/image/焦虑.png', import.meta.url).href},
    { name:'悲伤',url: new URL('@/assets/image/悲伤.png', import.meta.url).href},
    { name:'兴奋',url: new URL('@/assets/image/兴奋.png', import.meta.url).href},
    { name:'疲惫',url: new URL('@/assets/image/疲惫.png', import.meta.url).href},
    { name:'惊讶',url: new URL('@/assets/image/惊讶.png', import.meta.url).href},
    { name:'困惑',url: new URL('@/assets/image/困惑.png', import.meta.url).href},
]
const imgUrl1 = new URL('@/assets/image/like.png', import.meta.url).href
const diaryForm = ref({
    diaryDate:dayjs().format('YYYY-MM-DD'),
    moodScore:null,
    dominantEmotion:'',
    emotionTriggers:'',
    diaryContent:'',
    sleepQuality:null,
    stressLevel:null,

})

// 选择情绪
const selectEmotion = (emotion) => {
    diaryForm.value.dominantEmotion = emotion
}
// 重置表单
const resetForm = () => {
    diaryForm.value = {
        diaryDate:dayjs().format('YYYY-MM-DD'),
        moodScore:null,
        dominantEmotion:'',
        emotionTriggers:'',
        diaryContent:'',
        sleepQuality:null,
        stressLevel:null,
    }
}
// 提交表单
const submitForm = () => {
-    // 提交表单数据
    console.log('提交的数据:', diaryForm.value)
    
    if (!diaryForm.value.moodScore) {
        ElMessage.error('请选择心情')
        return
    }
    if (!diaryForm.value.dominantEmotion) {
        ElMessage.error('请选择主要情绪')
        return
    }
    
    addEmotionDiary(diaryForm.value).then(res => {
        console.log('响应数据:', res)
        ElMessage.success('提交成功')
        resetForm()
    }).catch(error => {
        console.error('请求失败:', error)
        ElMessage.error('提交失败，请稍后重试')
    })

}
</script>
<style scoped lang="scss">
.emotionDiary-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
    .header-section {
        background: linear-gradient(135deg, #7ED321 0%, #F5A623 100%);
        color: white;
        padding: 48px;
        .header-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
    }
    .content {
        margin: 0 auto;
        width: 980px;
        padding: 20px;
        .diary-card {
            margin-bottom: 20px;
            background: white;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            .title {
                margin-bottom: 20px;
                font-size: 25px;
                font-weight: 600;
                color: #374151;
            }
            .section {
                margin-bottom: 20px;
                p {
                    font-size: 15px;
                    color: #6B7280;
                    margin-bottom: 15px;
                }
            }
            .emotion-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                .emotion-card {
                    padding: 15px;
                    border: 2px solid #E5E7EB;
                    border-radius: 15px;
                    text-align: center;
                    cursor: pointer;
                    background: #F9FAFB;
                    .emotion-name {
                        margin-top: 10px;
                        padding: 0 75px;
                        color: #374151;
                    }
                    &.selected {
                        border-color: #7ED321;
                        background: #F0FDF4;
                        transform: translateY(-3px);
                    }
                }
            }
            .detail-form {
                .form-label {
                    margin: 10px 0;
                    color: #374151;
                }
                .life-indicators {
                    display: flex;
                    gap: 20px;
                    .indicator-group {
                        flex: 1;
                    }
                }
                .action-buttons {
                    margin-top: 40px
                }
            }
        }
    }
}
</style>