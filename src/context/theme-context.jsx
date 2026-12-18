import React, { createContext, useContext, useState, useEffect } from "react"
import { flushSync } from "react-dom"

const EXPO_OUT = "cubic-bezier(0.25, 0.8, 0.25, 1)"
const STYLE_ID = "theme-transition-styles"
const DEFAULT_PRIMARY = "#0369a1"

const ThemeContext = createContext(undefined)

const hexToRgb = (hex) => {
  const clean = hex.replace("#", "")
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean
  const num = parseInt(full, 16)
  return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`
}

const primaryShadeMix = {
  50: ["#ffffff", 0.95],
  100: ["#ffffff", 0.9],
  200: ["#ffffff", 0.75],
  300: ["#ffffff", 0.6],
  400: ["#ffffff", 0.3],
  500: ["#000000", 0],
  600: ["#000000", 0.12],
  700: ["#000000", 0.25],
  800: ["#000000", 0.4],
  900: ["#000000", 0.6],
  950: ["#000000", 0.75],
}

const mixHex = (color, mixColor, amount) => {
  const [red, green, blue] = hexToRgb(color).split(" ").map(Number)
  const [mixRed, mixGreen, mixBlue] = hexToRgb(mixColor).split(" ").map(Number)
  const channel = (value, target) => Math.round(value + (target - value) * amount)
  return `rgb(${channel(red, mixRed)} ${channel(green, mixGreen)} ${channel(blue, mixBlue)})`
}

const applyPrimaryColor = (color) => {
  const root = document.documentElement
  root.style.setProperty("--primary-color", color)
  root.style.setProperty("--primary-rgb", hexToRgb(color))

  Object.entries(primaryShadeMix).forEach(([shade, [mixColor, amount]]) => {
    root.style.setProperty(`--primary-${shade}`, mixHex(color, mixColor, amount))
  })
}

const ensureCircleBlurTransitionStyles = () => {
  const svg = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4.5 -4.5 49 49" preserveAspectRatio="xMidYMid meet"><defs><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.5"/></filter></defs><circle cx="40" cy="0" r="19" fill="black" filter="url(#blur)"/></svg>')}`
  let styleElement = document.getElementById(STYLE_ID)
  if (!styleElement) {
    styleElement = document.createElement("style")
    styleElement.id = STYLE_ID
    document.head.appendChild(styleElement)
  }
  styleElement.textContent = `
    ::view-transition-group(root) { animation-timing-function: ${EXPO_OUT}; }
    ::view-transition-new(root) {
      mask: url('${svg}') top right / 0 0 no-repeat;
      -webkit-mask: url('${svg}') top right / 0 0 no-repeat;
      animation: pulsecare-theme-reveal 1.2s ${EXPO_OUT} both;
      transform-origin: top right;
      z-index: 2;
    }
    ::view-transition-old(root) { animation: none; z-index: 1; }
    @keyframes pulsecare-theme-reveal {
      from { mask-size: 0 0; -webkit-mask-size: 0 0; }
      to { mask-size: 350vmax 350vmax; -webkit-mask-size: 350vmax 350vmax; }
    }
  `
}

const getStored = (key, fallback) => {
  if (typeof window === "undefined") return fallback
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

const setStored = (key, value) => {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, value)
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => getStored("theme", "dark"))
  const [direction, setDirection] = useState(() => getStored("direction", "ltr"))
  const [primaryColor, setPrimaryColor] = useState(() => getStored("primaryColor", DEFAULT_PRIMARY))
  const [navbarPosition, setNavbarPosition] = useState(() => getStored("navbarPosition", "sticky"))

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.setAttribute("dir", direction)
    applyPrimaryColor(primaryColor)
  }, [theme, direction, primaryColor])

  const setTheme = (nextTheme) => {
    setStored("theme", nextTheme)
    setThemeState(nextTheme)
  }

  const toggleTheme = () => {
    const switchTheme = () => {
      const newTheme = theme === "light" ? "dark" : "light"
      setStored("theme", newTheme)
      document.documentElement.classList.toggle("dark", newTheme === "dark")
      flushSync(() => setThemeState(newTheme))
    }

    if (!document.startViewTransition) {
      switchTheme()
      return
    }

    ensureCircleBlurTransitionStyles()
    document.startViewTransition(switchTheme)
  }

  const toggleDirection = () => {
    setDirection((prev) => {
      const next = prev === "ltr" ? "rtl" : "ltr"
      setStored("direction", next)
      document.documentElement.setAttribute("dir", next)
      return next
    })
  }

  const changePrimaryColor = (color) => {
    setPrimaryColor(color)
    setStored("primaryColor", color)
    applyPrimaryColor(color)
  }

  const changeNavbarPosition = (pos) => {
    const next = pos === "scroll" ? "scroll" : "sticky"
    setNavbarPosition(next)
    setStored("navbarPosition", next)
  }

  const toggleNavbarPosition = () => {
    setNavbarPosition((prev) => {
      const next = prev === "sticky" ? "scroll" : "sticky"
      setStored("navbarPosition", next)
      return next
    })
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        direction,
        toggleDirection,
        primaryColor,
        changePrimaryColor,
        navbarPosition,
        setNavbarPosition: changeNavbarPosition,
        toggleNavbarPosition,
      }}
    >
      <div className="min-h-screen transition-colors duration-500">{children}</div>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

export default ThemeContext
