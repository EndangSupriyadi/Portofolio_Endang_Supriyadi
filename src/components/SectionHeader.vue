<template>
    <div class="border-b border-gray-200 ">
          <h2 class="text-3xl font-bold tracking-wider capitalize py-7" style="color: #617d8b;">{{ props.title }} </h2>

    </div>
</template>
<script setup>
const props = defineProps({
    title:{
        type: String,
        required:true,
    }
})
</script>