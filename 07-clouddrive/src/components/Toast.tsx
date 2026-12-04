import { useEffect, useState } from 'react'
import { CheckCircle } from 'lucide-react'

interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
}

export function Toast({ message, isVisible, onClose }: ToastProps) {
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    if (isVisible) {
      setIsLeaving(false)
      const timer = setTimeout(() => {
        setIsLeaving(true)
        setTimeout(onClose, 200)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  if (!isVisible && !isLeaving) return null

  return (
    <div
      className={`fixed bottom-6 right-6 bg-text-primary text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 z-50 ${
        isLeaving ? 'animate-toast-out' : 'animate-toast-in'
      }`}
    >
      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
        <CheckCircle size={14} className="text-green-400" />
      </div>
      <span className="text-sm font-medium">{message}</span>
    </div>
  )
}