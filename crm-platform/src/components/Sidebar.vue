<template>
  <a-layout-sider
    v-model:collapsed="collapsed"
    :trigger="null"
    collapsible
    width="250"
    class="sidebar"
  >
    <div class="logo">
      <img src="../assets/logo.png" alt="Logo" style="width: 32px; height: 32px; margin-right: 8px;" />
      <h2 v-if="!collapsed" style="margin: 0; color: white;">CRM Platform</h2>
    </div>
    <a-menu
      v-model:selectedKeys="selectedKeys"
      theme="dark"
      mode="inline"
      @click="handleMenuClick"
    >
      <a-menu-item key="dashboard">
        <dashboard-outlined />
        <span>Dashboard</span>
      </a-menu-item>
      <a-menu-item key="customers">
        <team-outlined />
        <span>Customers</span>
      </a-menu-item>
      <a-menu-item key="leads">
        <user-add-outlined />
        <span>Leads</span>
      </a-menu-item>
      <a-menu-item key="deals">
        <dollar-outlined />
        <span>Deals</span>
      </a-menu-item>
      <a-menu-item key="reports">
        <bar-chart-outlined />
        <span>Reports</span>
      </a-menu-item>
    </a-menu>
  </a-layout-sider>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { 
  DashboardOutlined, 
  TeamOutlined, 
  UserAddOutlined, 
  DollarOutlined, 
  BarChartOutlined 
} from '@ant-design/icons-vue';

const router = useRouter();
const selectedKeys = ref<string[]>(['dashboard']);
const collapsed = ref(false);

// 监听路由变化更新选中菜单项
watch(
  () => router.currentRoute.value.name,
  (newRoute) => {
    if (newRoute) {
      selectedKeys.value = [String(newRoute)];
    }
  },
  { immediate: true }
);

const handleMenuClick = (e: { key: string }) => {
  router.push({ name: e.key });
};
</script>

<style scoped>
.sidebar {
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 100;
  overflow: auto;
}

.logo {
  display: flex;
  align-items: center;
  padding: 16px;
  background: #001529;
  color: white;
  font-size: 18px;
  font-weight: bold;
}

.sidebar :deep(.ant-menu) {
  background: transparent;
}
</style>