<!-- src/components/pig-designer/PigPreview.vue -->
<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue';
import { svgService, type Svg } from '@/services/svg/svg-service';

const props = defineProps<{
  bodyComponent: string;
  headComponent: string;
}>();

const svgContainer = ref<HTMLDivElement | null>(null);
const svgDrawing = ref<Svg | null>(null);

// Connection points defined relative to each part's coordinate system
// TODO: refactor this into something we can reuse elsewhere
const bodyHeadConnection = ref({ x: 70, y: 40 });
const headBodyConnection = ref({ x: 20, y: 60 });

// Keep track of the current viewBox to prevent flickering
const currentViewBox = ref('0 0 200 200');

// Debug state
const debug = ref(false);
const logMessages = ref<string[]>([]);

// Toggle debug mode
function toggleDebug() {
  debug.value = !debug.value;

  if (svgDrawing.value) {
    const options = {
      bodyHeadConnection: bodyHeadConnection.value,
      headBodyConnection: headBodyConnection.value,
      dx: bodyHeadConnection.value.x - headBodyConnection.value.x,
      dy: bodyHeadConnection.value.y - headBodyConnection.value.y,
    };

    svgService.toggleDebug(svgDrawing.value, debug.value, options);
  } else {
    updatePig();
  }
}

/**
 * Update the pig based on the current props and connection points.
 * This function is called whenever the props or connection points change.
 * Note: This is still tightly coupled with svg.js despite a lot of abstraction into svg-service.ts.
 *        If svg library or logic changes, this may need to be refactored as well.
 */
async function updatePig() {
  try {
    // Initialize SVG if needed
    if (!svgDrawing.value && svgContainer.value) {
      svgDrawing.value = svgService.initializeSvgDrawing(
        svgContainer.value,
        currentViewBox.value
      );
    }

    if (!svgDrawing.value) return;

    // Build complete pig using service
    const { pigGroup } = await svgService.buildCompletePig(
      svgDrawing.value,
      props.bodyComponent,
      props.headComponent,
      bodyHeadConnection.value,
      headBodyConnection.value,
      debug.value
    );

    // Ensure proper z-indexing after building
    const headGroup = pigGroup.findOne('#head-group');
    if (headGroup) {
      headGroup.forward();
    }

    // Update viewBox
    currentViewBox.value = svgService.updateViewBoxIfNeeded(
      svgDrawing.value,
      pigGroup,
      currentViewBox.value
    );
  } catch (error) {
    console.error('Error updating pig:', error);
  }
}

// Watch for props changes
watch(
  () => [props.bodyComponent, props.headComponent],
  () => {
    nextTick(() => updatePig());
  }
);

/**
 * Watch for connection point changes
 * Should only occur in debug mode
 */
watch(
  () => [
    bodyHeadConnection.value.x,
    bodyHeadConnection.value.y,
    headBodyConnection.value.x,
    headBodyConnection.value.y,
  ],
  () => {
    updatePig();
  }
);

// Initialize on mount
onMounted(async () => {
  await nextTick();
  updatePig();
});
</script>

<template>
  <div class="h-96 bg-gray-50 rounded-lg flex flex-col relative">
    <div
      ref="svgContainer"
      class="flex-grow flex items-center justify-center overflow-hidden"
    ></div>

    <!-- Debug toggle button -->
    <button
      @click="toggleDebug"
      class="absolute top-4 right-4 bg-gray-200 text-xs p-1 rounded opacity-50 hover:opacity-100 z-50"
    >
      {{ debug ? 'Hide Debug' : 'Show Debug' }}
    </button>

    <!-- Debug panel -->
    <div
      v-if="debug"
      class="absolute top-0 right-0 bottom-0 w-64 bg-white shadow-lg overflow-auto z-40"
    >
      <div
        class="p-2 bg-gray-200 border-b text-xs font-bold flex justify-between"
      >
        <span>Debug Controls</span>
      </div>

      <!-- Connection point controls -->
      <div class="p-2 bg-gray-100 border-b">
        <div class="text-xs font-medium mb-1">Body Connection Point:</div>
        <div class="flex gap-2 mb-2">
          <label class="inline-flex items-center">
            X:
            <input
              type="number"
              v-model.number="bodyHeadConnection.x"
              class="ml-1 w-16 text-xs p-1 border rounded"
            />
          </label>
          <label class="inline-flex items-center">
            Y:
            <input
              type="number"
              v-model.number="bodyHeadConnection.y"
              class="ml-1 w-16 text-xs p-1 border rounded"
            />
          </label>
        </div>

        <div class="text-xs font-medium mb-1">Head Connection Point:</div>
        <div class="flex gap-2">
          <label class="inline-flex items-center">
            X:
            <input
              type="number"
              v-model.number="headBodyConnection.x"
              class="ml-1 w-16 text-xs p-1 border rounded"
            />
          </label>
          <label class="inline-flex items-center">
            Y:
            <input
              type="number"
              v-model.number="headBodyConnection.y"
              class="ml-1 w-16 text-xs p-1 border rounded"
            />
          </label>
        </div>
      </div>

      <!-- Log messages -->
      <div class="p-2">
        <div class="text-xs font-medium mb-1">Log Messages:</div>
        <div
          v-for="(msg, index) in logMessages"
          :key="index"
          class="text-xs text-gray-600 mb-1"
        >
          {{ msg }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
label {
  margin-right: 0.5rem;
  font-size: 0.75rem;
}
input[type='number'] {
  width: 3rem;
}
</style>
