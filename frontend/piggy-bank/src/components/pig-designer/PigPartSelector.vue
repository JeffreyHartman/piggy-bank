<!-- src/components/pig-designer/PigPartSelector.vue -->
<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue';
import type { PigPart } from '@/types/pig';

const props = defineProps<{
  partType: string;
  parts: PigPart[];
  modelValue: string;
  allowNone?: boolean;
}>();

console.log(`${props.partType} parts:`, props.parts);

const isExpanded = ref(false);
const enabledParts = computed(() => {
  const filtered = props.parts.filter((part) => part.enabled !== false);

  // Add "None" option if allowNone is true
  if (props.allowNone) {
    return [
      {
        id: '',
        name: 'None',
        path: '',
        connectionPoints: {},
        enabled: true,
      },
      ...filtered,
    ];
  }

  return filtered;
});

const selectedPart = computed(() => {
  const part = enabledParts.value.find((part) => part.id === props.modelValue);
  // If no part is selected and allowNone is true, return the "None" option
  if (!part && props.allowNone) {
    return {
      id: '',
      name: 'None',
      path: '',
      connectionPoints: {},
      enabled: true,
    };
  }
  return part;
});

const hasMultipleParts = computed(() => enabledParts.value.length > 1);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

function selectPart(partId: string) {
  console.log('Selecting part with ID:', partId);
  emit('update:modelValue', partId);
}

function toggleExpanded() {
  isExpanded.value = !isExpanded.value;
}

// SVG preview cache
const svgPreviews = ref<Record<string, string>>({});

// Load SVG previews for all parts
async function loadSvgPreviews() {
  for (const part of enabledParts.value) {
    if (part.path && !svgPreviews.value[part.path]) {
      try {
        const response = await fetch(part.path);
        if (!response.ok) {
          console.error(`Failed to load SVG: ${response.statusText}`);
          svgPreviews.value[part.path] = '';
          continue;
        }

        const text = await response.text();
        let svgContent = text;

        // Extract content if it's a full SVG
        if (text.includes('<svg')) {
          const svgMatch = text.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
          svgContent = svgMatch ? svgMatch[1] : text;
        }

        // Store in cache
        svgPreviews.value[part.path] = svgContent;
      } catch (err) {
        console.error('Error loading SVG preview:', err);
        svgPreviews.value[part.path] = '';
      }
    }
  }
}

// Load SVG previews when component mounts or parts change
onMounted(loadSvgPreviews);
watch(() => props.parts, loadSvgPreviews);
</script>

<template>
  <div class="bg-gray-50 p-4 rounded-lg shadow-sm">
    <!-- Expando drawer button -->
    <div class="flex justify-between items-center mb-3">
      <h2 class="text-lg font-medium">Select {{ partType }}</h2>
      <button
        v-if="hasMultipleParts"
        @click="toggleExpanded"
        class="text-gray-500 hover:text-gray-700 focus:outline-none"
        aria-label="Toggle part selector"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          :class="{ 'transform rotate-180': isExpanded }"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>

    <!-- Selected part (when collapsed) -->
    <div
      v-if="!isExpanded && selectedPart"
      class="flex items-center p-2 rounded bg-pink-50 border border-pink-200 cursor-pointer"
      @click="toggleExpanded"
    >
      <div
        class="w-12 h-12 bg-white rounded border flex items-center justify-center mr-3 overflow-hidden"
      >
        <svg viewBox="0 0 100 100" class="w-10 h-10">
          <!-- Add a centered group with appropriate scaling -->
          <g transform="translate(10, 25) scale(0.7)">
            <g
              v-html="
                selectedPart.path ? svgPreviews[selectedPart.path] || '' : ''
              "
            ></g>
          </g>
        </svg>
      </div>
      <div class="flex-1">
        <div class="font-medium">{{ selectedPart.name }}</div>
      </div>
    </div>

    <!-- All parts (when expanded) -->
    <div v-if="isExpanded" class="space-y-2">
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
          <svg viewBox="0 0 100 100" class="w-10 h-10">
            <!-- Add a centered group with appropriate scaling -->
            <g transform="translate(10, 25) scale(0.7)">
              <g v-html="part.path ? svgPreviews[part.path] || '' : ''"></g>
            </g>
          </svg>
        </div>

        <div class="flex-1">
          <div class="font-medium">{{ part.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
