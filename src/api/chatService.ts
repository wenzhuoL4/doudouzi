import type { Message } from '@/types/chat';

// 1. 从环境变量读取 Key (必须在 .env.local 里配置好 VITE_API_KEY)
const API_KEY = import.meta.env.VITE_API_KEY;

// 2. 走 Vite 的本地代理，解决跨域问题
// 对应 vite.config.ts 里的 proxy: { '/api': ... }
const API_URL = '/api/chat/completions'; 

export const chatService = {
  async sendMessageStream(messages: Message[], onChunk: (chunk: string) => void): Promise<void> {
    if (!API_KEY) {
      onChunk("【系统提示】错误：未配置 VITE_API_KEY，请检查 .env.local 文件。");
      return;
    }

    try {
      // 3. 转换数据格式：API 只需要 role 和 content，不需要 id 或 createAt
      const apiMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // 4. 发起真正的 Fetch 请求
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`
        },
        body: JSON.stringify({
          // 硅基流动免费模型 (推荐 DeepSeek-V3)
          model: 'deepseek-ai/DeepSeek-V3', 
          messages: apiMessages,
          stream: true, // 开启流式
          temperature: 0.7 // 随机性 (0-1)，0.7 比较自然
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API 请求失败: ${response.status} - ${errText}`);
      }

      if (!response.body) throw new Error('浏览器不支持流式响应');

      // 5. 标准的 SSE 解析逻辑 (Fetch Stream)
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        // 解码二进制数据
        const chunk = decoder.decode(value, { stream: true });
        // 分割每一行 (因为有时候一个数据包包含多行 data: ...)
        const lines = chunk.split('\n');

        for (const line of lines) {
          const trimmedLine = line.trim();
          
          // SSE 格式通常以 "data: " 开头
          if (!trimmedLine.startsWith('data: ')) continue;

          const jsonStr = trimmedLine.replace('data: ', '');

          // 特殊标记：表示流结束
          if (jsonStr === '[DONE]') return;

          try {
            const data = JSON.parse(jsonStr);
            // 提取真正的文字内容 (OpenAI 格式标准)
            const content = data.choices[0]?.delta?.content || '';
            
            if (content) {
              onChunk(content); // 把字吐给前端组件
            }
          } catch (error) {
            console.warn('非 JSON 数据行，已跳过:', jsonStr);
          }
        }
      }

    } catch (error: any) {
      console.error('流式对话出错:', error);
      onChunk(`\n\n[出错了: ${error.message}]`);
    }
  }
};