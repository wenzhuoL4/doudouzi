<template>
  <AppLayout>
    <template #sidebar>
      <SessionList 
        :sessions="store.sessions" 
        :current-id="store.currentSessionId"
        @select="onSessionSelect"
        @new-chat="onNewChat"
      />
      <UserProfile />
    </template>
    
    <ChatBoard 
      :messages="store.messageHistory"
      :is-loading="isLoading"
      @send="sendMessage"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/components/Layout/AppLayout.vue';
import SessionList from '@/components/Sidebar/SessionList.vue';
import UserProfile from '@/components/Sidebar/UserProfile.vue';
import ChatBoard from '@/components/Chat/ChatBoard.vue';
import { useChatStore } from '@/stores/chatStore';
import { useChatStream } from '@/composables/useChatStream';

const store = useChatStore();
const { isLoading, sendMessage } = useChatStream();

// 如果没有会话，自动创建一个
if (store.sessions.length === 0) {
  store.createNewSession();
}

const onSessionSelect = (id: string) => {
  store.switchSession(id);
};

const onNewChat = () => {
  store.createNewSession();
};
</script>
