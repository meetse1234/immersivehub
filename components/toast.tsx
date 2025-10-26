"use client"

import { toast } from "sonner"
import { CheckCircle, XCircle, AlertCircle, Info, Loader2 } from "lucide-react"

export const useToast = () => {
  const showSuccess = (message: string, description?: string) => {
    toast.success(message, {
      description,
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      duration: 4000,
    })
  }

  const showError = (message: string, description?: string) => {
    toast.error(message, {
      description,
      icon: <XCircle className="w-5 h-5 text-red-500" />,
      duration: 6000,
    })
  }

  const showWarning = (message: string, description?: string) => {
    toast.warning(message, {
      description,
      icon: <AlertCircle className="w-5 h-5 text-yellow-500" />,
      duration: 5000,
    })
  }

  const showInfo = (message: string, description?: string) => {
    toast.info(message, {
      description,
      icon: <Info className="w-5 h-5 text-blue-500" />,
      duration: 4000,
    })
  }

  const showLoading = (message: string) => {
    return toast.loading(message, {
      icon: <Loader2 className="w-5 h-5 animate-spin text-blue-500" />,
    })
  }

  const dismiss = (toastId?: string | number) => {
    toast.dismiss(toastId)
  }

  return {
    success: showSuccess,
    error: showError,
    warning: showWarning,
    info: showInfo,
    loading: showLoading,
    dismiss,
  }
}

// Predefined toast messages for common actions
export const ToastMessages = {
  upload: {
    success: "Files uploaded successfully!",
    error: "Upload failed. Please try again.",
    progress: "Uploading files...",
  },
  auth: {
    loginSuccess: "Welcome back!",
    loginError: "Login failed. Please check your credentials.",
    signupSuccess: "Account created successfully!",
    signupError: "Signup failed. Please try again.",
  },
  content: {
    saved: "Content saved successfully!",
    deleted: "Content deleted successfully!",
    published: "Content published successfully!",
  },
  settings: {
    saved: "Settings saved successfully!",
    error: "Failed to save settings. Please try again.",
  },
  general: {
    copied: "Copied to clipboard!",
    error: "Something went wrong. Please try again.",
    success: "Operation completed successfully!",
  },
}
