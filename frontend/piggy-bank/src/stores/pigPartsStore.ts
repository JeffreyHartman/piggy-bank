// src/stores/pigPartsStore.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import partsData from '../data/pig-parts.json';
import type { PigPart, UserPig } from '@/types/pig';

const STORAGE_KEY = 'savedPigDesign';

export const usePigPartsStore = defineStore('pigParts', () => {
  // Initialize with saved design or defaults
  const savedDesign = loadSavedDesign();

  // All available pig parts
  const bodies = ref<PigPart[]>(partsData.bodies);
  const heads = ref<PigPart[]>(partsData.heads);
  const ears = ref<PigPart[]>(partsData.ears);
  const legs = ref<PigPart[]>(partsData.legs);
  const accessories = ref<PigPart[]>(partsData.accessories);

  // Currently selected pig configuration
  const selectedPig = ref<UserPig>(
    savedDesign || {
      bodyId: bodies.value[0]?.id || '',
      headId: heads.value[0]?.id || '',
      legsId: legs.value[0]?.id || '',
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
      return saved ? JSON.parse(saved) : null;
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

  const selectedHead = computed(() =>
    heads.value.find((part) => part.id === selectedPig.value.headId)
  );

  const selectedEars = computed(() =>
    selectedPig.value.earsId
      ? ears.value.find((part) => part.id === selectedPig.value.earsId)
      : undefined
  );

  const selectedLegs = computed(() =>
    selectedPig.value.legsId
      ? legs.value.find((part) => part.id === selectedPig.value.legsId)
      : undefined
  );

  // Functions to update selections
  function selectBody(bodyId: string) {
    if (bodies.value.some((body) => body.id === bodyId)) {
      selectedPig.value.bodyId = bodyId;
    }
  }

  function selectHead(headId: string) {
    if (heads.value.some((head) => head.id === headId)) {
      selectedPig.value.headId = headId;
    }
  }

  function selectEars(earsId: string) {
    if (ears.value.some((ear) => ear.id === earsId)) {
      selectedPig.value.earsId = earsId;
    }
  }

  function selectLegs(legsId: string) {
    if (legs.value.some((leg) => leg.id === legsId)) {
      selectedPig.value.legsId = legsId;
    }
  }

  return {
    // All parts
    bodies,
    heads,
    ears,
    legs,
    accessories,

    // Selected parts
    selectedPig,
    selectedBody,
    selectedHead,
    selectedEars,
    selectedLegs,

    // Actions
    selectBody,
    selectHead,
    selectEars,
    selectLegs,
    savePigDesign,
    loadSavedDesign,
  };
});
