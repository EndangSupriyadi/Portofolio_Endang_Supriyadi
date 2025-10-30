<template>
  <section id="portofolio" class="py-1 px-14 bg-white">
    <SectionHeader title="Portofolio"/>
    <div class="py-16 grid lg:grid-cols-2 xl:grid-cols-3 gap-8 md:grid-cols-3">
      <div
        class="card bg-base-100 shadow-md hover:shadow-xl"
        v-for="project in projects"
        :key="project.id"
      >
        <figure>
          <img :src="project.img" :alt="project.name" alt="Portofolio" />
        </figure>
        <div class="card-body">
          <h2 class="card-title">{{ project.name }}</h2>
          <p>{{ project.content }}</p>
          <div class="flex gap-x-4">
            <a target="#" :href="project.linkGithub">
              <button class="btn" style="color:white; background-color:#617d8b;">
                Lihat Project
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue';
import { usePortofolioStore } from '@/stores/PortofolioStore';
import { storeToRefs } from 'pinia';

// Ambil data langsung dari store
const portofolioStore = usePortofolioStore();
const { projects } = storeToRefs(portofolioStore);
</script>
