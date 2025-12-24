<template>
  <div class="markdown-body" v-html="renderedContent"></div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import MarkdownIt from 'markdown-it';

const props = defineProps<{
  content: string;
}>();

const md = new MarkdownIt({
  breaks: true,
  linkify: true
});

const renderedContent = computed(() => {
  return md.render(props.content);
});
</script>

<style>
/* 简单的 Markdown 样式 */
.markdown-body {
  font-size: 15px;
  line-height: 1.6;
}
.markdown-body p {
  margin-bottom: 0.5em;
}
.markdown-body pre {
  background: #f4f4f4;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0.5em 0;
}
.markdown-body code {
  background: rgba(0,0,0,0.05);
  padding: 2px 4px;
  border-radius: 3px;
  font-family: monospace;
}
.markdown-body pre code {
  background: none;
  padding: 0;
}
</style>
