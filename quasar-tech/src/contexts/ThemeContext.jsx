import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('deep-space')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'deep-space')
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'deep-space' ? 'light' : 'deep-space'))
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
