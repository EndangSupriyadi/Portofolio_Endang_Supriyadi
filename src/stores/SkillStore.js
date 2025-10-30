import { ref } from "vue"
import { defineStore } from "pinia";

export const useSkillsStore = defineStore('skills', () => {
    const skills = ref ([
        {
          id: 1,
          icon: 'pi pi-server',
          title: "Backend Developer",
          listSkill: "SQL, MongoDB, RestAPI, Laravel, NodeJs"
        },
        {
          id: 2,
          icon: 'pi pi-cog',
          title: "Frontend Developer",
          listSkill: "Vue, HTML/CSS, Tailwind, Boostrap"
      
        },
        {
          id: 3,
          icon: 'pi pi-database',
          title: "Analisis Data",
          listSkill: "Machine Learning, Deep Learning, Visualisasi Data"
      
        },
        {
          id: 4,
          icon: 'pi pi-cloud',
          title: "Cloud Computing",
          listSkill: "Google Cloud Platform"
      
        },
        {
          id: 5,
          icon: 'pi pi-megaphone',
          title: "Public Speaking",
          listSkill: "Fasilitator DBS Foundation Machine Learning Intermediate, Bangkit Ambasador 2024 Batch 02"
      
        },
      ]);
    
  
    return { skills}
  })