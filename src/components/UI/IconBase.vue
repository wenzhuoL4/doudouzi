<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="width"
    :height="height"
    viewBox="0 0 24 24"
    :fill="fill"
    :stroke="stroke"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="feather"
  >
    <slot />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  width?: string | number;
  height?: string | number;
  fill?: string;
  stroke?: string;
}>(), {
  width: 24,
  height: 24,
  fill: 'none',
  stroke: 'currentColor'
});
</script>
