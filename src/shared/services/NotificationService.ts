export type PermissionState = NotificationPermission | 'unsupported'

const isSupported = () => 'Notification' in window

export const NotificationService = {
  getPermission: (): PermissionState => (isSupported() ? Notification.permission : 'unsupported'),

  requestPermission: async (): Promise<PermissionState> =>
    isSupported() ? Notification.requestPermission() : 'unsupported',

  // Returns false when the caller has to fall back to an in-app toast
  show: (title: string, body: string) => {
    if (!isSupported() || Notification.permission !== 'granted') return false

    try {
      new Notification(title, { body, icon: '/favicon.svg' })
      return true
    } catch {
      // Some mobile browsers only allow notifications from a service worker
      return false
    }
  },
}
