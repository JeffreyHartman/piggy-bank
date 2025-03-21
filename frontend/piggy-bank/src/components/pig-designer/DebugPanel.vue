<!-- src/components/pig-designer/DebugPanel.vue -->
<script setup lang="ts">
import { ref, watch } from 'vue';
import type { ConnectionPoint } from '@/types/pig';

interface DebugPoints {
  body: Record<string, ConnectionPoint>;
  head: Record<string, ConnectionPoint>;
  legs: Record<string, ConnectionPoint>;
  tail: Record<string, ConnectionPoint>;
}

const props = defineProps<{
  debugPoints: DebugPoints;
}>();

const emit = defineEmits<{
  (e: 'update:debugPoints', value: DebugPoints): void;
}>();

// Create local copy of debug points for editing
const localPoints = ref<DebugPoints>({
  body: { ...props.debugPoints.body },
  head: { ...props.debugPoints.head },
  legs: { ...props.debugPoints.legs },
  tail: { ...props.debugPoints.tail },
});

// Watch for changes from parent
watch(
  () => props.debugPoints,
  (newPoints) => {
    localPoints.value = {
      body: { ...newPoints.body },
      head: { ...newPoints.head },
      legs: { ...newPoints.legs },
      tail: { ...newPoints.tail },
    };
  },
  { deep: true }
);

// Helper function to adjust connection points
function adjustPoint(
  part: 'body' | 'head' | 'legs' | 'tail',
  point: string,
  axis: 'x' | 'y',
  amount: number
) {
  if (localPoints.value[part] && localPoints.value[part][point]) {
    localPoints.value[part][point][axis] += amount;
    emitUpdate();
  }
}

// Update point with direct input value
function updatePointValue(
  part: 'body' | 'head' | 'legs' | 'tail',
  point: string,
  axis: 'x' | 'y',
  value: string
) {
  const numValue = parseInt(value);
  if (
    !isNaN(numValue) &&
    localPoints.value[part] &&
    localPoints.value[part][point]
  ) {
    localPoints.value[part][point][axis] = numValue;
    emitUpdate();
  }
}

// Emit updated points to parent
function emitUpdate() {
  emit('update:debugPoints', {
    body: { ...localPoints.value.body },
    head: { ...localPoints.value.head },
    legs: { ...localPoints.value.legs },
    tail: { ...localPoints.value.tail },
  });
}
</script>

<template>
  <div class="p-4 bg-gray-100 rounded-lg">
    <h3 class="font-medium mb-4">Connection Points Debug</h3>

    <!-- Body Connection Points -->
    <div v-if="localPoints.body" class="mb-4">
      <h4 class="font-medium text-sm mb-2">Body Points</h4>
      <div
        v-for="(point, name) in localPoints.body"
        :key="`body-${name}`"
        class="mb-2"
      >
        <div class="flex items-center">
          <span class="w-16 text-sm">{{ name }}:</span>
          <div class="flex items-center mr-4">
            <span class="mr-1 text-sm">X:</span>
            <button
              @click="adjustPoint('body', name as string, 'x', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.x"
              @change="
                updatePointValue(
                  'body',
                  name as string,
                  'x',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('body', name as string, 'x', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
          <div class="flex items-center">
            <span class="mr-1 text-sm">Y:</span>
            <button
              @click="adjustPoint('body', name as string, 'y', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.y"
              @change="
                updatePointValue(
                  'body',
                  name as string,
                  'y',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('body', name as string, 'y', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Head Connection Points -->
    <div v-if="localPoints.head" class="mb-4">
      <h4 class="font-medium text-sm mb-2">Head Points</h4>
      <div
        v-for="(point, name) in localPoints.head"
        :key="`head-${name}`"
        class="mb-2"
      >
        <div class="flex items-center">
          <span class="w-16 text-sm">{{ name }}:</span>
          <div class="flex items-center mr-4">
            <span class="mr-1 text-sm">X:</span>
            <button
              @click="adjustPoint('head', name as string, 'x', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.x"
              @change="
                updatePointValue(
                  'head',
                  name as string,
                  'x',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('head', name as string, 'x', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
          <div class="flex items-center">
            <span class="mr-1 text-sm">Y:</span>
            <button
              @click="adjustPoint('head', name as string, 'y', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.y"
              @change="
                updatePointValue(
                  'head',
                  name as string,
                  'y',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('head', name as string, 'y', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Legs Connection Points -->
    <div v-if="localPoints.legs" class="mb-4">
      <h4 class="font-medium text-sm mb-2">Legs Points</h4>
      <div
        v-for="(point, name) in localPoints.legs"
        :key="`legs-${name}`"
        class="mb-2"
      >
        <div class="flex items-center">
          <span class="w-16 text-sm">{{ name }}:</span>
          <div class="flex items-center mr-4">
            <span class="mr-1 text-sm">X:</span>
            <button
              @click="adjustPoint('legs', name as string, 'x', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.x"
              @change="
                updatePointValue(
                  'legs',
                  name as string,
                  'x',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('legs', name as string, 'x', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
          <div class="flex items-center">
            <span class="mr-1 text-sm">Y:</span>
            <button
              @click="adjustPoint('legs', name as string, 'y', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.y"
              @change="
                updatePointValue(
                  'legs',
                  name as string,
                  'y',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('legs', name as string, 'y', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tail Connection Points -->
    <div v-if="localPoints.tail" class="mb-4">
      <h4 class="font-medium text-sm mb-2">Tail Points</h4>
      <div
        v-for="(point, name) in localPoints.tail"
        :key="`tail-${name}`"
        class="mb-2"
      >
        <div class="flex items-center">
          <span class="w-16 text-sm">{{ name }}:</span>
          <div class="flex items-center mr-4">
            <span class="mr-1 text-sm">X:</span>
            <button
              @click="adjustPoint('tail', name as string, 'x', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.x"
              @change="
                updatePointValue(
                  'tail',
                  name as string,
                  'x',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('tail', name as string, 'x', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
          <div class="flex items-center">
            <span class="mr-1 text-sm">Y:</span>
            <button
              @click="adjustPoint('tail', name as string, 'y', -1)"
              class="px-2 text-xs bg-gray-200 rounded-l"
            >
              -
            </button>
            <input
              type="number"
              :value="point.y"
              @change="
                updatePointValue(
                  'tail',
                  name as string,
                  'y',
                  ($event.target as HTMLInputElement).value
                )
              "
              class="w-14 text-center border-y border-gray-200 py-0.5 text-xs"
            />
            <button
              @click="adjustPoint('tail', name as string, 'y', 1)"
              class="px-2 text-xs bg-gray-200 rounded-r"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
