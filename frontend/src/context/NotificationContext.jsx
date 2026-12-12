import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [history, setHistory] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushNotification = useCallback(
    ({ type = "info", title, message = "", duration = 4000 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const entry = {
        id,
        type,
        title,
        message,
        createdAt: new Date().toISOString(),
        read: false,
      };

      setToasts((prev) => [entry, ...prev].slice(0, 4));
      setHistory((prev) => [entry, ...prev].slice(0, 15));

      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  const notify = useMemo(
    () => ({
      success: (title, message) =>
        pushNotification({ type: "success", title, message }),
      error: (title, message) =>
        pushNotification({ type: "error", title, message, duration: 5500 }),
      info: (title, message) =>
        pushNotification({ type: "info", title, message }),
      warning: (title, message) =>
        pushNotification({ type: "warning", title, message }),
    }),
    [pushNotification]
  );

  const markAllRead = useCallback(() => {
    setHistory((prev) => prev.map((item) => ({ ...item, read: true })));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const unreadCount = useMemo(
    () => history.filter((item) => !item.read).length,
    [history]
  );

  const value = useMemo(
    () => ({
      toasts,
      history,
      unreadCount,
      notify,
      dismissToast,
      markAllRead,
      clearHistory,
    }),
    [
      toasts,
      history,
      unreadCount,
      notify,
      dismissToast,
      markAllRead,
      clearHistory,
    ]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return ctx;
}
