import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
})

export const wishesApi = {
  getWishes(page = 1, perPage = 20) {
    return apiClient.get('/wishes', {
      params: { page, per_page: perPage }
    })
  },

  getCounts() {
    return apiClient.get('/wishes/count')
  },

  postWish(data) {
    return apiClient.post('/wishes', data)
  },

  likeWish(id) {
    return apiClient.post(`/wishes/${id}/like`)
  },

  verifyAdmin(password) {
    return apiClient.post('/wishes/admin/verify', { password })
  },

  deleteWish(id, adminPassword = 'rohimzahro') {
    return apiClient.delete(`/wishes/${id}`, {
      headers: {
        'x-admin-key': adminPassword
      }
    })
  }
}
