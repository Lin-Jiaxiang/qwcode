<template>
  <div class="deals">
    <a-card title="交易管理" :bordered="false">
      <div class="toolbar" style="margin-bottom: 16px;">
        <a-button type="primary" @click="showAddDealModal">
          <template #icon>
            <PlusOutlined />
          </template>
          添加交易
        </a-button>
        <a-input-search
          v-model:value="searchText"
          placeholder="搜索交易..."
          style="width: 300px; margin-left: 16px;"
          @search="onSearch"
        />
      </div>

      <a-table
        :columns="columns"
        :data-source="dealData"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">
              {{ getStatusText(record.status) }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'amount'">
            <span>{{ formatCurrency(record.amount) }}</span>
          </template>
          <template v-else-if="column.key === 'expectedCloseDate'">
            <span>{{ formatDate(record.expectedCloseDate) }}</span>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="viewDeal(record)">查看</a-button>
              <a-button type="link" size="small" @click="editDeal(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除这个交易吗？"
                ok-text="是"
                cancel-text="否"
                @confirm="deleteDeal(record.id)"
              >
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 添加/编辑交易模态框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :footer="null"
      width="600px"
    >
      <a-form
        :model="dealForm"
        :rules="formRules"
        ref="dealFormRef"
        layout="vertical"
      >
        <a-form-item label="交易名称" name="name">
          <a-input v-model:value="dealForm.name" placeholder="请输入交易名称" />
        </a-form-item>
        <a-form-item label="关联客户" name="customerId">
          <a-select v-model:value="dealForm.customerId" placeholder="请选择关联客户">
            <a-select-option v-for="customer in customers" :key="customer.id" :value="customer.id">
              {{ customer.name }}
            </a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="交易金额" name="amount">
          <a-input-number
            v-model:value="dealForm.amount"
            placeholder="请输入交易金额"
            style="width: 100%"
            :formatter="value => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')"
            :parser="value => value!.replace(/¥\s?|(,*)/g, '')"
          />
        </a-form-item>
        <a-form-item label="交易阶段" name="stage">
          <a-select v-model:value="dealForm.stage" placeholder="请选择交易阶段">
            <a-select-option value="prospecting">探索阶段</a-select-option>
            <a-select-option value="qualification">资格认证</a-select-option>
            <a-select-option value="needs_analysis">需求分析</a-select-option>
            <a-select-option value="value_proposition">价值主张</a-select-option>
            <a-select-option value="decision_making">决策阶段</a-select-option>
            <a-select-option value="negotiation">谈判阶段</a-select-option>
            <a-select-option value="closed_won">已完成</a-select-option>
            <a-select-option value="closed_lost">已丢失</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="交易状态" name="status">
          <a-select v-model:value="dealForm.status" placeholder="请选择交易状态">
            <a-select-option value="open">开启</a-select-option>
            <a-select-option value="won">获胜</a-select-option>
            <a-select-option value="lost">失败</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="预计关闭日期" name="expectedCloseDate">
          <a-date-picker
            v-model:value="dealForm.expectedCloseDate"
            placeholder="请选择预计关闭日期"
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button type="primary" @click="submitForm">提交</a-button>
            <a-button @click="modalVisible = false">取消</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import dayjs from 'dayjs'
import type { FormInstance } from 'ant-design-vue'

// 定义交易类型
interface Deal {
  id: number
  name: string
  customerId: number
  amount: number
  stage: string
  status: string
  expectedCloseDate: dayjs.Dayjs | null
}

// 定义客户类型
interface Customer {
  id: number
  name: string
}

// 表格列定义
const columns = [
  {
    title: '交易名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '关联客户',
    dataIndex: 'customerId',
    key: 'customerId',
    customRender: ({ text }) => {
      const customer = customers.value.find(c => c.id === text)
      return customer ? customer.name : '未知客户'
    }
  },
  {
    title: '交易金额',
    dataIndex: 'amount',
    key: 'amount',
    slots: { customRender: 'amount' },
  },
  {
    title: '交易阶段',
    dataIndex: 'stage',
    key: 'stage',
    customRender: ({ text }) => getStageText(text)
  },
  {
    title: '交易状态',
    dataIndex: 'status',
    key: 'status',
    slots: { customRender: 'status' },
  },
  {
    title: '预计关闭日期',
    dataIndex: 'expectedCloseDate',
    key: 'expectedCloseDate',
    slots: { customRender: 'expectedCloseDate' },
  },
  {
    title: '操作',
    key: 'action',
    width: '150px',
  },
]

// 响应式数据
const searchText = ref('')
const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('添加交易')

// 交易表单
const dealForm = reactive({
  id: 0,
  name: '',
  customerId: 0,
  amount: 0,
  stage: 'prospecting',
  status: 'open',
  expectedCloseDate: null as dayjs.Dayjs | null
})

// 客户列表
const customers = ref<Customer[]>([
  { id: 1, name: '阿里巴巴集团' },
  { id: 2, name: '腾讯公司' },
  { id: 3, name: '百度公司' },
  { id: 4, name: '字节跳动' },
  { id: 5, name: '京东集团' }
])

// 交易数据
const dealData = ref<Deal[]>([
  { id: 1, name: '电商平台建设', customerId: 1, amount: 500000, stage: 'negotiation', status: 'open', expectedCloseDate: dayjs().add(15, 'day') },
  { id: 2, name: '小程序开发', customerId: 2, amount: 300000, stage: 'value_proposition', status: 'open', expectedCloseDate: dayjs().add(30, 'day') },
  { id: 3, name: '数据分析系统', customerId: 3, amount: 800000, stage: 'closed_won', status: 'won', expectedCloseDate: dayjs().subtract(10, 'day') },
  { id: 4, name: '营销推广服务', customerId: 4, amount: 150000, stage: 'closed_lost', status: 'lost', expectedCloseDate: dayjs().subtract(5, 'day') },
  { id: 5, name: '供应链优化', customerId: 5, amount: 650000, stage: 'decision_making', status: 'open', expectedCloseDate: dayjs().add(20, 'day') }
])

// 分页配置
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

// 表单验证规则
const formRules = {
  name: [
    { required: true, message: '请输入交易名称', trigger: 'blur' },
  ],
  customerId: [
    { required: true, message: '请选择关联客户', trigger: 'change' },
  ],
  amount: [
    { required: true, message: '请输入交易金额', trigger: 'blur' },
    { type: 'number', min: 0, message: '交易金额必须大于0', trigger: 'blur' }
  ],
  expectedCloseDate: [
    { required: true, message: '请选择预计关闭日期', trigger: 'change' },
  ]
}

// 获取阶段文本
const getStageText = (stage: string): string => {
  const stageMap: Record<string, string> = {
    'prospecting': '探索阶段',
    'qualification': '资格认证',
    'needs_analysis': '需求分析',
    'value_proposition': '价值主张',
    'decision_making': '决策阶段',
    'negotiation': '谈判阶段',
    'closed_won': '已完成',
    'closed_lost': '已丢失'
  }
  return stageMap[stage] || stage
}

// 获取状态文本
const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    'open': '开启',
    'won': '获胜',
    'lost': '失败'
  }
  return statusMap[status] || status
}

// 获取状态颜色
const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    'open': 'blue',
    'won': 'green',
    'lost': 'red'
  }
  return colorMap[status] || 'default'
}

// 格式化货币
const formatCurrency = (amount: number): string => {
  return `¥${amount.toLocaleString()}`
}

// 格式化日期
const formatDate = (date: dayjs.Dayjs | null): string => {
  if (!date) return '-'
  return date.format('YYYY-MM-DD')
}

// 搜索功能
const onSearch = (value: string) => {
  console.log('搜索:', value)
  // 实际项目中这里会调用API进行搜索
}

// 显示添加交易模态框
const showAddDealModal = () => {
  modalTitle.value = '添加交易'
  Object.assign(dealForm, {
    id: 0,
    name: '',
    customerId: 0,
    amount: 0,
    stage: 'prospecting',
    status: 'open',
    expectedCloseDate: null
  })
  modalVisible.value = true
}

// 查看交易
const viewDeal = (record: Deal) => {
  console.log('查看交易:', record)
  // 实现查看交易详情的逻辑
}

// 编辑交易
const editDeal = (record: Deal) => {
  modalTitle.value = '编辑交易'
  Object.assign(dealForm, record)
  modalVisible.value = true
}

// 删除交易
const deleteDeal = (id: number) => {
  dealData.value = dealData.value.filter(deal => deal.id !== id)
  console.log('删除交易ID:', id)
}

// 提交表单
const submitForm = () => {
  const dealFormRef = ref()
  // 在实际项目中需要获取到form实例
  // dealFormRef.value.validate().then(() => {
    if (dealForm.id) {
      // 编辑现有交易
      const index = dealData.value.findIndex(d => d.id === dealForm.id)
      if (index !== -1) {
        dealData.value[index] = { ...dealForm }
      }
    } else {
      // 添加新交易
      const newDeal = {
        ...dealForm,
        id: Math.max(...dealData.value.map(d => d.id)) + 1
      }
      dealData.value.push(newDeal)
    }
    
    modalVisible.value = false
    console.log('提交交易数据:', dealForm)
  // }).catch(error => {
  //   console.log('表单验证失败:', error)
  // })
}

onMounted(() => {
  // 初始化数据
  pagination.value.total = dealData.value.length
})
</script>

<style scoped>
.deals {
  padding: 24px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>