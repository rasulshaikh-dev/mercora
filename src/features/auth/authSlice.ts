
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { readStorage, writeStorage, removeStorage } from '../../utils/storage'

export interface AuthUser {
  name: string
  email: string
}

const STORAGE_KEY = 'mercora-user'

const isValidUser = (value: unknown): value is AuthUser => {
  if (typeof value !== 'object' || value === null) return false
  const user = value as Record<string, unknown>
  return typeof user.name === 'string' && typeof user.email === 'string'
}

export const getSavedUser = (): AuthUser | null => {
  const user = readStorage<unknown>(STORAGE_KEY, null)
  return isValidUser(user) ? user : null
}

export const saveUser = (user: AuthUser): void => {
  writeStorage(STORAGE_KEY, user)
}

export const removeSavedUser = (): void => {
  removeStorage(STORAGE_KEY)
}

interface AuthState {
  user: AuthUser | null
}

const initialState: AuthState = {
  user: getSavedUser(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload
    },
    logout: (state) => {
      state.user = null
    },
  },
})

export const { setUser, logout } = authSlice.actions
export default authSlice.reducer
