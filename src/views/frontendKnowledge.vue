<template>
    <div class="knowledge-container">
        <!-- 头部区域 -->
        <div class="header-section">
            <div class="header-content">
                <div class="flex-box">
                    <img :src="iconUrl" alt="知识文章" class="icon"  style="width: 60px; height: 60px;" />
                    <h1>知识文章</h1>
                </div>
            </div>
        </div>
        
        <!-- 主内容区域 -->
        <div class="content">
            <!-- 推荐文章区域 -->
            <div class="recommend-section">
                <div class="section-title">推荐阅读</div>
                <div class="recommend-list">
                    <div v-for="item in knowledgeList" :key="item.id" class="recommend-item" @click="goToArticle(item.id)">
                        <h4>{{ item.title }}</h4>
                        <p class="read-count">
                            <el-icon><Histogram /></el-icon>
                            阅读量：{{ item.readCount }}
                        </p>
                    </div>
                </div>
            </div>
            
            <!-- 文章列表区域 -->
            <div class="article-list">
                <div v-for="item in articleList" :key="item.id" class="article-item" @click="goToArticle(item.id)">
                        <el-image :src="getCoverUrl(item.coverImage)" alt="文章封面" class="cover" style="width: 240px; height: 150px;" />
                        <div class="info">
                            <div class="title">
                                <h3 >{{ item.title }}</h3>
                                <el-tag Plain type="primary"> {{ item.categoryName }}</el-tag>
                            </div>
                            <div :style="{marginTop: '10px'}">
                                <div class="flex box">
                                    <el-icon><Avatar /></el-icon>
                                    <span>{{ item.authorName }}</span>
                                </div>
                                <div class="flex box">
                                    <el-icon><List /></el-icon>
                                    <span>{{dayjs( item.updatedAt ).format('YYYY-MM-DD')}}</span>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
        <!-- 分页区域 -->
        <div class="pagination-wrapper">
            <el-pagination 
                style="margin-top: 25px;"
                :total="pagination.total"
                :page-size="pagination.size"
                layout="prev, pager, next"
                @change="handleChange"
                />
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getKnowledgeList } from '@/api/frontend'
import dayjs from 'dayjs'
import router from '@/router'
const knowledgeList = ref([])
const articleList = ref([])
const pagination = ref({
    total: 0,
    currentPage: 1,
    size: 10,
})

const getPageList = () => {
    const params = {
        sortField: 'publishedAt',
        sortOrder: 'desc',
        ...pagination.value
    }
    getKnowledgeList(params).then(res => {
        articleList.value = res.records
        pagination.value.total = res.total
        console.log(articleList.value)
    })
}
// 获取文章封面图片URL
const getCoverUrl = (coverImage) => {
    return coverImage?'http://159.75.169.224:1235'+coverImage:'https://file.itndedu.com/psychology_ai.png'
}
// 分页改变时触发
const handleChange = (val) => {
    pagination.value.currentPage = val
    getPageList()
}
// 跳转文章详情页
const goToArticle = (id) => {
    router.push(`/knowledge/article/${id}`)
}



onMounted(() => {
    const params = {
        sortField: 'createTime',
        sortOrder: 'desc',
        currentPage: 1,
        size: 5
    }
    getKnowledgeList(params).then(res => {
        knowledgeList.value = res.records
        console.log(knowledgeList.value)
    })
    getPageList()
})
</script>
<style scoped lang="scss">
.knowledge-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
    .flex-box {
        display: flex;
        align-items: center;
        span {
            margin-left: 10px;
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
        display: flex;
        gap: 20px;
        margin: 0 auto;
        width: 1200px;
        padding: 20px;
        .recommend-section {
            width: 280px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
            padding: 15px;
            height: 400px;
            .section-title {
                font-size: 12;
                font-weight: 600;
                color: #374151;
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                gap: 5px;
            }
            .recommend-list {
                display: flex;
                flex-direction: column;
                gap: 1rem;
                .recommend-item {
                    border-left: 4px solid #f59e0b;
                    padding-left: 10px;
                    cursor: pointer;
                    .read-count {
                        margin-top: 15px;
                        font-size: 12px;
                        color: #6b7280;
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }
                }
            }
        }
        .article-list {
            flex: 1;
            .article-item {
                background: white;
                border-radius: 12px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
                padding: 15px;
                margin-bottom: 20px;
                display: flex;
                .info {
                    margin-left: 20px;
                    .title {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }
                }
            }
        }
    }
    .pagination-wrapper {
        display: flex;
        justify-content: center;
        padding-bottom: 30px;
    }
}
</style>