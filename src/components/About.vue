<template>
    <section id="about" class="py-1 px-14 bg-white mx-auto ">
        <SectionHeader title="About"/>
        <div class="grid md:grid-cols-2 items-center gap-8 px-5 py-8 text-slate-700">
          <!-- kolom2 -->
           <article class="flex justify-start">
            <h1 class="text-5xl font-bold">Endang Supriyadi</h1>
           </article>
           <!-- kolom 1 -->
            <article class="text-justify" >
              <p>
                 Seorang yang tertarik di dunia Software, Data dan Cloud.
                 Dengan Memengang Motto <span class="font-bold">"Selagi Masih Ada Kesempatan, Kenapa tidak?"</span>, dari sinilah semangat itu muncul untuk terus belajar dan mencoba hal baru.
              </p>
              <br>
              <span class="font-medium">Skills yang dimiliki:</span>
              <ul v-for="skills in skills">
                <li>
                    <span class="font-medium">{{ skills.title }}</span> : {{ skills.listSkill }}
                </li>
              </ul>
            </article>
        </div>
       </section>
</template>
<script setup>
import SectionHeader from './SectionHeader.vue';
import { useSkillsStore } from '@/stores/SkillStore';
import { storeToRefs } from 'pinia';

const skillStores = useSkillsStore();
const {skills} = storeToRefs(skillStores)
</script>