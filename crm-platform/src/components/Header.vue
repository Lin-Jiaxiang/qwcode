<template>
  <a-layout-header class="header">
    <div class="header-content">
      <menu-unfold-outlined
        v-if="collapsed"
        class="trigger"
        @click="() => $emit('toggleSidebar')"
      />
      <menu-fold-outlined
        v-else
        class="trigger"
        @click="() => $emit('toggleSidebar')"
      />
      <div class="user-info">
        <a-dropdown>
          <a-avatar class="user-avatar" size="large" :style="{ backgroundColor: '#87d068' }">
            <span>{{ userInitials }}</span>
          </a-avatar>
          <template #overlay>
            <a-menu>
              <a-menu-item>
                <user-outlined />
                Profile
              </a-menu-item>
              <a-menu-item>
                <setting-outlined />
                Settings
              </a-menu-item>
              <a-menu-divider />
              <a-menu-item @click="handleLogout">
                <logout-outlined />
                Logout
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { 
  UserOutlined, 
  SettingOutlined, 
  LogoutOutlined, 
  MenuUnfoldOutlined, 
  MenuFoldOutlined 
} from '@ant-design/icons-vue';

interface Props {
  collapsed: boolean;
}

interface Emits {
  (e: 'toggleSidebar'): void;
}

defineProps<Props>();
defineEmits<Emits>();

const userInfo = {
  name: 'Admin User'
};

const userInitials = computed(() => {
  const names = userInfo.name.split(' ');
  return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
});

const handleLogout = () => {
  console.log('Logout clicked');
  // 实现登出逻辑
};
</script>

<style scoped>
.header {
  background: #fff;
  padding: 0;
  z-index: 10;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
}

.trigger {
  font-size: 18px;
  line-height: 64px;
  padding: 0 24px;
  cursor: pointer;
  transition: color 0.3s;
}

.trigger:hover {
  color: #1890ff;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  cursor: pointer;
}
</style>