import { create } from 'zustand';

type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface NotificationState {
  message: string;
  type: NotificationType;
  isVisible: boolean;
  showNotification: (message: string, type: NotificationType) => void;
  hideNotification: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  message: '',
  type: 'info',
  isVisible: false,
  showNotification: (message: string, type: NotificationType) => {
    set({ message, type, isVisible: true });
    // Auto-hide notification after 3 seconds
    setTimeout(() => {
      set({ isVisible: false });
    }, 3000);
  },
  hideNotification: () => set({ isVisible: false })
}));
