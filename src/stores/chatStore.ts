import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Message, Session } from '@/types/chat';

export const useChatStore = defineStore('chat', () => {
  // 从 localStorage 恢复数据，如果没有则为空数组
  const storedSessions = localStorage.getItem('doudouzi_sessions');
  const storedMap = localStorage.getItem('doudouzi_sessions_map');

  const sessions = ref<Session[]>(storedSessions ? JSON.parse(storedSessions) : []);
  
  const currentSessionId = ref<string>('');
  
  // 模拟每个会话的消息存储
  // key: sessionId, value: Message[]
  const sessionsMap = ref<Record<string, Message[]>>(storedMap ? JSON.parse(storedMap) : {});

  const messageHistory = ref<Message[]>([]);

  // 监听数据变化，自动保存到 localStorage
  watch(
    [sessions, sessionsMap],
    () => {
      localStorage.setItem('doudouzi_sessions', JSON.stringify(sessions.value));
      localStorage.setItem('doudouzi_sessions_map', JSON.stringify(sessionsMap.value));
    },
    { deep: true }
  );

  // 切换会话
  const switchSession = (id: string) => {
    currentSessionId.value = id;
    if (!sessionsMap.value[id]) {
      sessionsMap.value[id] = [];
    }
    messageHistory.value = sessionsMap.value[id];
  };

  // 创建新会话
  const createNewSession = () => {
    const newId = Date.now().toString();
    const newSession: Session = {
      id: newId,
      title: '新对话',
      lastMessage: '开始一个新的话题...',
      updatedAt: Date.now()
    };
    
    // 插入到列表开头
    sessions.value.unshift(newSession);
    // 初始化消息存储
    sessionsMap.value[newId] = [];
    // 切换到新会话
    switchSession(newId);
  };

  const addMessage = (message: Message) => {
    messageHistory.value.push(message);
    // 同步更新 session 的 lastMessage
    const session = sessions.value.find(s => s.id === currentSessionId.value);
    if (session) {
      session.lastMessage = message.content;
      session.updatedAt = Date.now();
      // 如果是第一条消息，自动更新标题（简略）
      if (messageHistory.value.length === 1 && message.role === 'user') {
        session.title = message.content.slice(0, 10) + (message.content.length > 10 ? '...' : '');
      }
    }
  };

  const updateLastMessage = (content: string) => {
     if (messageHistory.value.length > 0) {
        const lastMsg = messageHistory.value[messageHistory.value.length - 1];
        if (lastMsg) lastMsg.content = content;
     }
  };
  
  const appendToLastMessage = (chunk: string) => {
    if (messageHistory.value.length > 0) {
      const lastMsg = messageHistory.value[messageHistory.value.length - 1];
      if (lastMsg && lastMsg.role === 'assistant') {
        lastMsg.content += chunk;
      }
    }
  };

  return {
    sessions,
    currentSessionId,
    messageHistory,
    addMessage,
    updateLastMessage,
    appendToLastMessage,
    switchSession,
    sessionsMap,
    createNewSession
  };
});
