// 简单的流式解析模拟
// 实际项目中这里会处理 SSE 格式 (data: ...)
// 目前只做纯文本处理
export const parseStreamChunk = (chunk: string): string => {
  return chunk;
};
