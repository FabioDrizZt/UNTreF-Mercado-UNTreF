import { useContext } from 'react'
import { useState } from 'react'
import { createContext } from 'react'

export const ThemeContext = createContext()

export default function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false)

  const toggleDarkTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleDarkTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}