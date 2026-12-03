import { useContext } from 'react'
import NotificationContext from '../NotificationContext'

export const useNotify = () => {
  const { notification, setNotification } = useContext(NotificationContext)

  const notify = (message) => {
    setNotification(message)
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  return { notification, notify }
}
