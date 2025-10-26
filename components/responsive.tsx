"use client"

import { useState, useEffect } from "react"
import { Smartphone, Tablet, Monitor, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ResponsiveBreakpoints {
  mobile: number
  tablet: number
  desktop: number
}

const defaultBreakpoints: ResponsiveBreakpoints = {
  mobile: 640,
  tablet: 1024,
  desktop: 1280,
}

export function useResponsive(breakpoints: ResponsiveBreakpoints = defaultBreakpoints) {
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop')
  const [isLandscape, setIsLandscape] = useState(false)

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      
      setIsLandscape(width > height)
      
      if (width < breakpoints.mobile) {
        setScreenSize('mobile')
      } else if (width < breakpoints.tablet) {
        setScreenSize('tablet')
      } else {
        setScreenSize('desktop')
      }
    }

    updateScreenSize()
    window.addEventListener('resize', updateScreenSize)
    window.addEventListener('orientationchange', updateScreenSize)

    return () => {
      window.removeEventListener('resize', updateScreenSize)
      window.removeEventListener('orientationchange', updateScreenSize)
    }
  }, [breakpoints])

  return {
    screenSize,
    isMobile: screenSize === 'mobile',
    isTablet: screenSize === 'tablet',
    isDesktop: screenSize === 'desktop',
    isLandscape,
    isPortrait: !isLandscape,
  }
}

// Mobile-first responsive component
interface ResponsiveComponentProps {
  children: React.ReactNode
  mobile?: React.ReactNode
  tablet?: React.ReactNode
  desktop?: React.ReactNode
  className?: string
}

export function ResponsiveComponent({ 
  children, 
  mobile, 
  tablet, 
  desktop, 
  className = "" 
}: ResponsiveComponentProps) {
  const { isMobile, isTablet, isDesktop } = useResponsive()

  const getContent = () => {
    if (isMobile && mobile) return mobile
    if (isTablet && tablet) return tablet
    if (isDesktop && desktop) return desktop
    return children
  }

  return (
    <div className={className}>
      {getContent()}
    </div>
  )
}

// Touch-friendly button component
interface TouchButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function TouchButton({ 
  children, 
  onClick, 
  className = "", 
  disabled = false,
  variant = 'primary',
  size = 'md'
}: TouchButtonProps) {
  const { isMobile } = useResponsive()

  const getSizeClasses = () => {
    if (isMobile) {
      return size === 'sm' ? 'px-4 py-3 text-sm min-h-[44px]' :
             size === 'lg' ? 'px-6 py-4 text-lg min-h-[56px]' :
             'px-5 py-3 text-base min-h-[48px]'
    }
    return size === 'sm' ? 'px-3 py-2 text-sm' :
           size === 'lg' ? 'px-6 py-3 text-lg' :
           'px-4 py-2 text-base'
  }

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 hover:bg-blue-700 text-white'
      case 'secondary':
        return 'bg-gray-200 hover:bg-gray-300 text-gray-900'
      case 'outline':
        return 'border border-gray-300 hover:bg-gray-50 text-gray-700'
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white'
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${getSizeClasses()}
        ${getVariantClasses()}
        rounded-lg font-medium transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        active:scale-95 transform transition-transform
        ${className}
      `}
    >
      {children}
    </button>
  )
}

// Mobile-optimized navigation
interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export function MobileNav({ isOpen, onClose, children }: MobileNavProps) {
  const { isMobile } = useResponsive()

  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, isMobile])

  if (!isMobile) {
    return <>{children}</>
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}

      {/* Mobile Menu */}
      <div className={`
        fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Menu</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </Button>
          </div>
          {children}
        </div>
      </div>
    </>
  )
}

// Responsive grid component
interface ResponsiveGridProps {
  children: React.ReactNode
  className?: string
  cols?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
}

export function ResponsiveGrid({ 
  children, 
  className = "",
  cols = { mobile: 1, tablet: 2, desktop: 3 }
}: ResponsiveGridProps) {
  const { isMobile, isTablet } = useResponsive()

  const getGridCols = () => {
    if (isMobile) return `grid-cols-${cols.mobile || 1}`
    if (isTablet) return `grid-cols-${cols.tablet || 2}`
    return `grid-cols-${cols.desktop || 3}`
  }

  return (
    <div className={`grid gap-4 ${getGridCols()} ${className}`}>
      {children}
    </div>
  )
}

// Mobile-optimized form inputs
interface MobileInputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel'
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  disabled?: boolean
}

export function MobileInput({ 
  type = 'text',
  placeholder,
  value,
  onChange,
  className = "",
  disabled = false
}: MobileInputProps) {
  const { isMobile } = useResponsive()

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      className={`
        w-full px-4 py-3 border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        disabled:bg-gray-100 disabled:text-gray-500
        ${isMobile ? 'text-base' : 'text-sm'}
        ${className}
      `}
    />
  )
}

// Device orientation helper
export function useOrientation() {
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait')

  useEffect(() => {
    const updateOrientation = () => {
      setOrientation(window.innerHeight > window.innerWidth ? 'portrait' : 'landscape')
    }

    updateOrientation()
    window.addEventListener('resize', updateOrientation)
    window.addEventListener('orientationchange', updateOrientation)

    return () => {
      window.removeEventListener('resize', updateOrientation)
      window.removeEventListener('orientationchange', updateOrientation)
    }
  }, [])

  return {
    orientation,
    isPortrait: orientation === 'portrait',
    isLandscape: orientation === 'landscape',
  }
}

// Touch gesture helpers
export function useTouchGestures() {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null)
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null)

  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    })
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    })
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distanceX = touchStart.x - touchEnd.x
    const distanceY = touchStart.y - touchEnd.y
    const isLeftSwipe = distanceX > minSwipeDistance
    const isRightSwipe = distanceX < -minSwipeDistance
    const isUpSwipe = distanceY > minSwipeDistance
    const isDownSwipe = distanceY < -minSwipeDistance

    return {
      isLeftSwipe,
      isRightSwipe,
      isUpSwipe,
      isDownSwipe,
      distanceX,
      distanceY,
    }
  }

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  }
}

// Responsive breakpoint utilities
export const breakpoints = {
  mobile: '640px',
  tablet: '1024px',
  desktop: '1280px',
}

export const mediaQueries = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (min-width: ${breakpoints.mobile}) and (max-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.tablet})`,
}
