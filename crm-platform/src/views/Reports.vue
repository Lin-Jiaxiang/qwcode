<template>
  <div class="reports">
    <a-card title="报表分析" :bordered="false">
      <a-row :gutter="16">
        <a-col :span="6">
          <a-card title="销售总额" size="small">
            <div class="stat-value">¥2,450,000</div>
            <div class="stat-change">+15% 本月</div>
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card title="新增客户" size="small">
            <div class="stat-value">124</div>
            <div class="stat-change">+8% 本月</div>
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card title="转化率" size="small">
            <div class="stat-value">24.5%</div>
            <div class="stat-change">+3% 本月</div>
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card title="活跃客户" size="small">
            <div class="stat-value">856</div>
            <div class="stat-change">+5% 本月</div>
          </a-card>
        </a-col>
      </a-row>

      <a-row :gutter="16" style="margin-top: 16px;">
        <a-col :span="16">
          <a-card title="销售趋势图" size="small">
            <div id="sales-chart" style="height: 400px;">
              <!-- 这里可以集成图表库如ECharts或Chart.js -->
              <div style="text-align: center; padding: 50px; color: #999;">
                图表展示区域 (集成ECharts或Chart.js)
              </div>
            </div>
          </a-card>
        </a-col>
        <a-col :span="8">
          <a-card title="销售排行榜" size="small">
            <a-list
              item-layout="horizontal"
              :data-source="salesRanking"
            >
              <template #renderItem="{ item, index }">
                <a-list-item>
                  <a-list-item-meta>
                    <template #title>
                      <span>{{ index + 1 }}. {{ item.name }}</span>
                    </template>
                    <template #description>
                      ¥{{ item.amount.toLocaleString() }}
                    </template>
                  </a-list-item-meta>
                </a-list-item>
              </template>
            </a-list>
          </a-card>
        </a-col>
      </a-row>

      <a-row :gutter="16" style="margin-top: 16px;">
        <a-col :span="12">
          <a-card title="客户来源分析" size="small">
            <div style="text-align: center; padding: 50px; color: #999;">
              客户来源饼图展示区域
            </div>
          </a-card>
        </a-col>
        <a-col :span="12">
          <a-card title="交易阶段分析" size="small">
            <div style="text-align: center; padding: 50px; color: #999;">
              交易阶段分析柱状图展示区域
            </div>
          </a-card>
        </a-col>
      </a-row>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 销售排行榜数据
const salesRanking = ref([
  { name: '张三', amount: 850000 },
  { name: '李四', amount: 720000 },
  { name: '王五', amount: 650000 },
  { name: '赵六', amount: 580000 },
  { name: '钱七', amount: 520000 }
])
</script>

<style scoped>
.reports {
  padding: 24px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #1890ff;
  text-align: center;
}

.stat-change {
  text-align: center;
  margin-top: 8px;
  color: #52c41a;
}
</style>