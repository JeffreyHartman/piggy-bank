<script setup lang="ts">
const mockData = [
  { rank: 1, name: 'Alice', points: 1200, pigName: 'Sir Piggy' },
  { rank: 2, name: 'Bob', points: 1100, pigName: 'Miss Bacon' },
  { rank: 3, name: 'Charlie', points: 1000, pigName: 'Captain Ham' },
];
</script>

<template>
  <div class="bg-white rounded-lg shadow p-6">
    <table class="w-full">
      <thead>
        <tr class="border-b-2">
          <th class="py-2 text-left">Rank</th>
          <th class="py-2 text-left">Player</th>
          <th class="py-2 text-left">Pig Name</th>
          <th class="py-2 text-right">Points</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="player in mockData" :key="player.rank" class="border-b">
          <td class="py-3">{{ player.rank }}</td>
          <td>{{ player.name }}</td>
          <td>{{ player.pigName }}</td>
          <td class="text-right">{{ player.points }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
