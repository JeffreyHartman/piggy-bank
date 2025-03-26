// src/stores/pigPartsStore.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import partsData from '../data/pig-parts.json';
import type { PigFeature, UserPig } from '@/types/pig';

const STORAGE_KEY = 'savedPigDesign';

export const usePigPartsStore = defineStore('pigParts', () => {
  // Initialize with saved design or defaults
  const savedDesign = loadSavedDesign();

  // All available pig parts
  const bodies = ref<PigFeature[]>(partsData.bodies);

  const faceProps = ref<PigFeature[]>(partsData.faceProps);

  // Currently selected pig configuration
  const selectedPig = ref<UserPig>(
    savedDesign || {
      bodyId: bodies.value[0]?.id || '',
      facePropId: '',
    }
  );

  /**
   * Loads pig from local storage
   * TODO: This will be refactored to load from database using API
   * @returns UserPig - The saved pig design or null if none exists
   */
  function loadSavedDesign(): UserPig | null {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;

      // Parse the saved design
      const parsedDesign = JSON.parse(saved);

      // Ensure all required properties exist
      return {
        bodyId: parsedDesign.bodyId || bodies.value[0]?.id || '',
        facePropId: parsedDesign.facePropId,
        name: parsedDesign.name,
        lastSaved: parsedDesign.lastSaved,
      };
    } catch (error) {
      console.error('Error loading saved pig design:', error);
      return null;
    }
  }

  /**
   * Saves pig design to local storage
   * TODO: This will be refactored to save to database using API
   * @param name Name of pig
   */
  function savePigDesign(name: string): void {
    const pigDesign: UserPig = {
      ...selectedPig.value,
      name,
      lastSaved: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pigDesign));
      selectedPig.value = pigDesign;
      console.log('Saved pig design:', pigDesign);
    } catch (error) {
      console.error('Error saving pig design:', error);
      throw new Error('Failed to save pig design');
    }
  }

  // Computed properties for selected parts
  const selectedBody = computed(() =>
    bodies.value.find((part) => part.id === selectedPig.value.bodyId)
  );

  const selectedFaceProp = computed(() =>
    faceProps.value.find((part) => part.id === selectedPig.value.facePropId)
  );

  // Functions to update selections
  function selectBody(bodyId: string) {
    if (bodies.value.some((body) => body.id === bodyId)) {
      selectedPig.value.bodyId = bodyId;
    }
  }

  function selectFaceProp(facePropId: string) {
    console.log('Store: Selecting face prop with ID:', facePropId);
    console.log('Current facePropId:', selectedPig.value.facePropId);

    selectedPig.value.facePropId = facePropId;
    console.log('Updated facePropId:', selectedPig.value.facePropId);
  }

  return {
    // All parts
    bodies,
    faceProps,

    // Selected parts
    selectedPig,
    selectedBody,
    selectedFaceProp,

    // Actions
    selectBody,
    selectFaceProp,
    savePigDesign,
    loadSavedDesign,
  };
});
