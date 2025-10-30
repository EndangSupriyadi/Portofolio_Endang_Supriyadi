import { ref } from "vue"
import { defineStore } from "pinia"
import image2 from '../assets/tendatanya.png';
import image3 from '../assets/staycation.png';
import image4 from '../assets/be-reviewfilm.png';
import image5 from '../assets/be-perpus.png';
import image6 from '../assets/prediction.png';

export const usePortofolioStore = defineStore('portofolio', () => {
    const projects = ref([ 
        {
    id: 1,
    img:image3,
    name: 'Staycation',
    content: "Sebuah Web pemesanan penginapan yang ada di wilayah indonesia",
    linkGithub: "https://github.com/EndangSupriyadi/website-staycation.git"
  },
  {
    id: 3,
    img:image2,
    name: 'Tenda Tanya',
    content: "Sebuah website blog informasi dimana para pelaku UMKM bisa berkembang, menggunakan node.js, react.js, dan mongodb",
    linkGithub: "https://github.com/EndangSupriyadi/tendatanya"
  },
  {
    id: 4,
    img:image4,
    name: 'API Review Film',
    content: "Backend Review Film, menggunakan laravel dan mysql",
    linkGithub: "https://documenter.getpostman.com/view/25149897/2sA3XY5xKK"
  },
  {
    id: 5,
    img:image5,
    name: 'API Perpus',
    content: "Backend Perpus, menggunakan laravel dan mysql",
    linkGithub: "https://documenter.getpostman.com/view/25149897/2sA3kdAHR1"
  },
  {
    id: 6,
    img:image6,
    name: 'Analisis Prediksi Harga Emas',
    content: "menggunakan algoritma Random Forest, KNN dan Boosting",
    linkGithub: "https://github.com/EndangSupriyadi/Proyek_Pertama_Machine_Learning_Terapan.git"
  }
    ]);

    return {projects};
});
