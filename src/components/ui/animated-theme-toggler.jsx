import React, { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"

const STYLE_ID = "animated-theme-toggler-styles"
const SMOOTH_EASE = "cubic-bezier(0.25, 1, 0.5, 1)"

/**
 * Theme toggle button with a radial View Transition reveal from the clicked button.
 */
export const AnimatedThemeToggler = ({
  className = "",
  duration = 1400,
  blur = 90,
  fromCenter = false,
  theme,
  onThemeChange,
  children,
  ...props
}) => {
  const isControlled = theme !== undefined
  const [internalIsDark, setInternalIsDark] = useState(false)
  const isDark = isControlled ? theme === "dark" : internalIsDark
  const buttonRef = useRef(null)
  const isTransitioningRef = useRef(false)
  const activeAnimRef = useRef(null)

  const removeStyles = useCallback(() => {
    document.getElementById(STYLE_ID)?.remove()
  }, [])

  const cancelAnim = useCallback(() => {
    if (activeAnimRef.current) {
      activeAnimRef.current.cancel()
      activeAnimRef.current = null
    }
    removeStyles()
  }, [removeStyles])

  useEffect(() => {
    return () => {
      cancelAnim()
      const root = document.documentElement
      delete root.dataset.magicuiThemeVt
      root.style.removeProperty("--mask-size")
    }
  }, [cancelAnim])

  useEffect(() => {
    if (isControlled) return

    const updateTheme = () => {
      setInternalIsDark(document.documentElement.classList.contains("dark"))
    }
    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [isControlled])

  const toggleTheme = useCallback(() => {
    const button = buttonRef.current
    const root = document.documentElement
    if (!button || isTransitioningRef.current || root.dataset.magicuiThemeVt === "active") {
      return
    }

    const applyTheme = () => {
      const nextDark = !isDark
      root.classList.toggle("dark", nextDark)
      if (isControlled) {
        onThemeChange?.(nextDark ? "dark" : "light")
      } else {
        setInternalIsDark(nextDark)
        try {
          localStorage.setItem("theme", nextDark ? "dark" : "light")
        } catch {
          // Ignore storage quota or private-mode restrictions
        }
      }
    }

    if (typeof document.startViewTransition !== "function") {
      applyTheme()
      return
    }

    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    const rect = fromCenter ? null : button.getBoundingClientRect()
    const x = fromCenter ? viewportWidth / 2 : rect.left + rect.width / 2
    const y = fromCenter ? viewportHeight / 2 : rect.top + rect.height / 2
    const maxRadius = Math.hypot(Math.max(x, viewportWidth - x), Math.max(y, viewportHeight - y))
    const xPercent = ((x / viewportWidth) * 100).toFixed(3)
    const yPercent = ((y / viewportHeight) * 100).toFixed(3)
    const endRadius = Math.ceil(maxRadius + blur + 60)
    const blurAmount = Math.max(20, blur)

    let styleEl = document.getElementById(STYLE_ID)
    if (!styleEl) {
      styleEl = document.createElement("style")
      styleEl.id = STYLE_ID
      document.head.appendChild(styleEl)
    }

    styleEl.textContent = `
      @property --mask-size { syntax: '<length-percentage>'; inherits: true; initial-value: 0px; }
      ::view-transition-old(root) { animation: none; mix-blend-mode: normal; z-index: 1; }
      ::view-transition-new(root) {
        mix-blend-mode: normal;
        z-index: 9999;
        -webkit-mask-image: radial-gradient(circle at ${xPercent}% ${yPercent}%, #000 0%, #000 calc(max(0px, var(--mask-size) - ${blurAmount}px)), rgba(0, 0, 0, 0.5) calc(max(0px, var(--mask-size) - ${Math.round(blurAmount * 0.35)}px)), transparent var(--mask-size));
        mask-image: radial-gradient(circle at ${xPercent}% ${yPercent}%, #000 0%, #000 calc(max(0px, var(--mask-size) - ${blurAmount}px)), rgba(0, 0, 0, 0.5) calc(max(0px, var(--mask-size) - ${Math.round(blurAmount * 0.35)}px)), transparent var(--mask-size));
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        animation: theme-smooth-circle-blur ${duration}ms ${SMOOTH_EASE} forwards;
      }
      @keyframes theme-smooth-circle-blur { from { --mask-size: 0px; } to { --mask-size: ${endRadius}px; } }
    `

    root.dataset.magicuiThemeVt = "active"
    isTransitioningRef.current = true

    const cleanup = () => {
      isTransitioningRef.current = false
      delete root.dataset.magicuiThemeVt
      root.style.removeProperty("--mask-size")
      removeStyles()
      cancelAnim()
    }

    const transition = document.startViewTransition(() => {
      flushSync(applyTheme)
    })

    if (typeof transition?.finished?.finally === "function") {
      transition.finished.finally(cleanup).catch(() => {})
    } else {
      cleanup()
    }

    transition?.ready
      ?.then(() => {
        if (root.animate) {
          activeAnimRef.current = root.animate(
            [{ "--mask-size": "0px" }, { "--mask-size": `${endRadius}px` }],
            { duration, easing: SMOOTH_EASE, fill: "forwards" }
          )
        }
      })
      .catch(() => {})
  }, [fromCenter, duration, blur, isDark, isControlled, onThemeChange, cancelAnim, removeStyles])

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={toggleTheme}
      className={className}
      {...props}
    >
      {children ? (
        children
      ) : (
        <div className="relative w-4 h-4 flex items-center justify-center pointer-events-none">
          <Sun
            size={16}
            className={`transition-all duration-700 ease-out transform ${
              isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          />
          <Moon
            size={16}
            className={`absolute transition-all duration-700 ease-out transform ${
              isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </div>
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}

export default AnimatedThemeToggler
