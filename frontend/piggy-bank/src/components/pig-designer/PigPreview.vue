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
  debug: {
    type: Boolean,
    default: false,
  },
  debugPoints: {
    type: Object,
    default: () => ({}),
  },
});

const pigPartsStore = usePigPartsStore();
const bodyRef = ref(null);

const pigTransform = computed(() => {
  // TODO: determine if we really need these different sizes, as the svg should constrain itself to the parent
  if (bodyPath.value.includes('Pig.svg')) {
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
  }

  // Original transform for modular parts
  // TODO: can remove this if all the old modular parts are removed (head, legs, etc.)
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
    legsPath: pigPartsStore.selectedLegs?.path || '',
    bodyConnectionPoints: pigPartsStore.selectedBody?.connectionPoints || {},
    headConnectionPoints: pigPartsStore.selectedHead?.connectionPoints || {},
    legsConnectionPoints: pigPartsStore.selectedLegs?.connectionPoints || {},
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
          <PigPart
            v-if="bodyPath"
            :path="bodyPath"
            ref="bodyRef"
            :key="'body-' + bodyPath"
            class="pig-body"
          />

          <g transform="translate(40, 280) scale(3.2)">
            <PigPart
              v-if="pigPartsStore.selectedFaceProp?.path"
              :path="pigPartsStore.selectedFaceProp.path"
              :key="'faceProp-' + pigPartsStore.selectedFaceProp.path"
              class="pig-face-prop"
            />
          </g>
        </g>
      </svg>
    </div>
  </div>
</template>
