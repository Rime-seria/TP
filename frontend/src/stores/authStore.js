import {defineStore} from 'pinia'
import {authService} from '../services/authService'

export const useAuthStore = defineStore('auth',{
    state: ()=>({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        initialized: false,
        error: null,
    }),
    getters:{
        role: (state)=> state.user?.role || null,
        isAdmin: (state)=> state.user?.role ==='ADMIN',
        isStudent: (state)=> state.user?.role ==='STUDENT',
    },
    actions:{
        async login(credentials){
            this.isLoading=true
            this.error=null
            try{
                const response=await authService.login(credentials)
                this.user=response.data.user
                this.isAuthenticated=true
                this.initialized=true
                return response.data.user
            }catch(error){
                this.user=null
                this.isAuthenticated=false
                this.error =error.message ||"Erreur de connexion"
                throw error
            }finally{
                this.isLoading=false
            }
        },
        async logout(){
            this.isLoading=true
            try{
                await authService.logout()
            }finally{
                this.user=null
                this.isAuthenticated =false
                this.initialized =true
                this.isLoading =false
            }
        },
        async fetchMe() {
            this.isLoading = true
            this.error = null
          
            try {
              const response = await authService.me()
          
              this.user = response.data.user
              this.isAuthenticated = true
            } catch (error) {
              this.user = null
              this.isAuthenticated = false
            } finally {
              this.initialized = true
              this.isLoading = false
            }
          }
    }
}
)