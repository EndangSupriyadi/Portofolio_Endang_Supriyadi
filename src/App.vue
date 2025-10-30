<template>
  <div class="relative">
    <NavComponent />
    <main class="mx-auto py-14 ">
      <RouterView v-slot="{Component, route}">
        <Transition name="fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>

    </main>
  </div>
 
</template>
<script setup>

// Component
import NavComponent from './components/Nav.vue'
import { RouterView } from 'vue-router';

</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity:0;
}
</style>