import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getErrorMessage(error: any): string {
  if (typeof error === 'string') {
    return error
  }
  
  if (error instanceof Error) {
    return error.message
  }
  
  if (error && typeof error === 'object') {
    // Handle case where message might be an object with code and message properties
    if (error.message && typeof error.message === 'object' && error.message.message) {
      return error.message.message
    }
    
    // Handle case where message is a string
    if (error.message && typeof error.message === 'string') {
      return error.message
    }
    
    // Handle case where there's an error property
    if (error.error && typeof error.error === 'string') {
      return error.error
    }
  }
  
  return 'An error occurred'
}
