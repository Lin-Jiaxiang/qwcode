<template>
  <div class="leads">
    <a-card title="潜在客户管理" :bordered="false">
      <div class="toolbar" style="margin-bottom: 16px;">
        <a-button type="primary" @click="showAddLeadModal">
          <template #icon>
            <PlusOutlined />
          </template>
          添加潜在客户
        </a-button>
        <a-input-search
          v-model:value="searchText"
          placeholder="搜索潜在客户..."
          style="width: 300px; margin-left: 16px;"
          @search="onSearch"
        />
      </div>

      <a-table
        :columns="columns"
        :data-source="leadData"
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
          <template v-else-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="viewLead(record)">查看</a-button>
              <a-button type="link" size="small" @click="convertToCustomer(record)">转换为客户</a-button>
              <a-button type="link" size="small" @click="editLead(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除这个潜在客户吗？"
                ok-text="是"
                cancel-text="否"
                @confirm="deleteLead(record.id)"
              >
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 添加/编辑潜在客户模态框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :footer="null"
      width="600px"
    >
      <a-form
        :model="leadForm"
        :rules="formRules"
        ref="leadFormRef"
        layout="vertical"
      >
        <a-form-item label="潜在客户名称" name="name">
          <a-input v-model:value="leadForm.name" placeholder="请输入潜在客户名称" />
        </a-form-item>
        <a-form-item label="联系人" name="contact">
          <a-input v-model:value="leadForm.contact" placeholder="请输入联系人姓名" />
        </a-form-item>
        <a-form-item label="联系电话" name="phone">
          <a-input v-model:value="leadForm.phone" placeholder="请输入联系电话" />
        </a-form-item>
        <a-form-item label="邮箱" name="email">
          <a-input v-model:value="leadForm.email" placeholder="请输入邮箱地址" />
        </a-form-item>
        <a-form-item label="公司" name="company">
          <a-input v-model:value="leadForm.company" placeholder="请输入公司名称" />
        </a-form-item>
        <a-form-item label="潜在客户状态" name="status">
          <a-select v-model:value="leadForm.status" placeholder="请选择潜在客户状态">
            <a-select-option value="new">新线索</a-select-option>
            <a-select-option value="contacted">已联系</a-select-option>
            <a-select-option value="qualified">已合格</a-select-option>
            <a-select-option value="unqualified">不合格</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="来源渠道" name="source">
          <a-select v-model:value="leadForm.source" placeholder="请选择来源渠道">
            <a-select-option value="website">网站</a-select-option>
            <a-select-option value="referral">推荐</a-select-option>
            <a-select-option value="social_media">社交媒体</a-select-option>
            <a-select-option value="event">活动</a-select-option>
            <a-select-option value="other">其他</a-select-option>
          </a-select>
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
import type { FormInstance } from 'ant-design-vue'

// 定义潜在客户类型
interface Lead {
  id: number
  name: string
  contact: string
  phone: string
  email: string
  company: string
  status: string
  source: string
}

// 表格列定义
const columns = [
  {
    title: '潜在客户名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '联系人',
    dataIndex: 'contact',
    key: 'contact',
  },
  {
    title: '联系电话',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: '邮箱',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: '公司',
    dataIndex: 'company',
    key: 'company',
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    slots: { customRender: 'status' },
  },
  {
    title: '来源',
    dataIndex: 'source',
    key: 'source',
  },
  {
    title: '操作',
    key: 'action',
    width: '200px',
  },
]

// 响应式数据
const searchText = ref('')
const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('添加潜在客户')

// 潜在客户表单
const leadForm = reactive({
  id: 0,
  name: '',
  contact: '',
  phone: '',
  email: '',
  company: '',
  status: 'new',
  source: 'website'
})

// 潜在客户数据
const leadData = ref<Lead[]>([
  { id: 1, name: '科技有限公司', contact: '张经理', phone: '13800138005', email: 'zhang@tech.com', company: '科技有限公司', status: 'contacted', source: 'website' },
  { id: 2, name: '创新工作室', contact: '李设计师', phone: '13800138006', email: 'li@innovation.com', company: '创新工作室', status: 'new', source: 'referral' },
  { id: 3, name: '未来企业', contact: '王总监', phone: '13800138007', email: 'wang@future.com', company: '未来企业', status: 'qualified', source: 'social_media' },
  { id: 4, name: '发展集团', contact: '刘总', phone: '13800138008', email: 'liu@development.com', company: '发展集团', status: 'unqualified', source: 'event' },
  { id: 5, name: '进步公司', contact: '陈主任', phone: '13800138009', email: 'chen@progress.com', company: '进步公司', status: 'new', source: 'other' }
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
    { required: true, message: '请输入潜在客户名称', trigger: 'blur' },
  ],
  contact: [
    { required: true, message: '请输入联系人姓名', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' },
  ]
}

// 获取状态文本
const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    'new': '新线索',
    'contacted': '已联系',
    'qualified': '已合格',
    'unqualified': '不合格'
  }
  return statusMap[status] || status
}

// 获取状态颜色
const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    'new': 'blue',
    'contacted': 'orange',
    'qualified': 'green',
    'unqualified': 'red'
  }
  return colorMap[status] || 'default'
}

// 搜索功能
const onSearch = (value: string) => {
  console.log('搜索:', value)
  // 实际项目中这里会调用API进行搜索
}

// 显示添加潜在客户模态框
const showAddLeadModal = () => {
  modalTitle.value = '添加潜在客户'
  Object.assign(leadForm, {
    id: 0,
    name: '',
    contact: '',
    phone: '',
    email: '',
    company: '',
    status: 'new',
    source: 'website'
  })
  modalVisible.value = true
}

// 查看潜在客户
const viewLead = (record: Lead) => {
  console.log('查看潜在客户:', record)
  // 实现查看潜在客户详情的逻辑
}

// 编辑潜在客户
const editLead = (record: Lead) => {
  modalTitle.value = '编辑潜在客户'
  Object.assign(leadForm, record)
  modalVisible.value = true
}

// 转换为客户的操作
const convertToCustomer = (record: Lead) => {
  console.log('转换为顾客:', record)
  // 这里可以实现将潜在客户转换为客户的功能
  // 例如：打开一个新表单或调用API
}

// 删除潜在客户
const deleteLead = (id: number) => {
  leadData.value = leadData.value.filter(lead => lead.id !== id)
  console.log('删除潜在客户ID:', id)
}

// 提交表单
const submitForm = () => {
  const leadFormRef = ref()
  // 在实际项目中需要获取到form实例
  // leadFormRef.value.validate().then(() => {
    if (leadForm.id) {
      // 编辑现有潜在客户
      const index = leadData.value.findIndex(l => l.id === leadForm.id)
      if (index !== -1) {
        leadData.value[index] = { ...leadForm }
      }
    } else {
      // 添加新潜在客户
      const newLead = {
        ...leadForm,
        id: Math.max(...leadData.value.map(l => l.id)) + 1
      }
      leadData.value.push(newLead)
    }
    
    modalVisible.value = false
    console.log('提交潜在客户数据:', leadForm)
  // }).catch(error => {
  //   console.log('表单验证失败:', error)
  // })
}

onMounted(() => {
  // 初始化数据
  pagination.value.total = leadData.value.length
})
</script>

<style scoped>
.leads {
  padding: 24px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>