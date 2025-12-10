<template>
  <div class="customers">
    <a-card title="客户管理" :bordered="false">
      <div class="toolbar" style="margin-bottom: 16px;">
        <a-button type="primary" @click="showAddCustomerModal">
          <template #icon>
            <PlusOutlined />
          </template>
          添加客户
        </a-button>
        <a-input-search
          v-model:value="searchText"
          placeholder="搜索客户..."
          style="width: 300px; margin-left: 16px;"
          @search="onSearch"
        />
      </div>

      <a-table
        :columns="columns"
        :data-source="customerData"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
      >
        <template #bodyCell="{ column, text, record }">
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="viewCustomer(record)">查看</a-button>
              <a-button type="link" size="small" @click="editCustomer(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除这个客户吗？"
                ok-text="是"
                cancel-text="否"
                @confirm="deleteCustomer(record.id)"
              >
                <a-button type="link" danger size="small">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 添加/编辑客户模态框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :footer="null"
      width="600px"
    >
      <a-form
        :model="customerForm"
        :rules="formRules"
        ref="customerFormRef"
        layout="vertical"
      >
        <a-form-item label="客户名称" name="name">
          <a-input v-model:value="customerForm.name" placeholder="请输入客户名称" />
        </a-form-item>
        <a-form-item label="联系人" name="contact">
          <a-input v-model:value="customerForm.contact" placeholder="请输入联系人姓名" />
        </a-form-item>
        <a-form-item label="联系电话" name="phone">
          <a-input v-model:value="customerForm.phone" placeholder="请输入联系电话" />
        </a-form-item>
        <a-form-item label="邮箱" name="email">
          <a-input v-model:value="customerForm.email" placeholder="请输入邮箱地址" />
        </a-form-item>
        <a-form-item label="公司地址" name="address">
          <a-input v-model:value="customerForm.address" placeholder="请输入公司地址" />
        </a-form-item>
        <a-form-item label="客户状态" name="status">
          <a-select v-model:value="customerForm.status" placeholder="请选择客户状态">
            <a-select-option value="active">活跃</a-select-option>
            <a-select-option value="inactive">非活跃</a-select-option>
            <a-select-option value="potential">潜在</a-select-option>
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

// 定义客户类型
interface Customer {
  id: number
  name: string
  contact: string
  phone: string
  email: string
  address: string
  status: string
}

// 表格列定义
const columns = [
  {
    title: '客户名称',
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
    title: '客户状态',
    dataIndex: 'status',
    key: 'status',
    slots: { customRender: 'status' },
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
const modalTitle = ref('添加客户')
const customerFormRef = ref<FormInstance>()

// 客户表单
const customerForm = reactive({
  id: 0,
  name: '',
  contact: '',
  phone: '',
  email: '',
  address: '',
  status: 'active'
})

// 客户数据
const customerData = ref<Customer[]>([
  { id: 1, name: '阿里巴巴集团', contact: '马云', phone: '13800138000', email: 'contact@alibaba.com', address: '杭州市西湖区', status: 'active' },
  { id: 2, name: '腾讯公司', contact: '马化腾', phone: '13800138001', email: 'contact@tencent.com', address: '深圳市南山区', status: 'active' },
  { id: 3, name: '百度公司', contact: '李彦宏', phone: '13800138002', email: 'contact@baidu.com', address: '北京市海淀区', status: 'potential' },
  { id: 4, name: '字节跳动', contact: '张一鸣', phone: '13800138003', email: 'contact@bytedance.com', address: '北京市海淀区', status: 'active' },
  { id: 5, name: '京东集团', contact: '刘强东', phone: '13800138004', email: 'contact@jd.com', address: '北京市亦庄区', status: 'inactive' }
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
    { required: true, message: '请输入客户名称', trigger: 'blur' },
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

// 搜索功能
const onSearch = (value: string) => {
  console.log('搜索:', value)
  // 实际项目中这里会调用API进行搜索
}

// 显示添加客户模态框
const showAddCustomerModal = () => {
  modalTitle.value = '添加客户'
  Object.assign(customerForm, {
    id: 0,
    name: '',
    contact: '',
    phone: '',
    email: '',
    address: '',
    status: 'active'
  })
  modalVisible.value = true
}

// 查看客户
const viewCustomer = (record: Customer) => {
  console.log('查看客户:', record)
  // 实现查看客户详情的逻辑
}

// 编辑客户
const editCustomer = (record: Customer) => {
  modalTitle.value = '编辑客户'
  Object.assign(customerForm, record)
  modalVisible.value = true
}

// 删除客户
const deleteCustomer = (id: number) => {
  customerData.value = customerData.value.filter(customer => customer.id !== id)
  console.log('删除客户ID:', id)
}

// 提交表单
const submitForm = () => {
  customerFormRef.value?.validate().then(() => {
    if (customerForm.id) {
      // 编辑现有客户
      const index = customerData.value.findIndex(c => c.id === customerForm.id)
      if (index !== -1) {
        customerData.value[index] = { ...customerForm }
      }
    } else {
      // 添加新客户
      const newCustomer = {
        ...customerForm,
        id: Math.max(...customerData.value.map(c => c.id)) + 1
      }
      customerData.value.push(newCustomer)
    }
    
    modalVisible.value = false
    console.log('提交客户数据:', customerForm)
  }).catch(error => {
    console.log('表单验证失败:', error)
  })
}

onMounted(() => {
  // 初始化数据
  pagination.value.total = customerData.value.length
})
</script>

<style scoped>
.customers {
  padding: 24px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>