import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { DeleteNotification } from "../../Redux/Slices/NotificationDeleteSlice";
import { GetNotficationData } from "../../Redux/Slices/GetNotificationSlice";
import { Alert, Avatar } from "../ui";
import { timeAgo } from "../../utils/format";

// On its own page the title is the main heading (h1).
export function NotificationsSection({ heading: Heading = "h2" }) {
  const dispatch = useDispatch();
  const [failed, setFailed] = useState(false);
  const { GetNotficationData: notifications, rejected } = useSelector(
    (state) => state.notification,
  );

  useEffect(() => {
    dispatch(GetNotficationData());
  }, [dispatch]);

  const remove = async (id) => {
    const result = await dispatch(DeleteNotification(id));
    setFailed(!DeleteNotification.fulfilled.match(result));
    dispatch(GetNotficationData());
  };

  return (
    <section className="bg-white rounded-xl p-5 max-w-2xl">
      <Heading className="text-xl">Notifications</Heading>
      {failed && <Alert>We couldn't delete that notification. Try again.</Alert>}
      {rejected ? (
        <p className="mt-3 text-soft">We couldn't load your notifications.</p>
      ) : notifications.length === 0 ? (
        <p className="mt-3 text-soft">
          Nothing new. You'll see quotations and replies here.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-line max-h-[65vh] overflow-y-auto">
          {notifications.map((item) => (
            <li key={item.id} className="py-3 flex items-center gap-3">
              <Avatar src={item.senderPfp} name={item.senderName} />
              <div className="flex-1 min-w-0">
                <p>
                  <span className="font-semibold">{item.senderName}</span>{" "}
                  {item.message}
                </p>
                <p className="text-sm text-soft">{timeAgo(item.sentAt)}</p>
              </div>
              <button
                type="button"
                aria-label={`Delete notification from ${item.senderName}`}
                onClick={() => remove(item.id)}
                className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center text-soft hover:bg-red-50 hover:text-red-700"
              >
                <FaTrash aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default NotificationsSection;
