<!-- src/pages/PigDesigner.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue';
import PigPartSelector from '@/components/pig-designer/PigPartSelector.vue';
import PigPreview from '@/components/pig-designer/PigPreview.vue';
import DebugPanel from '@/components/pig-designer/DebugPanel.vue';
import { usePigPartsStore } from '../stores/pigPartsStore';

const pigPartsStore = usePigPartsStore();
const pigName = ref(pigPartsStore.selectedPig.name || '');
const showDebug = ref(false);

// Debug panel state
const debugConnectionPoints = ref({
  body: { ...(pigPartsStore.selectedBody?.connectionPoints || {}) },
  head: { ...(pigPartsStore.selectedHead?.connectionPoints || {}) },
  legs: { ...(pigPartsStore.selectedLegs?.connectionPoints || {}) },
  tail: { ...(pigPartsStore.selectedTail?.connectionPoints || {}) },
});

// Update debug points when parts change
const updateDebugPoints = () => {
  debugConnectionPoints.value = {
    body: { ...(pigPartsStore.selectedBody?.connectionPoints || {}) },
    head: { ...(pigPartsStore.selectedHead?.connectionPoints || {}) },
    legs: { ...(pigPartsStore.selectedLegs?.connectionPoints || {}) },
    tail: { ...(pigPartsStore.selectedTail?.connectionPoints || {}) },
  };
};

const selectedBodyId = computed({
  get: () => pigPartsStore.selectedPig.bodyId,
  set: (value: string) => {
    pigPartsStore.selectBody(value);
    updateDebugPoints();
  },
});

const selectedHeadId = computed({
  get: () => pigPartsStore.selectedPig.headId,
  set: (value: string) => {
    pigPartsStore.selectHead(value);
    updateDebugPoints();
  },
});

const selectedLegsId = computed({
  get: () => pigPartsStore.selectedPig.legsId,
  set: (value: string) => {
    pigPartsStore.selectLegs(value);
    updateDebugPoints();
  },
});
console.log('selectedLegsId' + selectedLegsId.value);
const selectedTailId = computed({
  get: () => pigPartsStore.selectedPig.tailId,
  set: (value: string) => {
    pigPartsStore.selectTail(value);
    updateDebugPoints();
  },
});
console.log('selectedTailId' + selectedTailId.value);

function savePigDesign() {
  try {
    if (!pigName.value.trim()) {
      alert('Please give your pig a name!');
      return;
    }
    pigPartsStore.savePigDesign(pigName.value.trim());
    alert(`${pigName.value} has been saved!`);
  } catch (error) {
    alert('Failed to save pig design. Please try again.');
    console.error(error);
  }
}
</script>

<template>
  <div class="flex-gap-8">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl">Pig Designer</h1>
      <button
        @click="showDebug = !showDebug"
        class="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded"
      >
        {{ showDebug ? 'Hide Debug' : 'Show Debug' }}
      </button>
    </div>

    <div class="flex flex-wrap gap-8">
      <!-- Controls Panel-->
      <div class="w-80 space-y-4">
        <!-- Name Input -->
        <div class="bg-gray-50 p-4 rounded-lg shadow-sm">
          <label
            for="pigName"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Name Your Pig
          </label>
          <input
            id="pigName"
            v-model="pigName"
            type="text"
            placeholder="Enter a name for your pig"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          />
        </div>

        <PigPartSelector
          partType="Body"
          :parts="pigPartsStore.bodies"
          v-model="selectedBodyId"
        />
        <PigPartSelector
          partType="Head"
          :parts="pigPartsStore.heads"
          v-model="selectedHeadId"
        />
        <PigPartSelector
          partType="Legs"
          :parts="pigPartsStore.legs"
          v-model="selectedLegsId"
        />
        <!-- <PigPartSelector
          partType="Tail"
          :parts="pigPartsStore.tails"
          v-model="selectedTailId"
        /> -->

        <!-- Save Button -->
        <div class="mt-8">
          <button
            @click="savePigDesign"
            class="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 transition-colors w-full"
          >
            Save {{ pigName ? pigName : 'Pig Design' }}
          </button>
        </div>
      </div>

      <!-- Preview Area -->
      <div class="flex-1 rounded-lg shadow p-8 flex flex-col">
        <div>
          <PigPreview
            size="large"
            class="mt-16"
            :debug="showDebug"
            :debugPoints="debugConnectionPoints"
          />
        </div>

        <!-- Debug Panel -->
        <DebugPanel
          v-if="showDebug"
          class="mt-8"
          v-model:debugPoints="debugConnectionPoints"
        />
      </div>
    </div>
  </div>
</template>
