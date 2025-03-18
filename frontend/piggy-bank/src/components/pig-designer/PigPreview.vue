<!-- src/components/pig-designer/PigPreview.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePigPartsStore } from '@/stores/pigPartsStore';
import PigPart from './PigPart.vue';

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
const headRef = ref(null);

const pigTransform = computed(() => {
  switch (props.size) {
    case 'small':
      return 'translate(0, 30) scale(1.0)';
    case 'medium':
      return 'translate(0, 45) scale(1.8)';
    case 'large':
      return 'translate(0, 60) scale(1.8)';
    default:
      return 'translate(0, 45) scale(1.4)';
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
    headPath: pigPartsStore.selectedHead?.path || '',
    bodyConnectionPoints: pigPartsStore.selectedBody?.connectionPoints || {},
    headConnectionPoints: pigPartsStore.selectedHead?.connectionPoints || {},
  };
});

// Extract paths and connection points
const bodyPath = computed(() => pigData.value?.bodyPath || '');
const headPath = computed(() => pigData.value?.headPath || '');
const bodyConnectionPoints = computed(
  () => pigData.value?.bodyConnectionPoints || {}
);
const headConnectionPoints = computed(
  () => pigData.value?.headConnectionPoints || {}
);

// Calculate head position based on connection points
const headPosition = computed(() => {
  if (!bodyConnectionPoints.value.head || !headConnectionPoints.value.body)
    return { x: 0, y: 0 };

  const bodyHeadPoint = bodyConnectionPoints.value.head;
  const headBodyPoint = headConnectionPoints.value.body;

  return {
    x: bodyHeadPoint.x - headBodyPoint.x,
    y: bodyHeadPoint.y - headBodyPoint.y,
  };
});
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
        <!-- Pig parts are positioned relative to this container -->
        <g id="pig-container" :transform="pigTransform">
          <!-- Body is rendered first (below head) -->
          <PigPart
            v-if="bodyPath"
            :path="bodyPath"
            :connectionPoints="bodyConnectionPoints"
            ref="bodyRef"
            :key="'body-' + bodyPath"
            class="pig-body"
          />

          <PigPart
            v-if="headPath"
            :path="headPath"
            :x="headPosition.x"
            :y="headPosition.y"
            :connectionPoints="headConnectionPoints"
            ref="headRef"
            :key="'head-' + headPath"
            class="pig-head"
          />
        </g>
      </svg>
    </div>
  </div>
</template>
