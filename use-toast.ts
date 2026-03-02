import * as React from "react"
import { toast as sonner } from "sonner"

type ToasterToast = {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  cancel?: {
    label: string
    onClick: () => void
  }
  variant?: "default" | "destructive"
}

const useToast = () => {
  return {
    toast: sonner,
    dismiss: sonner.dismiss,
    promise: sonner.promise,
  }
}

export { useToast, type ToasterToast }