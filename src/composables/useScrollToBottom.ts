import { ref, nextTick } from 'vue';

export function useScrollToBottom() {
  const scrollRef = ref<HTMLElement | null>(null);

  const scrollToBottom = async () => {
    await nextTick();
    if (scrollRef.value) {
      scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
    }
  };

  return {
    scrollRef,
    scrollToBottom
  };
}
