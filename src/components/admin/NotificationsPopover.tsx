"use client"
import React, { useState, useEffect } from 'react'
import { Bell } from 'lucide-react'

interface NotificationItem {
  id: string
  title: string
  message: string
  isRead: boolean
  createdAt: string
}

export function NotificationsPopover() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/admin/notifications')
      const data: unknown = await res.json()
      if (Array.isArray(data)) {
        const items = data as NotificationItem[]
        setNotifications(items)
        setUnreadCount(items.filter(n => !n.isRead).length)
      }
    } catch (error) {
      console.error('Failed to fetch notifications', error)
    }
  }

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      void fetchNotifications()
    })
    // Poll every minute
    const interval = setInterval(() => { void fetchNotifications() }, 60000)
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(interval)
    }
  }, [])

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/admin/notifications?id=${id}`, { method: 'PUT' })
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Failed to mark read', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await fetch('/api/admin/notifications/mark-all', { method: 'PUT' })
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
      setUnreadCount(0)
    } catch (error) {
      console.error('Failed to mark all read', error)
    }
  }

  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        className="text-gray-400 hover:text-white transition-colors relative"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center w-3 h-3 bg-[#D6B16A] text-black rounded-full text-[8px] font-bold">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-[#111] border border-[#222] rounded-lg shadow-xl z-50 flex flex-col overflow-hidden max-h-[400px]">
          <div className="p-3 border-b border-[#222] flex justify-between items-center bg-[#0a0a0a]">
            <h3 className="text-sm font-semibold text-white">Notifications</h3>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className="text-xs text-[#D6B16A] hover:underline">
                Mark all read
              </button>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">No notifications</div>
            ) : (
              notifications.map((n) => (
                <div 
                  key={n.id} 
                  className={`p-3 border-b border-[#222] flex gap-3 ${n.isRead ? 'opacity-60' : 'bg-[#1a1a1a]'}`}
                  onClick={() => !n.isRead && markAsRead(n.id)}
                >
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.isRead ? 'bg-transparent' : 'bg-[#D6B16A]'}`} />
                  <div>
                    <p className="text-sm font-medium text-white">{n.title}</p>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {new Date(n.createdAt).toLocaleDateString()} {new Date(n.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
