<template>
  <div class="flex h-screen w-screen overflow-hidden bg-white">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900 flex flex-col shrink-0 text-white">
      <div class="p-4 border-b border-gray-800 font-bold text-lg flex items-center gap-2">
        <!-- Logo Image Placeholder -->
        <!-- <img src="@/assets/logo.png" alt="Logo" class="w-6 h-6" v-if="hasLogo" /> -->
        <span>豆豆子 Chat</span>
      </div>
      
      <slot name="sidebar"></slot>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      <slot></slot>
    </main>
  </div>
</template>