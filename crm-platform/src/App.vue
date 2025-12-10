<template>
  <a-config-provider :locale="zhCN">
    <a-layout style="min-height: 100vh;">
      <Sidebar v-model:collapsed="sidebarCollapsed" />
      <a-layout>
        <Header :collapsed="sidebarCollapsed" @toggle-sidebar="toggleSidebar" />
        <a-layout-content style="margin: 16px; padding: 24px; background: #fff;">
          <router-view />
        </a-layout-content>
        <a-layout-footer style="text-align: center; padding: 16px;">
          CRM Platform ©2023 Created by CRM Team
        </a-layout-footer>
      </a-layout>
    </a-layout>
  </a-config-provider>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import Sidebar from './components/Sidebar.vue';
import Header from './components/Header.vue';
import { useMainStore } from './store';

const store = useMainStore();
const sidebarCollapsed = ref(false);

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value;
  store.toggleSidebar();
};
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
}
</style>