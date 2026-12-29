import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import { GetData as FetchFeed } from "../../Redux/Slices/FeedSlice";
import { Alert, Avatar, primaryButton } from "../ui";
import { formatBudget, formatDate, imageUrl, statuses, timeAgo } from "../../utils/format";

export function Status({ value }) {
  const status = statuses[value];
  if (!status) return null;
  return (
    <span className={`px-3 py-1 rounded-md text-sm font-medium ${status.style}`}>
      {status.label}
    </span>
  );
}

function Project({ item, onOpenPhotos }) {
  const navigate = useNavigate();
  const photos = item.images ?? [];

  return (
    <article className="bg-white rounded-xl overflow-hidden sm:grid sm:grid-cols-[17rem_minmax(0,1fr)]">
      {photos.length > 0 ? (
        <button
          type="button"
          onClick={() => onOpenPhotos(item)}
          aria-label={`Open ${photos.length} ${photos.length === 1 ? "photo" : "photos"} of ${item.projectTitle}`}
          className="relative block w-full h-52 sm:h-full -outline-offset-4"
        >
          <img
            src={imageUrl(photos[0].image)}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          {photos.length > 1 && (
            <span className="absolute left-3 bottom-3 px-3 py-1 rounded-md bg-ink text-white text-sm">
              {photos.length} photos
            </span>
          )}
        </button>
      ) : (
        <div className="hidden sm:flex items-center justify-center bg-line text-soft">
          No photos
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-soft">
            {item.projectCategory}, {item.projectLocation}
          </p>
          <Status value={item.projectStatus} />
        </div>
        <h2 className="mt-1 text-2xl">{item.projectTitle}</h2>
        <p className="mt-2 text-soft max-w-prose">{item.projectDescription}</p>
        <dl className="flex flex-wrap gap-x-10 gap-y-3 mt-5">
          <div>
            <dt className="text-sm text-soft">Budget</dt>
            <dd className="font-semibold">{formatBudget(item)}</dd>
          </div>
          <div>
            <dt className="text-sm text-soft">Dates</dt>
            <dd>
              {formatDate(item.startDate)} to {formatDate(item.endDate)}
            </dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
          <div className="flex items-center gap-3">
            <Avatar name={item.user?.userName} />
            <div>
              <p className="font-medium">{item.user?.userName}</p>
              <p className="text-sm text-soft">Posted {timeAgo(item.postDate)}</p>
            </div>
          </div>
          <button
            type="button"
            className={primaryButton}
            onClick={() => navigate("/QuotationPage", { state: { item } })}
          >
            Send a quotation
          </button>
        </div>
        <details className="mt-4">
          <summary className="cursor-pointer font-medium text-brand">
            Contact details
          </summary>
          <p className="mt-2 text-soft wrap-anywhere">
            {item.user?.phoneNumber}
            <br />
            {item.user?.email}
          </p>
        </details>
      </div>
    </article>
  );
}

export function Feed({ data }) {
  const dispatch = useDispatch();
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  const { isloading, rejected } = useSelector((state) => state.feed);

  useEffect(() => {
    dispatch(FetchFeed());
  }, [dispatch]);

  const openPhotos = (item) => {
    setOpen(item);
    dialog.current.showModal();
  };

  return (
    <div className="grid gap-5 mt-6">
      {rejected ? (
        <Alert>
          We couldn't load the projects. Check your connection and refresh the
          page.
        </Alert>
      ) : data.length === 0 ? (
        <p className="p-8 bg-white rounded-xl text-soft">
          {isloading ? "Loading projects…" : "There are no projects yet. Post the first one."}
        </p>
      ) : (
        data.map((item) => (
          <Project key={item.id} item={item} onOpenPhotos={openPhotos} />
        ))
      )}

      <dialog
        ref={dialog}
        aria-label="Project photos"
        className="m-auto w-[min(60rem,calc(100%-2rem))] max-w-none p-3 rounded-xl bg-white"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current.close()}
          className="w-11 h-11 ml-auto mb-2 rounded-lg flex items-center justify-center hover:bg-mist"
        >
          <FaTimes aria-hidden="true" />
        </button>
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory">
          {open?.images.map((photo) => (
            <img
              key={photo.image}
              src={imageUrl(photo.image)}
              alt={open.projectTitle}
              className="w-full shrink-0 snap-center max-h-[75vh] object-contain"
            />
          ))}
        </div>
      </dialog>
    </div>
  );
}

export default Feed;
