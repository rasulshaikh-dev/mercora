
import { useEffect } from 'react'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks/redux'
import { removeNotification } from '../../features/notifications/notificationSlice'

function NotificationContainer() {
  const dispatch = useAppDispatch()
  const notifications = useAppSelector((state) => state.notifications.items)

  useEffect(() => {
    const timers = notifications.map((notification) =>
      window.setTimeout(() => {
        dispatch(removeNotification(notification.id))
      }, 3500),
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [notifications, dispatch])

  return (
    <div className="fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {notifications.map((notification) => {
        const styles = {
          success: 'border-green-200 bg-green-50 text-green-700',
          error: 'border-red-200 bg-red-50 text-red-700',
          info: 'border-blue-200 bg-blue-50 text-blue-700',
        }

        const Icon = {
          success: CheckCircle2,
          error: AlertCircle,
          info: Info,
        }[notification.type]

        return (
          <div
            key={notification.id}
            role="status"
            className={`flex items-center gap-3 rounded-xl border p-4 shadow-lg ${styles[notification.type]}`}
          >
            <Icon size={21} className="shrink-0" />

            <p className="flex-1 text-sm font-medium">
              {notification.message}
            </p>

            <button
              type="button"
              onClick={() => dispatch(removeNotification(notification.id))}
              aria-label="Dismiss notification"
              className="shrink-0 opacity-70 hover:opacity-100"
            >
              <X size={18} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default NotificationContainer
