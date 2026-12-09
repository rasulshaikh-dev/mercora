
import { describe, it, expect } from 'vitest'
import axios, { AxiosError } from 'axios'
import api from './api'

describe('API Service', () => {
  it('creates an Axios instance with the correct configuration', () => {
    expect(api.defaults.baseURL).toBe('https://dummyjson.com')
    expect(api.defaults.timeout).toBe(10000)
    expect(api.defaults.headers['Content-Type']).toBe('application/json')
  })

  it('returns successful responses unchanged', async () => {
    const responseData = { message: 'Success' }

    const response = await api.get('/test', {
      adapter: async (config) => ({
        data: responseData,
        status: 200,
        statusText: 'OK',
        headers: new axios.AxiosHeaders(),
        config,
      }),
    })

    expect(response.data).toEqual(responseData)
    expect(response.status).toBe(200)
  })

  it('handles request timeout errors', async () => {
    const error = new AxiosError('timeout', 'ECONNABORTED')

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow('Request timed out. Please try again.')
  })

  it('handles network connection errors', async () => {
    const error = new AxiosError('Network Error')

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow(
      'Unable to connect to the server. Please check your internet connection.',
    )
  })

  it('handles server errors', async () => {
    const error = {
      response: { status: 500 },
    } as AxiosError

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow('Server error. Please try again later.')
  })

  it('handles 404 errors', async () => {
    const error = {
      response: { status: 404 },
    } as AxiosError

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow(
      'The requested resource was not found.',
    )
  })

  it('handles unauthorized errors', async () => {
    const error = {
      response: { status: 401 },
    } as AxiosError

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow(
      'You are not authorized to perform this action.',
    )
  })

  it('handles forbidden errors', async () => {
    const error = {
      response: { status: 403 },
    } as AxiosError

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow(
      'You are not authorized to perform this action.',
    )
  })

  it('handles other HTTP errors', async () => {
    const error = {
      response: { status: 400 },
    } as AxiosError

    await expect(
      api.get('/test', {
        adapter: async () => Promise.reject(error),
      }),
    ).rejects.toThrow(
      'Something went wrong. Please try again.',
    )
  })
})
