<!-- src/components/pig-designer/parts/PigPart.vue -->
<script setup lang="ts">
import { usePigPartLoader } from '@/composables/usePigPartLoader';

const props = defineProps<{
  path: string;
  x?: number;
  y?: number;
}>();

// Use the composable to load the SVG content
const { svgContent } = usePigPartLoader(props.path);
</script>

<template>
  <g class="pig-part" :transform="`translate(${x || 0}, ${y || 0})`">
    <!-- Render the SVG content -->
    <!-- eslint-disable vue/no-v-text-v-html-on-component -->
    <g v-html="svgContent"></g>
    <!-- eslint-enable vue/no-v-text-v-html-on-component -->
  </g>
</template>
