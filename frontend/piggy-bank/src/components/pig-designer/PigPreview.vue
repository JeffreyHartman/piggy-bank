<!-- src/components/pig-designer/PigPreview.vue -->
<script setup lang="ts">
import { ref, computed, } from 'vue';
import { usePigPartsStore } from '@/stores/pigPartsStore';
import PigPart from './PigPart.vue';

// Store access
const pigPartsStore = usePigPartsStore();

// Debug mode
const debug = ref(false);

// References to components
const bodyRef = ref(null);
const headRef = ref(null);

// Get paths from store
const bodyPath = computed(() => pigPartsStore.selectedBody?.path || '');
const headPath = computed(() => pigPartsStore.selectedHead?.path || '');

// Get connection points directly from the store
const bodyConnectionPoints = computed(() => 
  pigPartsStore.selectedBody?.connectionPoints || {}
);

const headConnectionPoints = computed(() => 
  pigPartsStore.selectedHead?.connectionPoints || {}
);

// Calculate head position based on connection points
const headPosition = computed(() => {
  if (!bodyConnectionPoints.value.head || !headConnectionPoints.value.body) 
    return { x: 0, y: 0 };
  
  const bodyHeadPoint = bodyConnectionPoints.value.head;
  const headBodyPoint = headConnectionPoints.value.body;
  
  return {
    x: bodyHeadPoint.x - headBodyPoint.x,
    y: bodyHeadPoint.y - headBodyPoint.y
  };
});
</script>

<template>
  <div class="h-96 bg-gray-50 rounded-lg flex flex-col relative">
    <div class="flex-grow flex items-center justify-center overflow-hidden">
      <svg 
        viewBox="0 0 200 200" 
        class="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <!-- Pig parts are positioned relative to this container -->
        <g id="pig-container" transform="translate(0, 60) scale(1.8)">
          <!-- Body is rendered first (below head) -->
          <PigPart 
            v-if="bodyPath" 
            :path="bodyPath" 
            :debug="debug"
            :connectionPoints="bodyConnectionPoints"
            ref="bodyRef"
            :key="'body-' + bodyPath"
            class="pig-body"
          />
          
          <PigPart 
            v-if="headPath" 
            :path="headPath" 
            :debug="debug"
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