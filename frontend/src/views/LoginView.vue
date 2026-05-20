<script setup>
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const errorMessage = ref('')

const getFriendlyErrorMessage = (error) => {
  if (error.message === 'Network Error') {
    return 'Le serveur backend n’est pas encore lancé. Vous pouvez continuer à préparer le frontend.'
  }

  return error.message || 'Impossible de se connecter pour le moment.'
}

const handleLogin = async () => {
  errorMessage.value = ''

  try {
    await authStore.login({
      email: form.email,
      password: form.password,
    })

    if (authStore.isAdmin) {
      router.push('/admin/dashboard')
      return
    }

    if (authStore.isStudent) {
      router.push('/student/dashboard')
      return
    }

    router.push('/login')
  } catch (error) {
    errorMessage.value = getFriendlyErrorMessage(error)
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-shell">
      <div class="login-intro">
        <div class="brand">
          <div class="brand-mark">GF</div>
          <span>Gestion Formations</span>
        </div>

        <div class="intro-content">
          <p class="tagline">Plateforme académique</p>
          <h1>Un espace simple pour gérer et suivre les formations.</h1>
          <p class="description">
            Les administrateurs créent les formations, les étudiants les consultent
            et s’inscrivent depuis un espace sécurisé.
          </p>
        </div>

        <div class="role-list">
          <div class="role-item">
            <span>Admin</span>
            <p>Création et gestion des formations</p>
          </div>

          <div class="role-item">
            <span>Étudiant</span>
            <p>Consultation et inscription aux formations</p>
          </div>
        </div>
      </div>

      <div class="login-panel">
        <div class="panel-header">
          <p class="small-title">Bienvenue</p>
          <h2>Connexion</h2>
          <p>Connectez-vous pour accéder à votre espace.</p>
        </div>

        <form class="login-form" @submit.prevent="handleLogin">
          <div class="form-group">
            <label for="email">Adresse email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="admin@exemple.com"
              autocomplete="email"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Mot de passe</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="Entrez votre mot de passe"
              autocomplete="current-password"
              required
            />
          </div>

          <div v-if="errorMessage" class="status-message">
            <span class="status-dot"></span>
            <p>{{ errorMessage }}</p>
          </div>

          <button type="submit" :disabled="authStore.isLoading">
            {{ authStore.isLoading ? 'Connexion...' : 'Se connecter' }}
          </button>
        </form>

        <p class="register-text">
          Pas encore de compte ?
          <RouterLink to="/register">Créer un compte étudiant</RouterLink>
        </p>
      </div>
    </section>
  </main>
</template>

