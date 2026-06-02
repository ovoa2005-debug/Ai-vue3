<template>
    <div class="articleDetail-container">
        <!-- 头部区域 -->
        <div class="header-section">
            <div class="header-content">
                <el-image :src="bookUrl" alt="文章封面" class="cover" style="width: 100px; height: 100px;" />
                <h1>知识文章详情</h1>
            </div>
        </div>
        
        <!-- 主内容区域 -->
        <div class="content">
            <div class="diary-card">
                <!-- 标题 -->
                <div class="title">{{articleDetail.title}}</div>
                
                <!-- 副标题信息 -->
                <div class="sub-title">
                    <div class="flex-box">
                        <div class="item">
                            <span>作者：{{articleDetail.author}}</span>
                        </div>
                        <div class="item">
                            <span>发布时间：{{dayjs(articleDetail.publishedAt).format('YYYY-MM-DD HH:mm:ss')}}</span>
                        </div>
                    </div>
                    <div class="category-tag">分类标签：{{articleDetail.category}}</div>
                </div>
                
                <!-- 文章标题 -->
                <div class="article-title">{{articleDetail.title}}</div>
                
                <!-- 摘要内容 -->
                <div class="summary-content">
                    {{articleDetail.summary}}
                </div>
                
                <!-- 正文内容 -->
                <div class="content-wrapper">
                    <p>文章正文内容...</p>
                </div>
                
                <!-- 标签区域 -->
                <div class="tags-content">
                    <div class="tags-title">相关标签</div>
                    <div class="tags-list">
                        <el-tag>标签1</el-tag>
                        <el-tag>标签2</el-tag>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { getKnowledgeDetail } from '@/api/frontend'
import bookUrl from '@/assets/image/book.png'
import dayjs from 'dayjs'

const props = defineProps({
    id: String
})
const articleDetail = ref({})
onMounted(() => {
    getKnowledgeDetail(props.id).then(res => {
      console.log(props.id)
      console.log(res)
      articleDetail.value = res
    })
})
</script>

<style scoped lang="scss">
.articleDetail-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
    .flex-box {
        display: flex;
        align-items: center;
        .item {
            margin-right: 20px;
            span {
                margin-left: 5px;
            }
        }
    }
    .header-section {
        background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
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
                margin-bottom: 15px;
                font-size: 20px;
                font-weight: 600;
                color: #374151;
            }
            .sub-title {
                margin-top: 20px;
                display: flex;
                align-items: center;
                .category-tag {
                    margin-right: 20px;
                }
            }
            .article-title {
                font-size: 28px;
                font-weight: bold;
                color: #111827;
                margin-top: 30px;
                margin-bottom: 10px;
            }
            .summary-content {
                background: rgba(126, 211, 33, 0.1);
                border-left: 4px solid #7ED321;
                padding: 10px 15px;
                border-radius: 0 8px 8px 0;
                position: relative;
            }
            .content-wrapper {
                font-size: 15px;
                color: #374151;
                :deep(p) {
                    margin-bottom: 10px;
                }
                :deep(h1),
                :deep(h2),
                :deep(h3),
                :deep(h4),
                :deep(h5),
                :deep(h6) {
                    margin: 15px 0 10px;
                    color: #111827;
                    font-weight: 600;
                }
                :deep(h2) {
                    font-size: 15px;
                    border-bottom: 2px solid #e5e7eb;
                    padding-bottom: 5px;
                }
                :deep(h3) {
                    font-size: 13px;
                }
                :deep(ul),
                :deep(ol) {
                    padding-left: 15px;
                    margin-bottom: 10px;
                }
                :deep(li) {
                    margin-bottom: 5px;
                }
            }
            .tags-content {
                margin-top: 20px;
                padding-top: 15px;
                border-top: 1px solid #e5e7eb;
                .tags-title {
                    margin-bottom: 10px;
                    font-size: 14px;
                    font-weight: 600;
                    color: #374151;
                }
                .tags-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }
            }
        }
    }
}
</style>