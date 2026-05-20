import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

import LoginView from '../views/LoginView.vue'

import AdminDashboard from '../views/admin/AdminDashboard.vue'
import ManageFormations from '../views/admin/ManageFormations.vue'

import StudentDashboard from '../views/student/StudentDashboard.vue'
import FormationsList from '../views/student/FormationsList.vue'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },

  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: {
      guestOnly: true,
    },
  },

  {
    path: '/admin/dashboard',
    name: 'admin-dashboard',
    component: AdminDashboard,
    meta: {
      requiresAuth: true,
      roles: ['ADMIN'],
    },
  },

  {
    path: '/admin/formations',
    name: 'admin-formations',
    component: ManageFormations,
    meta: {
      requiresAuth: true,
      roles: ['ADMIN'],
    },
  },

  {
    path: '/student/dashboard',
    name: 'student-dashboard',
    component: StudentDashboard,
    meta: {
      requiresAuth: true,
      roles: ['STUDENT'],
    },
  },

  {
    path: '/student/formations',
    name: 'student-formations',
    component: FormationsList,
    meta: {
      requiresAuth: true,
      roles: ['STUDENT'],
    },
  },
]

const router = createRouter({
  history: createWebHistory(),routes,
})

router.beforeEach(async (to) => {
    const authStore = useAuthStore()
  
    if (to.meta.requiresAuth && !authStore.initialized) {
      await authStore.fetchMe()
    }
  
    if (to.meta.guestOnly && authStore.isAuthenticated) {
      if (authStore.isAdmin) {
        return '/admin/dashboard'
      }
  
      if (authStore.isStudent) {
        return '/student/dashboard'
      }
    }
  
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      return '/login'
    }
  
    if (to.meta.roles && !to.meta.roles.includes(authStore.role)) {
      if (authStore.isAdmin) {
        return '/admin/dashboard'
      }
  
      if (authStore.isStudent) {
        return '/student/dashboard'
      }
  
      return '/login'
    }
  
    return true
  })
  export default router