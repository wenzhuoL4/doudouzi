<template>
  <div class="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
    <!-- 新建对话按钮 -->
    <div 
      class="p-3 mb-2 rounded-md cursor-pointer border border-dashed border-gray-600 hover:border-gray-400 hover:bg-gray-800 transition-all flex items-center justify-center gap-2 text-gray-300"
      @click="$emit('new-chat')"
    >
      <span class="text-xl font-bold">+</span>
      <span class="text-sm">新建对话</span>
    </div>

    <!-- 会话列表 -->
    <SessionItem 
      v-for="session in sessions" 
      :key="session.id" 
      :session="session"
      :is-active="currentId === session.id"
      @click="$emit('select', session.id)"
    />
  </div>
</template>

<script setup lang="ts">
import SessionItem from './SessionItem.vue';
import type { Session } from '@/types/chat';

defineProps<{
  sessions: Session[];
  currentId: string;
}>();

defineEmits<{
  (e: 'select', id: string): void;
  (e: 'new-chat'): void;
}>();
</script>
