<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import '../assets/loginStyle.css'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
})

const errorMessage = ref('')

const handleLogin = async () => {
  errorMessage.value = ''

  try {
    await authStore.login({
      email: form.email,
      password: form.password,
    })

    if (authStore.isAdmin) {
      router.push('/admin/dashboard')
    } else if (authStore.isStudent) {
      router.push('/student/dashboard')
    } else {
      router.push('/login')
    }
  } catch (error) {
    errorMessage.value = error.message || 'Erreur de connexion'
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <h1>Connexion</h1>
      <p>Connectez-vous à votre compte.</p>

      <form @submit.prevent="handleLogin">
        <div>
          <label for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="exemple@email.com"
            required
          />
        </div>

        <div>
          <label for="password">Mot de passe</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="Votre mot de passe"
            required
          />
        </div>

        <p v-if="errorMessage" class="error">
          {{ errorMessage }}
        </p>

        <button type="submit" :disabled="authStore.isLoading">
          {{ authStore.isLoading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>

    </section>
  </main>
</template>

