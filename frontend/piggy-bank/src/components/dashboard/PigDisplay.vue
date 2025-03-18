<!-- src/components/dashboard/PigDisplay.vue -->
<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ref } from 'vue';
import { usePigPartsStore } from '@/stores/pigPartsStore';
import PigPreview from '@/components/pig-designer/PigPreview.vue';

const router = useRouter();

const pigPartsStore = usePigPartsStore();
const pigName = ref(pigPartsStore.selectedPig.name || '');

const goToDesigner = () => {
  router.push({ name: 'PigDesigner' });
};
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex justify-between items-center mb-4">
      <button
        @click="goToDesigner"
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
      >
        Edit Pig
      </button>
      <h2 class="text-xl mb-4">{{ pigName }}</h2>
    </div>
    <div>
      <PigPreview size="medium" />
    </div>
  </div>
</template>
