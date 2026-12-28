import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CloseModal } from "../Redux/Slices/ModalSlice";
import { primaryButton, quietButton } from "./ui";

export function ConfirmModal({ modalName, Title, Message, OnConfirm }) {
  const { Item } = useSelector((state) => state.modal);
  const dispatch = useDispatch();
  const dialog = useRef(null);
  const open = Item === modalName;

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      onClose={() => dispatch(CloseModal())}
      aria-labelledby="confirm-title"
      className="m-auto w-[min(26rem,calc(100%-2rem))] p-6 rounded-xl bg-white text-ink"
    >
      <h2 id="confirm-title" className="text-xl">
        {Title}
      </h2>
      <p className="mt-2 text-soft">{Message}</p>
      <div className="flex gap-3 justify-end mt-6">
        <button
          type="button"
          onClick={() => dispatch(CloseModal())}
          className={quietButton}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            OnConfirm();
            dispatch(CloseModal());
          }}
          className={primaryButton}
        >
          {Title}
        </button>
      </div>
    </dialog>
  );
}
export default ConfirmModal;
