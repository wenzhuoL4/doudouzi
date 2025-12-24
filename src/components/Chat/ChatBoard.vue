<template>
  <div class="flex flex-col h-full bg-slate-50">
    <!-- Header -->
    <header class="p-4 bg-white border-b border-gray-200 shadow-sm flex items-center justify-between">
      <div class="flex items-center gap-2">
        <h3 class="font-bold text-gray-700">AI 助手 (交互原型演示)</h3>
        <span class="text-xs bg-orange-400 text-white px-2 py-0.5 rounded-full">模拟数据</span>
      </div>
    </header>

    <!-- Message List -->
    <div class="flex-1 overflow-y-auto p-5 flex flex-col gap-5 scroll-smooth" ref="scrollRef">
      <WelcomeScreen v-if="messages.length === 0" />
      
      <ChatMessage 
        v-for="(msg, index) in messages" 
        :key="index"
        :message="msg"
        :is-streaming="index === messages.length - 1 && isLoading"
      />
    </div>

    <!-- Input Area -->
    <ChatInput :is-loading="isLoading" @send="onSend" />
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import WelcomeScreen from './WelcomeScreen.vue';
import ChatMessage from './ChatMessage.vue';
import ChatInput from './ChatInput.vue';
import type { Message } from '@/types/chat';
import { useScrollToBottom } from '@/composables/useScrollToBottom';

const props = defineProps<{
  messages: Message[];
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'send', content: string): void;
}>();

const { scrollRef, scrollToBottom } = useScrollToBottom();
// 避免 TS 报错 unused
void scrollRef;

const onSend = (content: string) => {
  emit('send', content);
  scrollToBottom();
};


// 监听消息变化自动滚动
watch(() => props.messages.length, () => {
  scrollToBottom();
});

// 监听最后一条消息内容变化（流式输出时）自动滚动
watch(() => props.messages[props.messages.length - 1]?.content, () => {
  scrollToBottom();
}, { deep: true });
</script>
