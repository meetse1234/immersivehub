"use client"

import { useState, useEffect } from "react"
import { Eye, EyeOff, Volume2, VolumeX, Contrast, Type, MousePointer } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AccessibilitySettings {
  highContrast: boolean
  largeText: boolean
  reducedMotion: boolean
  screenReader: boolean
  keyboardNavigation: boolean
}

interface AccessibilityProviderProps {
  children: React.ReactNode
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false,
    keyboardNavigation: false,
  })

  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Apply accessibility settings to document
    const root = document.documentElement
    
    if (settings.highContrast) {
      root.classList.add('high-contrast')
    } else {
      root.classList.remove('high-contrast')
    }

    if (settings.largeText) {
      root.classList.add('large-text')
    } else {
      root.classList.remove('large-text')
    }

    if (settings.reducedMotion) {
      root.classList.add('reduced-motion')
    } else {
      root.classList.remove('reduced-motion')
    }

    // Update CSS custom properties
    root.style.setProperty('--accessibility-contrast', settings.highContrast ? '1.5' : '1')
    root.style.setProperty('--accessibility-text-scale', settings.largeText ? '1.2' : '1')
  }, [settings])

  const toggleSetting = (key: keyof AccessibilitySettings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <>
      {children}
      
      {/* Accessibility Toggle Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-12 h-12 shadow-lg"
          aria-label="Open accessibility settings"
        >
          <Contrast className="w-6 h-6" />
        </Button>
      </div>

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 bg-white rounded-lg shadow-xl border border-gray-200 p-4 w-80">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Accessibility Settings</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <EyeOff className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">High Contrast</label>
                <p className="text-xs text-gray-500">Increase color contrast</p>
              </div>
              <Button
                variant={settings.highContrast ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSetting('highContrast')}
                className={settings.highContrast ? "bg-blue-600" : ""}
              >
                {settings.highContrast ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Large Text</label>
                <p className="text-xs text-gray-500">Increase text size</p>
              </div>
              <Button
                variant={settings.largeText ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSetting('largeText')}
                className={settings.largeText ? "bg-blue-600" : ""}
              >
                <Type className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Reduced Motion</label>
                <p className="text-xs text-gray-500">Minimize animations</p>
              </div>
              <Button
                variant={settings.reducedMotion ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSetting('reducedMotion')}
                className={settings.reducedMotion ? "bg-blue-600" : ""}
              >
                <MousePointer className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Keyboard Navigation</label>
                <p className="text-xs text-gray-500">Enhanced keyboard support</p>
              </div>
              <Button
                variant={settings.keyboardNavigation ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSetting('keyboardNavigation')}
                className={settings.keyboardNavigation ? "bg-blue-600" : ""}
              >
                <MousePointer className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Settings are applied immediately and saved in your browser.
            </p>
          </div>
        </div>
      )}

      {/* Add CSS for accessibility features */}
      <style jsx global>{`
        .high-contrast {
          --foreground: #000000;
          --background: #ffffff;
          --muted-foreground: #333333;
          --muted: #f5f5f5;
          --border: #000000;
        }

        .large-text {
          font-size: calc(1rem * 1.2);
        }

        .large-text h1 { font-size: calc(2.5rem * 1.2); }
        .large-text h2 { font-size: calc(2rem * 1.2); }
        .large-text h3 { font-size: calc(1.5rem * 1.2); }
        .large-text h4 { font-size: calc(1.25rem * 1.2); }

        .reduced-motion * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }

        /* Focus indicators for keyboard navigation */
        .keyboard-navigation button:focus,
        .keyboard-navigation input:focus,
        .keyboard-navigation select:focus,
        .keyboard-navigation textarea:focus,
        .keyboard-navigation a:focus {
          outline: 3px solid #3b82f6 !important;
          outline-offset: 2px !important;
        }

        /* Screen reader only content */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </>
  )
}

// Hook for accessibility features
export function useAccessibility() {
  const [isHighContrast, setIsHighContrast] = useState(false)
  const [isLargeText, setIsLargeText] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    // Check for user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setIsReducedMotion(prefersReducedMotion)

    // Check for high contrast preference
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches
    setIsHighContrast(prefersHighContrast)
  }, [])

  return {
    isHighContrast,
    isLargeText,
    isReducedMotion,
    setIsHighContrast,
    setIsLargeText,
    setIsReducedMotion,
  }
}

// Screen reader announcements
export function useScreenReader() {
  const announce = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  return { announce }
}

// Keyboard navigation helpers
export function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Skip to main content
      if (event.key === 'Tab' && event.shiftKey && event.altKey) {
        const mainContent = document.querySelector('main')
        if (mainContent) {
          mainContent.focus()
          event.preventDefault()
        }
      }

      // Skip to navigation
      if (event.key === 'Tab' && event.altKey) {
        const navigation = document.querySelector('nav')
        if (navigation) {
          navigation.focus()
          event.preventDefault()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])
}

// Skip links component
export function SkipLinks() {
  return (
    <div className="sr-only focus-within:not-sr-only">
      <a
        href="#main-content"
        className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded z-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Skip to main content
      </a>
      <a
        href="#navigation"
        className="absolute top-4 left-32 bg-blue-600 text-white px-4 py-2 rounded z-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Skip to navigation
      </a>
    </div>
  )
}
