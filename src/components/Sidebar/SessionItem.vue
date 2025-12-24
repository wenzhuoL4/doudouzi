<template>
  <div 
    class="p-3 rounded-md cursor-pointer hover:bg-gray-800 transition-colors mb-1"
    :class="{ 'bg-gray-800': isActive }"
  >
    <div class="text-sm font-medium text-gray-200 truncate">{{ session.title }}</div>
    <div class="text-xs text-gray-400 truncate mt-1">{{ session.lastMessage }}</div>
  </div>
</template>

<script setup lang="ts">
import type { Session } from '@/types/chat';

defineProps<{
  session: Session;
  isActive: boolean;
}>();
</script>
