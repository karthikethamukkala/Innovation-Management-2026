import axios from 'axios'

const BASE_URL = 'http://localhost:8000'

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('[API Error]', error?.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const api = {
  getProjects:  (params = {})  => client.get('/projects', { params }),
  getProject:   (id)           => client.get(`/projects/${id}`),
  getAnalysis:  ()             => client.get('/analyze'),
  getTimeline:  ()             => client.get('/timeline'),
  getDomains:   ()             => client.get('/domains'),
  getKPI:       ()             => client.get('/stats/kpi'),
  getInsights:  ()             => client.get('/insights'),
}

export default client
