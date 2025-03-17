<!-- src/components/pig-designer/PigPartSelector.vue -->
<script setup lang="ts">
import { computed } from 'vue';
import type { PigPart } from '@/types/pig';

const props = defineProps<{
  partType: string;
  parts: PigPart[];
  modelValue: string;
}>();

const enabledParts = computed(() => props.parts.filter(part => part.enabled !== false));

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

function selectPart(partId: string) {
  emit('update:modelValue', partId);
}
</script>

<template>
  <div class="bg-gray-50 p-4 rounded-lg shadow-sm">
    <h2 class="text-lg font-medium mb-3">Select {{ partType }}</h2>

    <div class="space-y-2">
      <div
        v-for="part in enabledParts"
        :key="part.id"
        class="flex items-center p-2 rounded hover:bg-gray-100 cursor-pointer transition-colors"
        :class="{ 'bg-pink-50 border border-pink-200': part.id === modelValue }"
        @click="selectPart(part.id)"
      >
        <div
          class="w-12 h-12 bg-white rounded border flex items-center justify-center mr-3 overflow-hidden"
        >
          <!-- Preview image -->
          <img
            :src="part.path"
            :alt="part.name"
            class="w-10 h-10 object-contain"
          />
        </div>

        <div class="flex-1">
          <div class="font-medium">{{ part.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>