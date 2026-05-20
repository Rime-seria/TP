import axios from 'axios'
const api=axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headres:{
        'content-type': 'application/json',
    },
})

api.interceptors.response.use((response)=> response, (error)=>{
    const message=error.response?.data?.message || error.message || 'Une erreur est survenue'
    return Promise.reject({...error, message, status: error.response?.status,})
},
)

export default api