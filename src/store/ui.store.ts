/**
 * @file ui.store.ts
 * @description Store para gerenciar estado da UI (sidebar, modais, etc)
 * @author professional.andrefranceschini@proton.me
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  // Sidebar state (mobile)
  const sidebarOpen = ref(false)

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  const closeSidebar = () => {
    sidebarOpen.value = false
  }

  const openSidebar = () => {
    sidebarOpen.value = true
  }

  // Notifications panel state
  const notificationsOpen = ref(false)

  const toggleNotifications = () => {
    notificationsOpen.value = !notificationsOpen.value
  }

  const closeNotifications = () => {
    notificationsOpen.value = false
  }

  // Command palette state (Ctrl+K)
  const commandPaletteOpen = ref(false)

  const toggleCommandPalette = () => {
    commandPaletteOpen.value = !commandPaletteOpen.value
  }

  const closeCommandPalette = () => {
    commandPaletteOpen.value = false
  }

  const openCommandPalette = () => {
    commandPaletteOpen.value = true
  }

  return {
    // Sidebar
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
    openSidebar,

    // Notifications
    notificationsOpen,
    toggleNotifications,
    closeNotifications,

    // Command Palette
    commandPaletteOpen,
    toggleCommandPalette,
    closeCommandPalette,
    openCommandPalette,
  }
})
