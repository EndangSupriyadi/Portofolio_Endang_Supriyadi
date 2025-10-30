<template>
    <section id="skill" class="py-1 px-14 bg-white">
        <SectionHeader title="Skill"/>
        <div class="py-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3 " >
          <!-- Kolom 1 -->
          <div class="card bg-gray-100 text-neutral-content shadow-xl" v-for="skill in skills" style="color: #617d8b;" >
            <div class="card-body items-center text-center">
              <span class="pi text-7xl flex justify-center items-center my-5"
                  :class="skill.icon"        
              ></span>
              <p class="text-3xl font-bold">{{ skill.title }}</p>
              <p class="mt-2 text-slate-500">{{ skill.listSkill }}</p>
            </div>
            </div>
        </div>

      </section>
</template>
<script setup>
import { storeToRefs } from 'pinia';
import SectionHeader from './SectionHeader.vue';
import { useSkillsStore } from '@/stores/SkillStore';

const skillStore = useSkillsStore();

const {skills} = storeToRefs(skillStore)


// const props = defineProps({
//     skills:{
//         type: Array,
//         required:true,
//     }

// })
</script>