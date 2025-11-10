/**
 * @author professional.andrefranceschini@proton.me
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref({
    name: 'André Franceschini',
    email: 'andre@izarseg.com.br',
    avatar: 'https://ui-avatars.com/api/?name=Andre+Franceschini&background=4D40D8&color=fff'
  })

  return { user }
})
