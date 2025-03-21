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
const headRef = ref(null);
const legsRef = ref(null);
const tailRef = ref(null);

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
    legsPath: pigPartsStore.selectedLegs?.path || '',
    bodyConnectionPoints: pigPartsStore.selectedBody?.connectionPoints || {},
    headConnectionPoints: pigPartsStore.selectedHead?.connectionPoints || {},
    legsConnectionPoints: pigPartsStore.selectedLegs?.connectionPoints || {},
  };
});

// Extract paths and connection points
const bodyPath = computed(() => pigData.value?.bodyPath || '');
const headPath = computed(() => pigData.value?.headPath || '');
const legsPath = computed(() => pigData.value?.legsPath || '');
const bodyConnectionPoints = computed(
  () => pigData.value?.bodyConnectionPoints || {}
);
const headConnectionPoints = computed(
  () => pigData.value?.headConnectionPoints || {}
);
const legsConnectionPoints = computed(
  () => pigData.value?.legsConnectionPoints || {}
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

const legsPosition = computed(() => {
  if (!bodyConnectionPoints.value.legs || !legsConnectionPoints.value.body)
    return { x: 0, y: 0 };

  const bodyLegsPoint = bodyConnectionPoints.value.legs;
  const legsBodyPoint = legsConnectionPoints.value.body;

  return {
    x: bodyLegsPoint.x - legsBodyPoint.x,
    y: bodyLegsPoint.y - legsBodyPoint.y,
  };
});

const tailPath = computed(() => pigPartsStore.selectedTail?.path || '');
const tailPosition = computed(() => {
  const bodyConnectionPoint = pigPartsStore.selectedBody?.connectionPoints
    ?.tail || { x: 0, y: 0 };
  const tailConnectionPoint = pigPartsStore.selectedTail?.connectionPoints
    ?.body || { x: 0, y: 0 };

  return {
    x: bodyConnectionPoint.x - tailConnectionPoint.x,
    y: bodyConnectionPoint.y - tailConnectionPoint.y,
  };
});
const tailConnectionPoints = computed(
  () => pigPartsStore.selectedTail?.connectionPoints || {}
);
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
          <!-- Order is important so that elements will render on top of each other correctly -->
          <PigPart
            v-if="legsPath"
            :path="legsPath"
            :x="legsPosition.x"
            :y="legsPosition.y"
            :connectionPoints="legsConnectionPoints"
            ref="legsRef"
            :key="'legs-' + legsPath"
            class="pig-legs"
          />
          <PigPart
            v-if="bodyPath"
            :path="bodyPath"
            :connectionPoints="bodyConnectionPoints"
            ref="bodyRef"
            :key="'body-' + bodyPath"
            class="pig-body"
          />
          <!-- <PigPart
            v-if="tailPath"
            :path="tailPath"
            :x="tailPosition.x"
            :y="tailPosition.y"
            :connectionPoints="tailConnectionPoints"
            ref="tailRef"
            :key="'tail-' + tailPath"
            class="pig-tail"
          /> -->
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

          <!-- Debug Connection Points -->
          <g v-if="debug">
            <!-- Body connection points -->
            <g v-if="debugPoints.body">
              <circle
                v-for="(point, name) in debugPoints.body"
                :key="'debug-body-' + name"
                :cx="point.x"
                :cy="point.y"
                r="2"
                fill="blue"
                stroke="white"
                stroke-width="0.5"
              />
            </g>

            <!-- Head connection points -->
            <g
              v-if="debugPoints.head"
              :transform="`translate(${headPosition.x}, ${headPosition.y})`"
            >
              <circle
                v-for="(point, name) in debugPoints.head"
                :key="'debug-head-' + name"
                :cx="point.x"
                :cy="point.y"
                r="2"
                fill="red"
                stroke="white"
                stroke-width="0.5"
              />
            </g>

            <!-- Legs connection points -->
            <g
              v-if="debugPoints.legs"
              :transform="`translate(${legsPosition.x}, ${legsPosition.y})`"
            >
              <circle
                v-for="(point, name) in debugPoints.legs"
                :key="'debug-legs-' + name"
                :cx="point.x"
                :cy="point.y"
                r="2"
                fill="green"
                stroke="white"
                stroke-width="0.5"
              />
            </g>

            <!-- Tail connection points -->
            <g
              v-if="debugPoints.tail"
              :transform="`translate(${tailPosition.x}, ${tailPosition.y})`"
            >
              <circle
                v-for="(point, name) in debugPoints.tail"
                :key="'debug-tail-' + name"
                :cx="point.x"
                :cy="point.y"
                r="2"
                fill="purple"
                stroke="white"
                stroke-width="0.5"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  </div>
</template>
