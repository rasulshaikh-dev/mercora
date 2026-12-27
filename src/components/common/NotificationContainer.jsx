import { useNotification } from '../../context/NotificationContext.jsx';
import { AlertIcon, CheckCircleIcon, CloseIcon, InfoIcon } from '../ui/Icons.jsx';

function ToastIcon({ type }) {
  if (type === 'success') {
    return <CheckCircleIcon size={18} />;
  }
  if (type === 'error' || type === 'warning') {
    return <AlertIcon size={18} />;
  }
  return <InfoIcon size={18} />;
}

export function NotificationContainer() {
  const { notifications, dismissNotification } = useNotification();

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div
      className="mercora-notifications"
      aria-live="polite"
      aria-atomic="false"
      role="region"
      aria-label="Notifications"
    >
      {notifications.map((item) => (
        <div
          key={item.id}
          className={`mercora-toast mercora-toast-${item.type}`}
          role="status"
        >
          <span className="flex-shrink-0">
            <ToastIcon type={item.type} />
          </span>
          <span className="flex-grow-1">{item.message}</span>
          <button
            type="button"
            className="mercora-toast-close"
            onClick={() => dismissNotification(item.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
