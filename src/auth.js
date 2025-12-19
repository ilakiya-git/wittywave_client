const USERS_KEY = 'memeapp_users'
const CURRENT_USER_KEY = 'memeapp_current_user'

export const signup = async (userData) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  
  // Check if user already exists
  if (users.find(user => user.email === userData.email)) {
    throw new Error('User already exists')
  }
  
  // Add new user
  users.push(userData)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  
  // Set as current user
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData))
  
  return { user: userData }
}

export const login = async (userData) => {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  
  const user = users.find(u => u.email === userData.email && u.password === userData.password)
  
  if (!user) {
    throw new Error('Invalid credentials')
  }
  
  // Set as current user
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  
  return { user }
}

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY)
}

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

export const isAuthenticated = () => {
  return getCurrentUser() !== null
}