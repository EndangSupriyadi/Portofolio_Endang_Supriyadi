import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/page/HomeView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/about', component: HomeView },
  { path: '/skill', component: HomeView },
  { path: '/experience', component: HomeView },
  { path: '/portofolio', component: HomeView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    // Ambil nama section dari path
    const section = to.path.replace('/', '') || 'home'

    // Jalankan scroll setelah DOM siap
    setTimeout(() => {
      const element = document.getElementById(section)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      } else if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 300) // delay sedikit agar elemen sudah muncul

    // return agar Vue Router tidak override behavior
    return { left: 0, top: 0 }
  }
})

export default router
