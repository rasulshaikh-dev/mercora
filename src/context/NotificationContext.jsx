import { createContext, useContext, useEffect, useRef, useState } from 'react';

const NotificationContext = createContext(null);

const AUTO_DISMISS_MS = 4000;

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const timersRef = useRef({});

  function dismissNotification(id) {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }

  function notify(message, type = 'info', duration = AUTO_DISMISS_MS) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const validTypes = ['success', 'error', 'warning', 'info'];
    const entry = {
      id,
      message: String(message),
      type: validTypes.includes(type) ? type : 'info',
    };

    setNotifications((prev) => [...prev.slice(-3), entry]);

    if (duration > 0) {
      timersRef.current[id] = setTimeout(() => {
        dismissNotification(id);
      }, duration);
    }

    return id;
  }

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        notify,
        dismissNotification,
        success: (msg, duration) => notify(msg, 'success', duration),
        error: (msg, duration) => notify(msg, 'error', duration),
        warning: (msg, duration) => notify(msg, 'warning', duration),
        info: (msg, duration) => notify(msg, 'info', duration),
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
}
