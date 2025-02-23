import { useGlobalContext } from "../context";
import { notificationProvider } from "../service"
import { toast } from "react-toastify";
const useNotification = () => {

  const { state, update }: any = useGlobalContext();

  const getAllNotifications = async () => {
    try {
      const notifications = await notificationProvider.getAllNotifications();
      update({ notifications: notifications })
    } catch (error: any) {
      // toast.error("Failed to get all notification");
      toast.error(error.message);

      console.log(error.message);
    }

  }

  return {
    notifications : state.notifications,

    getAllNotifications
  }
}

export default useNotification