<!-- src/components/pig-designer/parts/PigPart.vue -->
<script setup lang="ts">
import { usePigPartLoader } from '@/composables/usePigPartLoader';
import type { ConnectionPoint } from '@/types/pig';

const props = defineProps<{
  path: string;
  debug?: boolean;
  x?: number;
  y?: number;
  connectionPoints: Record<string, ConnectionPoint>;
}>();

// Use the composable to load the SVG content
const { svgContent } = usePigPartLoader(props.path);

// Expose connection points for parent components if needed
defineExpose({
  connectionPoints: props.connectionPoints
});
</script>

<template>
  <g class="pig-part" :transform="`translate(${x || 0}, ${y || 0})`">
    <!-- Render the SVG content -->
    <!-- eslint-disable vue/no-v-text-v-html-on-component -->
    <g v-html="svgContent"></g>
    <!-- eslint-enable vue/no-v-text-v-html-on-component -->
  </g>
</template>