import { ref } from "vue"
import { defineStore } from "pinia"

export const useExperienceStore = defineStore('experience', () => {
  const experiences = ref([
    {
      id: 1,
      timeline: "2016-2019",
      name: "MAN 1 Cirebon",
      content: "Jurusan MIPA",
      position: "timeline-start md:text-end"
    },
    {
      id: 2,
      timeline: "2020-Sekarang",
      name: "Universitas Muhammadiyah Cirebon",
      content: "Jurusan Teknik Informatika",
      position: "timeline-end mb-10"
    },
    {
      id: 3,
      timeline: "2023",
      name: "Studi Independen di PT Bisa Artifisial Indonesia",
      content: "Belajar mengenai Cloud Computing, Cyber Security, IoT, Data Science",
      position: "timeline-start md:text-end"
    },
    {
      id: 4,
      timeline: "2023",
      name: "Program Bangkit Batch 02",
      content: "Belajar Cloud Computing Google Cloud Platform, Frontend, Backend, softskill, English",
      position: "timeline-end mb-10"
    },
    {
      id: 5,
      timeline: "2024",
      name: "Bangkit Ambassador",
      content: "Membantu Mensosialisakan Program Bangkit di Universitas Muhammadiyah Cirebon",
      position: "timeline-start md:text-end"
    },
    {
      id: 6,
      timeline: "2024",
      name: "Fasilitator DBS Foundation Machine Learning Intermediate",
      content: "Membantu mentee menyelesaikan kelas dan mentoring progres mentee",
      position: "timeline-end mb-10"
    },
    {
      id: 7,
      timeline: "2024",
      name: "Super Bootcamp Coding Camp di Sanbercode",
      content: "Belajar Laravel dan VueJs",
      position: "timeline-start mb-10 md:text-end"
    },
  ])

  return { experiences }
})
