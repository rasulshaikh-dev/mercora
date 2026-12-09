
import axios, { AxiosError } from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Centralized API error handling
api.interceptors.response.use(
  (response) => response,

  (error: AxiosError) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new Error('Request timed out. Please try again.'),
      )
    }

    if (!error.response) {
      return Promise.reject(
        new Error(
          'Unable to connect to the server. Please check your internet connection.',
        ),
      )
    }

    const status = error.response.status

    if (status >= 500) {
      return Promise.reject(
        new Error('Server error. Please try again later.'),
      )
    }

    if (status === 404) {
      return Promise.reject(
        new Error('The requested resource was not found.'),
      )
    }

    if (status === 401 || status === 403) {
      return Promise.reject(
        new Error('You are not authorized to perform this action.'),
      )
    }

    return Promise.reject(
      new Error('Something went wrong. Please try again.'),
    )
  },
)

export default api
