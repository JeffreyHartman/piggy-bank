<script setup lang="ts">
const mockData = [
  { rank: 1, name: 'Alice', points: 1200, pigName: 'Sir Piggy' },
  { rank: 2, name: 'Bob', points: 1100, pigName: 'Miss Bacon' },
  { rank: 3, name: 'Charlie', points: 1000, pigName: 'Captain Ham' },
];
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <div class="bg-green-100 h-96 rounded-lg p-4 relative">
      <!-- Placeholder for animated pig pen -->
      <div
        v-for="player in mockData"
        :key="player.rank"
        class="absolute bg-pink-200 p-4 rounded-lg shadow"
        :style="{
          top: `${30 * player.rank}px`,
          left: `${50 * player.rank}px`,
        }"
      >
        <div class="text-4xl mb-2">🐷</div>
        <p class="font-bold">{{ player.pigName }}</p>
        <p class="text-sm">{{ player.name }}</p>
        <p class="text-sm text-gray-600">{{ player.points }} pts</p>
      </div>
    </div>
  </div>
</template>
