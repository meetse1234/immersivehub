"use client"

import { ReactNode } from "react"
import { Toaster } from "@/components/ui/toaster"
import { AccessibilityProvider, SkipLinks } from "@/components/accessibility"
import { useResponsive } from "@/components/responsive"

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { isMobile } = useResponsive()

  return (
    <AccessibilityProvider>
      <div className="min-h-screen bg-background text-foreground">
        <SkipLinks />
        
        {/* Main content with proper landmarks */}
        <main id="main-content" className="focus:outline-none">
          {children}
        </main>
        
        {/* Toast notifications */}
        <Toaster />
        
        {/* Mobile-specific enhancements */}
        {isMobile && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-40">
            <div className="flex justify-center space-x-4">
              <button className="text-xs text-gray-600 hover:text-gray-800">
                Swipe up for menu
              </button>
            </div>
          </div>
        )}
      </div>
    </AccessibilityProvider>
  )
}

// Enhanced page wrapper with better structure
interface PageWrapperProps {
  children: ReactNode
  title?: string
  description?: string
}

export function PageWrapper({ children, title, description }: PageWrapperProps) {
  return (
    <div className="min-h-screen">
      {/* Page header for screen readers */}
      {title && (
        <h1 className="sr-only">{title}</h1>
      )}
      {description && (
        <p className="sr-only">{description}</p>
      )}
      
      {children}
    </div>
  )
}

// Enhanced section component
interface SectionProps {
  children: ReactNode
  id?: string
  ariaLabel?: string
  className?: string
}

export function Section({ children, id, ariaLabel, className = "" }: SectionProps) {
  return (
    <section 
      id={id}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </section>
  )
}

// Enhanced heading component with proper hierarchy
interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: ReactNode
  className?: string
  id?: string
}

export function Heading({ level, children, className = "", id }: HeadingProps) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements
  
  return (
    <Tag 
      id={id}
      className={className}
    >
      {children}
    </Tag>
  )
}

// Enhanced button component with better accessibility
interface AccessibleButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  ariaLabel?: string
  ariaDescribedBy?: string
}

export function AccessibleButton({ 
  children, 
  onClick, 
  disabled = false,
  variant = 'primary',
  size = 'md',
  className = "",
  ariaLabel,
  ariaDescribedBy
}: AccessibleButtonProps) {
  const { isMobile } = useResponsive()

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 hover:bg-blue-700 text-white'
      case 'secondary':
        return 'bg-gray-200 hover:bg-gray-300 text-gray-900'
      case 'outline':
        return 'border border-gray-300 hover:bg-gray-50 text-gray-700'
      case 'ghost':
        return 'hover:bg-gray-100 text-gray-700'
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white'
    }
  }

  const getSizeClasses = () => {
    if (isMobile) {
      return size === 'sm' ? 'px-3 py-2 text-sm min-h-[44px]' :
             size === 'lg' ? 'px-6 py-4 text-lg min-h-[56px]' :
             'px-4 py-3 text-base min-h-[48px]'
    }
    return size === 'sm' ? 'px-3 py-2 text-sm' :
           size === 'lg' ? 'px-6 py-3 text-lg' :
           'px-4 py-2 text-base'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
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

// Enhanced form field component
interface FormFieldProps {
  label: string
  children: ReactNode
  error?: string
  helpText?: string
  required?: boolean
  className?: string
}

export function FormField({ 
  label, 
  children, 
  error, 
  helpText, 
  required = false,
  className = ""
}: FormFieldProps) {
  const fieldId = `field-${Math.random().toString(36).substr(2, 9)}`
  
  return (
    <div className={`space-y-2 ${className}`}>
      <label 
        htmlFor={fieldId}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
        {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
      </label>
      
      <div>
        {children}
      </div>
      
      {helpText && (
        <p className="text-sm text-gray-500" id={`${fieldId}-help`}>
          {helpText}
        </p>
      )}
      
      {error && (
        <p 
          className="text-sm text-red-600" 
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  )
}

// Enhanced input component
interface AccessibleInputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  required?: boolean
  ariaLabel?: string
  ariaDescribedBy?: string
  className?: string
}

export function AccessibleInput({ 
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  ariaLabel,
  ariaDescribedBy,
  className = ""
}: AccessibleInputProps) {
  const { isMobile } = useResponsive()

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      required={required}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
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
