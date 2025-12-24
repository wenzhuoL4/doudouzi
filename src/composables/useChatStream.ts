import { ref } from 'vue';
import { useChatStore } from '@/stores/chatStore';
import { chatService } from '@/api/chatService';

export function useChatStream() {
  const store = useChatStore();
  const isLoading = ref(false);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading.value) return;

    // 1. 用户消息上屏
    store.addMessage({ role: 'user', content });
    isLoading.value = true;
    
    // 注意：这里需要外部传入 scrollRef 或者在外部调用 scrollToBottom，
    // 但为了解耦，我们最好只处理数据。
    // 不过考虑到这是个 hook，可以不负责 scroll，让 UI 组件监听 messageHistory 变化去 scroll。
    // 但为了保持原逻辑的一致性，我们可以返回一个触发 scroll 的方法，或者让 UI 层处理。
    // 这里简化，只负责数据逻辑。
    
    try {
      // 2. 准备 AI 消息占位
      store.addMessage({ role: 'assistant', content: '' });
      
      // 3. 发送请求并处理流
      // 注意：发送给 API 时，需要去掉最后一条刚刚添加的空 Assistant 消息
      const messagesToSend = store.messageHistory.slice(0, -1);
      
      await chatService.sendMessageStream(messagesToSend, async (chunk) => {
        store.appendToLastMessage(chunk);
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      store.appendToLastMessage('\n[出错了，请稍后再试]');
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    sendMessage
  };
}
