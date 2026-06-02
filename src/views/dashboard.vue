<template>
  <div>
    <div class="dashboard-container">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card title="用户总数" :value="aiData.userCount">
            <div class="card-content">
              <div class="avatar users" >
                <el-image style="width: 40px; height: 40px;" :src="iconUrl1"/>
              </div>
              <div class="info">
                <div class="title">用户总数</div>
                <div class="number">{{ aiData.systemOverview?.totalUsers || 0 }}</div>
                <div class="subtitle-title">活跃用户：{{ aiData.systemOverview?.activeUsers || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card title="用户总数" :value="aiData.userCount">
            <div class="card-content">
              <div class="avatar users" >
                <el-image style="width: 40px; height: 40px;" :src="iconUrl2"/>
              </div>
              <div class="info">
                <div class="title">点赞用户</div>
                <div class="number">{{ aiData.systemOverview?.totalDiaries || 0 }}</div>
                <div class="subtitle-title">今日新增：{{ aiData.systemOverview?.todayNewDiaries || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card title="用户总数" :value="aiData.userCount">
            <div class="card-content">
              <div class="avatar comments" >
                <el-image style="width: 40px; height: 40px;" :src="iconUrl3"/>
              </div>
              <div class="info">
                <div class="title">咨询会话</div>
                <div class="number">{{ aiData.systemOverview?.totalSessions || 0 }}</div>
                <div class="subtitle-title">今日新增：{{ aiData.systemOverview?.todayNewSessions || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card title="用户总数" :value="aiData.userCount">
            <div class="card-content">
              <div class="avatar smile" >
                <el-image style="width: 40px; height: 40px;" :src="iconUrl4"/>
              </div>
              <div class="info">
                <div class="title">平均情绪</div>
                <div class="number">{{ aiData.systemOverview?.avgMoodScore || 0 }}</div>
                <div class="subtitle-title">今日新增：{{ aiData.systemOverview?.todayNewMoodScore || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <el-card style="width: 100%">
            <template #header>
              <div class="header-content">
                情绪趋势分析
              </div>
            </template>
            <div class="consultation-stats">
              <div class="stat-item">
                <div class="stat-title">平均情绪评分</div>
                <div class="stat-value">{{ aiData.emotionStats?.avgScore || 0 }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-title">记录总数</div>
                <div class="stat-value">{{ aiData.emotionStats?.totalRecords || 0 }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-title">今日新增</div>
                <div class="stat-value">{{ aiData.emotionStats?.todayNewRecords || 0 }}</div>
              </div>
            </div>
            <div ref="emotionChartRef" class="chart-wrapper consultation-chart">
            </div>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card style="width: 100%">
            <template #header>
              <div class="header-content">
                 咨询会话统计
              </div>
            </template>
            <div class="consultation-stats">
              <div class="stat-item">
                <div class="stat-title">咨询会话总数</div>
                <div class="stat-value">{{ aiData.consultationStats?.totalSessions || 0 }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-title">平均时长</div>
                <div class="stat-value">{{ aiData.consultationStats?.avgDurationMinutes || 0 }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-title">活跃用户</div>
                <div class="stat-value">{{ aiData.consultationStats?.activeUsers || 0 }}</div>
              </div>
            </div>
            <div ref="consultationStatsChartRef" class="chart-wrapper consultation-chart">
            </div>
          </el-card>
        </el-col>
        <el-col :span="24">
          <el-card style="width: 100%">
            <template #header>
              <div class="header-content">
                用户活跃度趋势
              </div>
            </template>
            <div class="chart-content">
              <div ref="userActiveChartRef" style="width: 100%; height: 300px;">

              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { getAnalyticsOverview } from '@/api/admin'
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'

let emotionChart = null
const emotionChartRef = ref(null)


const aiData = ref({})
const iconUrl1 = new URL('@/assets/image/users.png', import.meta.url).href
const iconUrl2 = new URL('@/assets/image/like.png', import.meta.url).href
const iconUrl3 = new URL('@/assets/image/comments.png', import.meta.url).href
const iconUrl4 = new URL('@/assets/image/smile.png', import.meta.url).href

// 初始化图表
const initEmotionChart = () => {
  if (emotionChart) {
    emotionChart.dispose()
  }
  emotionChart = echarts.init(emotionChartRef.value)
  const TrendData = aiData.value.emotionTrend || []
  // 配置图表
  const option = {
    title: {
      text: '情绪趋势分析',
      textStyle: {
        color: '#2d3436',
        fontSize: 16,
        fontWeight: 600
      },
      left: 'center',
      top: 10
    },
    tooltip: {
      trigger: 'axis',
      borderColor: '#fab1a0',
      borderWidth: 1,
      textStyle: {
        color: '#2d3436',
      }
    },
    grid: {
      top: 80,
      bottom: '3%',
      left: '3%',
      right: '4%',
    },
    legend: {
      data: ['平均情绪评分','记录数量'],
      top: 40,
      textStyle: {
        color: '#2d3436',
        fontSize: 14,
      }
    },
    xAxis: {
      type: 'category',
      data: TrendData.map(item => item.date),
      axisLabel: {
        color: '#2d3436',
      }
    },
    yAxis:[{
      type: 'value',
      name: '情绪评分',
      position: 'left',
      axisLabel: {
        color: '#2d3436',
      }
    },
    {
      type: 'value',
      name: '记录数量',
      position: 'right',
      axisLabel: {
        color: '#2d3436',
           }
    }]
    ,
    series: [
      {
        name: '平均情绪评分',
        type: 'line',
        data: TrendData.map(item => item.avgMoodScore),
        smooth: true,
        itemStyle: {
          color: '#fab1a0',
          width: 3,
        },
        itemStyle: {
          color: '#2d3436',
          width: 3,
        }
      },
      {
        name: '记录数量',
        type: 'line',
        data: TrendData.map(item => item.recordCount),
        smooth: true,
        itemStyle: {
          color: '#fab1a0',
          width: 3,
        },
      }
    ]
  }
  emotionChart.setOption(option)
}

// 初始化咨询会话统计图表
let consultationStatsChart = null
const consultationStatsChartRef = ref(null)

const initConsultationChart = () =>{
  if (consultationStatsChart) {
    consultationStatsChart.dispose()
  }
  consultationStatsChart = echarts.init(consultationStatsChartRef.value)
  const consultationStats = aiData.value.consultationStats || {}
  const dailyTrend = Array.isArray(consultationStats.dailyTrend) ? consultationStats.dailyTrend : []
  const option = {
  title: {
    text: '咨询活动统计',
    textStyle: {
      fontSize: 16,
      fontWeight: 600,
      color: '#2d3436'
    },
    left: 'center',
    top: 10
  },
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: '#fab1a0',
    borderWidth: 1,
    textStyle: {
      color: '#2d3436'
    }
  },
  legend: {
    data: ['会话数量', '参与用户数'],
    top: 40,
    textStyle: {
      color: '#636e72'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: 80,
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: dailyTrend.map(item => item.date),
    axisLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.3)'
      }
    },
    axisLabel: {
      color: '#636e72'
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: '#636e72'
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.3)'
      }
    },
    splitLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.1)'
      }
    }
  },
  series: [
    {
      name: '会话数量',
      type: 'bar',
      data: dailyTrend.map(item => item.sessionCount),
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#74b9ff' },
            { offset: 1, color: '#0984e3' }
          ]
        }
      },
      barWidth: '40%'
    },
    {
      name: '参与用户数',
      type: 'bar',
      data: dailyTrend.map(item => item.userCount),
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#fdcb6e' },
            { offset: 1, color: '#f39c12' }
          ]
        }
      },
      barWidth: '40%'
    }
  ]
}
  consultationStatsChart.setOption(option)
}

// 初始化用户活跃度趋势图表
let userActiveChart = null
const userActiveChartRef = ref(null)
const activityData = ref([])
const initUserActiveChart = () =>{
  if (userActiveChart) {
    userActiveChart.dispose()
  }
  userActiveChart = echarts.init(userActiveChartRef.value)
  activityData.value = aiData.value.userActivity || []
  const option = {
  title: {
    text: '用户活跃度趋势',
    textStyle: {
      fontSize: 16,
      fontWeight: 600,
      color: '#2d3436'
    },
    left: 'center',
    top: 10
  },
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: '#fab1a0',
    borderWidth: 1,
    textStyle: {
      color: '#2d3436'
    }
  },
  legend: {
    data: ['活跃用户', '新增用户', '日记用户', '咨询用户'],
    top: 40,
    textStyle: {
      color: '#636e72'
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: 80,
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: activityData.value.map(item => item.date),
    axisLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.3)'
      }
    },
    axisLabel: {
      color: '#636e72'
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: '#636e72'
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.3)'
      }
    },
    splitLine: {
      lineStyle: {
        color: 'rgba(244, 162, 97, 0.1)'
      }
    }
  },
  series: [
    {
      name: '活跃用户',
      type: 'line',
      data: activityData.value.map(item => item.activeUsers),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#a29bfe'
      },
      itemStyle: {
        color: '#a29bfe'
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(162, 155, 254, 0.4)' },
            { offset: 1, color: 'rgba(162, 155, 254, 0.1)' }
          ]
        }
      }
    },
    {
      name: '新增用户',
      type: 'line',
      data: activityData.value.map(item => item.newUsers),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#fdcb6e'
      },
      itemStyle: {
        color: '#fdcb6e'
      }
    },
    {
      name: '日记用户',
      type: 'line',
      data: activityData.value.map(item => item.diaryUsers),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#00b894'
      },
      itemStyle: {
        color: '#00b894'
      }
    },
    {
      name: '咨询用户',
      type: 'line',
      data: activityData.value.map(item => item.consultationUsers),
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#fab1a0'
      },
      itemStyle: {
        color: '#fab1a0'
      }
    }
  ]
}
  userActiveChart.setOption(option)
}

onMounted(() => {
  getAnalyticsOverview().then(res => {
    aiData.value = res
    initEmotionChart()
    initConsultationChart()
    initUserActiveChart()
  })
})
</script>

<style scoped lang="scss">
.dashboard-container {
    .card-content {
      display: flex;
      align-items: center;
      .avatar {
        margin-right: 12px;
        width: 60px;
        height: 60px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        &.users {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        &.like {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }
        &.comments {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        }
        &.smile {
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
        }
      }
      .info {
        .title {
          font-size: 14px;
          color: #7f8c8d;
          margin-bottom: 4px;
        }
        .value {
          font-size: 24px;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 4px
        }
        .subtitle-title {
          font-size: 12px;
          color: #95a5a6;
        }
      }
    }
    .consultation-stats {
      display: flex;
      justify-content: space-around;
      margin-bottom: 16px;
      padding: 0 20px;

      .stat-item {
        text-align: center;

        .stat-title {
          font-size: 12px;
          color: #7f8c8d;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
        }
      }
    }

    .chart-wrapper {
      width: 100%;
      height: 300px;
      padding: 20px;
      box-sizing: border-box;
      position: relative;
      overflow: hidden;

      &.consultation-chart {
        height: 220px;
        padding: 0 20px 20px;
      }

      canvas {
        width: 100% !important;
        height: 100% !important;
      }
    }
  }</style>