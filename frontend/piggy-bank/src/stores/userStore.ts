import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { fetchUserInfo, type UserInfo } from '@/services/api';

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // Computed property to get first name
  const firstName = computed(() => {
    if (!userInfo.value?.fullName) return '';
    return userInfo.value.fullName.split(' ')[0];
  });

  // Action to load user info
  async function loadUserInfo() {
    isLoading.value = true;
    error.value = null;
    
    try {
      userInfo.value = await fetchUserInfo();
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error';
      console.error('Error loading user info:', err);
    } finally {
      isLoading.value = false;
    }
  }

  return {
    userInfo,
    isLoading,
    error,
    firstName,
    loadUserInfo
  };
});