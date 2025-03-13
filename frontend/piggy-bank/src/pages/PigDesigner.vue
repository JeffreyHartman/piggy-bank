<!-- src/pages/PigDesigner.vue -->
<script setup lang="ts">
import { ref, computed } from 'vue';
import PigPartSelector from '@/components/pig-designer/PigPartSelector.vue';
import PigPreview from '@/components/pig-designer/PigPreview.vue';
import { usePigPartsStore } from '../stores/pigPartsStore';

// Use the centralized Pinia store for pig parts
const pigPartsStore = usePigPartsStore();
const pigName = ref(pigPartsStore.selectedPig.name || '');

// Computed properties for the selected components' paths
const selectedBodyComponent = computed(
  () => pigPartsStore.selectedBody?.path || ''
);

const selectedHeadComponent = computed(
  () => pigPartsStore.selectedHead?.path || ''
);

// Compute the selected IDs for v-model binding
const selectedBodyId = computed({
  get: () => pigPartsStore.selectedPig.bodyId,
  set: (value: string) => pigPartsStore.selectBody(value),
});

const selectedHeadId = computed({
  get: () => pigPartsStore.selectedPig.headId,
  set: (value: string) => pigPartsStore.selectHead(value),
});

// Function to save the current pig design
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
    <h1 class="text-2xl mb-8">Pig Designer</h1>

    <div class="flex flex-wrap gap-8">
      <!-- Controls Panel-->
      <div class="w-80 space-y-4">
        <!-- Name Input -->
        <div class="bg-gray-50 p-4 rounded-lg shadow-sm">
          <label for="pigName" class="block text-sm font-medium text-gray-700 mb-2">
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
      <div class="flex-1 bg-white rounded-lg shadow p-8">
        <PigPreview
          :bodyComponent="selectedBodyComponent"
          :headComponent="selectedHeadComponent"
        />
      </div>
    </div>
  </div>
</template>
