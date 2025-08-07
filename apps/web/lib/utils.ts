import { type ClassValue, clsx } from "clsx"
import { toast } from "sonner"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Safe toast function that ensures only strings are passed
export function safeToast(type: 'success' | 'error' | 'warning' | 'info', message: any) {
  let safeMessage: string
  
  if (typeof message === 'string') {
    safeMessage = message
  } else if (message instanceof Error) {
    safeMessage = message.message
  } else if (message && typeof message === 'object') {
    // Handle API error objects
    if (message.error && typeof message.error === 'object') {
      safeMessage = message.error.message || message.error.code || 'حدث خطأ في الخادم'
    } else if (message.message && typeof message.message === 'string') {
      safeMessage = message.message
    } else if (message.message && typeof message.message === 'object') {
      safeMessage = message.message.message || message.message.code || 'حدث خطأ في الخادم'
    } else {
      safeMessage = 'حدث خطأ غير متوقع'
    }
  } else {
    safeMessage = 'حدث خطأ غير متوقع'
  }
  
  toast[type](safeMessage)
}

export function getErrorMessage(error: any): string {
  // Handle string errors
  if (typeof error === 'string') {
    return error
  }
  
  // Handle Error instances
  if (error instanceof Error) {
    return error.message
  }
  
  // Handle objects
  if (error && typeof error === 'object') {
    // Handle API error response structure: { success: false, error: { code, message, details } }
    if (error.error && typeof error.error === 'object') {
      if (error.error.message && typeof error.error.message === 'string') {
        return error.error.message
      }
      if (error.error.code && typeof error.error.code === 'string') {
        return error.error.code
      }
      // If error object exists but no string message, return a default
      return 'حدث خطأ في الخادم'
    }
    
    // Handle case where message might be an object with code and message properties
    if (error.message && typeof error.message === 'object') {
      if (error.message.message && typeof error.message.message === 'string') {
      return error.message.message
      }
      if (error.message.code && typeof error.message.code === 'string') {
        return error.message.code
      }
      // If message is an object but we can't extract a string, return a default
      return 'حدث خطأ في الخادم'
    }
    
    // Handle case where message is a string
    if (error.message && typeof error.message === 'string') {
      return error.message
    }
    
    // Handle case where there's an error property
    if (error.error && typeof error.error === 'string') {
      return error.error
    }
    
    // Handle case where there's a data property with message
    if (error.data && error.data.message && typeof error.data.message === 'string') {
      return error.data.message
    }
    
    // Handle case where there's a response property
    if (error.response && error.response.data && error.response.data.message && typeof error.response.data.message === 'string') {
      return error.response.data.message
    }
    
    // Handle case where there's a response property with error object
    if (error.response && error.response.data && error.response.data.error && typeof error.response.data.error === 'object') {
      if (error.response.data.error.message && typeof error.response.data.error.message === 'string') {
        return error.response.data.error.message
      }
      if (error.response.data.error.code && typeof error.response.data.error.code === 'string') {
        return error.response.data.error.code
      }
    }
  }
  
  // Default error message
  return 'حدث خطأ غير متوقع'
}
