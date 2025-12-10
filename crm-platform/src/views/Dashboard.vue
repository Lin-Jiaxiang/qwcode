<template>
  <div class="dashboard">
    <h1 class="page-title">仪表盘</h1>
    
    <!-- 统计卡片 -->
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :sm="12" :md="6">
        <a-card class="stat-card">
          <div class="value">{{ store.customerCount }}</div>
          <div class="label">客户总数</div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card class="stat-card">
          <div class="value">{{ store.leadCount }}</div>
          <div class="label">潜在客户</div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card class="stat-card">
          <div class="value">{{ store.dealCount }}</div>
          <div class="label">交易数量</div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-card class="stat-card">
          <div class="value">¥{{ totalRevenue }}</div>
          <div class="label">总收入</div>
        </a-card>
      </a-col>
    </a-row>

    <a-row :gutter="[16, 16]" style="margin-top: 16px;">
      <a-col :span="16">
        <a-card title="销售趋势" :bordered="false">
          <div style="height: 300px; display: flex; align-items: center; justify-content: center; color: #888;">
            这里将显示销售趋势图表 (需要集成图表库如 ECharts 或 Chart.js)
          </div>
        </a-card>
      </a-col>
      <a-col :span="8">
        <a-card title="最近活动" :bordered="false">
          <a-list
            item-layout="horizontal"
            :data-source="recentActivities"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta
                  :description="item.description"
                >
                  <template #title>
                    <a href="">{{ item.title }}</a>
                  </template>
                  <template #avatar>
                    <a-avatar :style="{ backgroundColor: item.color }">
                      {{ item.initials }}
                    </a-avatar>
                  </template>
                </a-list-item-meta>
                <div>{{ item.time }}</div>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useMainStore } from '../store';

const store = useMainStore();
const totalRevenue = ref(1250000); // 模拟数据

// 模拟最近活动数据
const recentActivities = ref([
  {
    title: '新客户注册',
    description: '张三 (ABC公司) 已注册为新客户',
    time: '2分钟前',
    color: '#1890ff',
    initials: 'ZS'
  },
  {
    title: '交易完成',
    description: '李四 (XYZ公司) 的交易已完成，金额 ¥120,000',
    time: '1小时前',
    color: '#52c41a',
    initials: 'LS'
  },
  {
    title: '潜在客户跟进',
    description: '王五 联系了潜在客户，状态更新为已联系',
    time: '3小时前',
    color: '#faad14',
    initials: 'WW'
  },
  {
    title: '新潜在客户',
    description: '新增潜在客户: 刘六 (DEF公司)',
    time: '昨天',
    color: '#722ed1',
    initials: 'LQ'
  }
]);

onMounted(() => {
  // 初始化仪表盘数据
  store.setCustomers([
    { id: '1', name: '张三', email: 'zhangsan@example.com', phone: '13800138000', company: 'ABC公司', position: '总经理', status: 'active', source: 'referral', createdAt: '2023-01-15', updatedAt: '2023-05-20' },
    { id: '2', name: '李四', email: 'lisi@example.com', phone: '13800138001', company: 'XYZ公司', position: '销售经理', status: 'active', source: 'advertising', createdAt: '2023-02-10', updatedAt: '2023-06-15' },
    { id: '3', name: '王五', email: 'wangwu@example.com', phone: '13800138002', company: 'DEF公司', position: '采购主管', status: 'inactive', source: 'website', createdAt: '2023-03-05', updatedAt: '2023-04-12' },
  ]);
  
  store.setLeads([
    { id: '1', name: '刘六', email: 'liuliu@example.com', phone: '13800138003', company: 'GHI公司', position: 'CEO', status: 'qualified', source: 'referral', assignedTo: '销售部', createdAt: '2023-04-20', updatedAt: '2023-05-10', lastContact: '2023-05-10', notes: '对产品很感兴趣' },
    { id: '2', name: '赵七', email: 'zhaoqi@example.com', phone: '13800138004', company: 'JKL公司', position: 'CTO', status: 'new', source: 'website', assignedTo: '销售部', createdAt: '2023-05-01', updatedAt: '2023-05-01', lastContact: '2023-05-01', notes: '需要进一步跟进' },
  ]);
  
  store.setDeals([
    { id: '1', title: 'ABC公司项目', customerId: '1', customerName: '张三', value: 120000, currency: 'CNY', stage: 'closed won', probability: 100, expectedCloseDate: '2023-05-15', owner: '销售部', createdAt: '2023-04-01', updatedAt: '2023-05-15', notes: '大客户项目' },
    { id: '2', title: 'XYZ公司服务', customerId: '2', customerName: '李四', value: 80000, currency: 'CNY', stage: 'negotiation', probability: 80, expectedCloseDate: '2023-06-30', owner: '销售部', createdAt: '2023-05-10', updatedAt: '2023-05-25', notes: '价格谈判中' },
  ]);
});
</script>

<style scoped>
.dashboard {
  background-color: #f5f5f5;
  min-height: 100%;
  padding: 16px;
}

.stat-card {
  text-align: center;
  padding: 24px;
}

.stat-card .value {
  font-size: 28px;
  font-weight: 600;
  margin: 8px 0;
  color: #1890ff;
}

.stat-card .label {
  color: #888;
  font-size: 14px;
}
</style>