<template>
  <div class="p-5 bg-white border-t border-gray-200 flex gap-2 items-end">
    <textarea 
      v-model="inputContent" 
      @keydown.enter.prevent="handleSend"
      placeholder="请输入内容 (Enter 发送)..."
      :disabled="isLoading"
      class="flex-1 p-3 border border-gray-300 rounded-md resize-none h-[50px] focus:outline-none focus:border-blue-500 transition-colors"
    ></textarea>
    <button 
      @click="handleSend" 
      :disabled="isLoading || !inputContent.trim()"
      class="h-10 px-6 bg-emerald-600 text-white rounded-md font-semibold cursor-pointer disabled:bg-emerald-300 disabled:cursor-not-allowed hover:opacity-90 transition-opacity mb-[2px]"
    >
      {{ isLoading ? '...' : '发送' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'send', content: string): void;
}>();

const inputContent = ref('');

const handleSend = () => {
  if (!inputContent.value.trim() || props.isLoading) return;
  emit('send', inputContent.value);
  inputContent.value = '';
};
</script>
