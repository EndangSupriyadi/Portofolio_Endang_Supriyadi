<template>
    <section id="home" class=" py-10 px-14 bg-gray-100 mx-auto">
        <div class="grid md:grid-cols-2 items-center gap-1 px-2">
          <!-- Kolom 1 -->
          <article>
            <h1 class="text-5xl font-bold" style="color: #617d8b;"> Endang Supriyadi</h1>
            <p class="mt-2 text-3xl capitalize tracking-wide" style="color: #617d9b;"> Software, Data and Cloud Enthusiast </p>
            <p class="mt-2 text-lg text-slate-700 capitalize" tracking-wide>Menjadi bagian dari perubahan teknologi yang terus berkembang setiap harinya adalah sebuah kebanggaan bagi saya.
            </p>
            <br>

            <p class="text-slate-700"> Follow Me </p>
            <div class="flex gap-x-3 mt-3">
              <a href="https://www.linkedin.com/in/endang-supriyadi-434b38228/">
                <span class="pi pi-linkedin text-slate-500 hover:text-black duration-300" style="font-size: 2rem;"></span>
              </a>
              <a href="https://www.instagram.com/esprydi/">
                <span class="pi pi-instagram text-slate-500 hover:text-black duration-300" style="font-size: 2rem;"></span>
              </a>
              <a href="https://github.com/EndangSupriyadi">
                <span class="pi pi-github  text-slate-500 hover:text-black duration-300" style="font-size: 2rem;"></span>
              </a>
            </div>
          </article>

          <!-- kolom 2 -->
            <article>
              <img :src="image" alt="" class="h-50 lg:h-50 border-radius:100%">
            </article>

        </div>
      </section>
</template>
<script setup>
import image from'@/assets/endang.png';

</script>