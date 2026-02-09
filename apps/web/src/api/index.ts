import type { Student, Teacher, User } from '@repo/shared'
import type { AxiosError } from 'axios'
import axios, { HttpStatusCode } from 'axios'
import router from '@/router'

axios.defaults.baseURL = import.meta.env.VITE_API_URL
axios.defaults.withCredentials = true

axios.interceptors.response.use((response) => {
  return response
}, (error: AxiosError) => {
  if (error.status === HttpStatusCode.Unauthorized) {
    router.push('/login')
  }

  if (error.status === HttpStatusCode.Forbidden) {
    router.push('/not-found')
  }

  return Promise.reject(error)
})

export async function login(type: 'teacher' | 'student') {
  const { data } = await axios.post<{ message: string }>('/v1/auth/login', {
    type,
  })
  return data
}

export async function logout() {
  const { data } = await axios.get('/v1/auth/logout')
  return data
}

export async function auth() {
  const { data } = await axios.get<User>('/v1/auth/me')
  return data
}

export async function getTeachers() {
  const { data } = await axios.get<Teacher[]>('/v1/teachers')
  return data
}

export async function getStudents() {
  const { data } = await axios.get<Student[]>('/v1/students')
  return data
}
