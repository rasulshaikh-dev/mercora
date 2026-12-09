
import { beforeEach, describe, expect, it } from 'vitest'
import authReducer, {
  setUser,
  logout,
  getSavedUser,
  saveUser,
  removeSavedUser,
  type AuthUser,
} from './authSlice'

const mockUser: AuthUser = {
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
}

describe('Auth Slice', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('sets the logged-in user', () => {
    const state = authReducer(
      { user: null },
      setUser(mockUser),
    )

    expect(state.user).toEqual(mockUser)
  })

  it('logs out the current user', () => {
    const state = authReducer(
      { user: mockUser },
      logout(),
    )

    expect(state.user).toBeNull()
  })

  it('returns the saved user from localStorage', () => {
    localStorage.setItem(
      'mercora-user',
      JSON.stringify(mockUser),
    )

    expect(getSavedUser()).toEqual(mockUser)
  })

  it('returns null when no user is saved', () => {
    expect(getSavedUser()).toBeNull()
  })

  it('saves a user to localStorage', () => {
    saveUser(mockUser)

    expect(
      JSON.parse(localStorage.getItem('mercora-user') || 'null'),
    ).toEqual(mockUser)
  })

  it('removes the saved user from localStorage', () => {
    saveUser(mockUser)
    removeSavedUser()

    expect(localStorage.getItem('mercora-user')).toBeNull()
  })
})
