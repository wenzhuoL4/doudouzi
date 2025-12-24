<template>
  <div :class="['flex gap-3 max-w-[85%]', isUser ? 'self-end flex-row-reverse' : 'self-start']">
    <!-- Avatar -->
    <div 
      class="w-9 h-9 rounded-md flex items-center justify-center text-sm font-bold shrink-0 text-white"
      :class="isUser ? 'bg-blue-500' : 'bg-emerald-600'"
    >
      {{ isUser ? '我' : 'AI' }}
    </div>

    <!-- Content -->
    <div 
      class="p-3 rounded-lg text-[15px] leading-relaxed break-words shadow-sm"
      :class="[
        isUser 
          ? 'bg-blue-500 text-white rounded-br-sm' 
          : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm'
      ]"
    >
      <MarkdownBlock v-if="!isUser" :content="message.content" />
      <div v-else class="whitespace-pre-wrap">{{ message.content }}</div>
      
      <!-- Cursor for streaming -->
      <span v-if="!isUser && isStreaming" class="inline-block w-1.5 h-4 bg-gray-800 align-middle ml-1 animate-pulse"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Message } from '@/types/chat';
import MarkdownBlock from '@/components/UI/MarkdownBlock.vue';

const props = defineProps<{
  message: Message;
  isStreaming?: boolean;
}>();

const isUser = computed(() => props.message.role === 'user');
</script>
