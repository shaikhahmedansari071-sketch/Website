import React from 'react'
import { useApp } from '../context/AppContext'
import { CheckCircle, Heart, Info } from 'lucide-react'

export default function Notification() {
  const { notification } = useApp()
  if (!notification) return null

  const icons = { success: <CheckCircle size={18} />, heart: <Heart size={18} fill="white" />, info: <Info size={18} /> }
  const colors = {
    success: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    heart: 'linear-gradient(135deg, #ef4444, #f97316)',
    info: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
  }

  return (
    <div className="notification" style={{ background: colors[notification.type] || colors.success }}>
      {icons[notification.type] || icons.success}
      {notification.msg}
    </div>
  )
}
