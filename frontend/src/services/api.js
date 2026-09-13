import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
})

export const wishesApi = {
  // Ambil daftar ucapan (paginated)
  getWishes(page = 1, perPage = 20) {
    return apiClient.get('/wishes', {
      params: { page, per_page: perPage }
    })
  },

  // Ambil total dan breakdown konfirmasi kehadiran
  getCounts() {
    return apiClient.get('/wishes/count')
  },

  // Kirim ucapan baru
  postWish(data) {
    return apiClient.post('/wishes', data)
  },

  // Like / Suka ucapan
  likeWish(id) {
    return apiClient.post(`/wishes/${id}/like`)
  },

  // Verifikasi password admin
  verifyAdmin(password) {
    return apiClient.post('/wishes/admin/verify', { password })
  },

  // Hapus ucapan (khusus admin)
  deleteWish(id, adminPassword = 'rohimzahro') {
    return apiClient.delete(`/wishes/${id}`, {
      headers: {
        'x-admin-key': adminPassword
      }
    })
  }
}

