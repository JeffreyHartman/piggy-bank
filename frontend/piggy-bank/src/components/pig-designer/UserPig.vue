<!-- src/components/pig-designer/UserPig.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePigPartsStore } from '@/stores/pigPartsStore';
import PigFeature from './PigFeature.vue';

const props = defineProps({
  pigId: {
    type: String,
    default: '', // When empty, use current user's pig
  },
  size: {
    type: String,
    default: 'medium',
  },
});

const pigPartsStore = usePigPartsStore();
const bodyRef = ref(null);

const pigTransform = computed(() => {
  switch (props.size) {
    case 'small':
      return 'translate(50, 50) scale(0.15)';
    case 'medium':
      return 'translate(0, 0) scale(0.25)';
    case 'large':
      return 'translate(0, 0) scale(0.25)';
    default:
      return 'translate(0, 0) scale(0.25)';
  }
});

// Get pig data based on pigId or use current user's pig
const pigData = computed(() => {
  if (props.pigId) {
    // Future implementation: fetch pig by ID from API/store
    // return pigPartsStore.getPigById(props.pigId);
    return null; // Placeholder until implemented
  }
  return {
    bodyPath: pigPartsStore.selectedBody?.path || '',
  };
});

// Extract paths and connection points
const bodyPath = computed(() => pigData.value?.bodyPath || '');
</script>

<template>
  <div
    class="bg-gray-50 rounded-lg flex flex-col relative"
    :class="{
      'h-40': size === 'small',
      'h-64': size === 'medium',
      'h-96': size === 'large',
    }"
  >
    <div
      class="relative w-full h-full flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 200 200"
        class="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <g id="pig-container" :transform="pigTransform">
          <PigFeature
            v-if="bodyPath"
            :path="bodyPath"
            ref="bodyRef"
            :key="'body-' + bodyPath"
            class="pig-body"
          />

          <PigFeature
            v-if="pigPartsStore.selectedFaceProp?.path"
            :path="pigPartsStore.selectedFaceProp.path"
            :key="'faceProp-' + pigPartsStore.selectedFaceProp.path"
            :x="40"
            :y="280"
            :scale="3.2"
            class="pig-face-prop"
          />
        </g>
      </svg>
    </div>
  </div>
</template>
