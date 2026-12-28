import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import { FaTimes } from "react-icons/fa";
import { GetData as FetchFeed } from "../../Redux/Slices/FeedSlice";
import { CloseModal } from "../../Redux/Slices/ModalSlice";
import { PostData } from "../../Redux/Slices/PostSlice";
import { ProjectFormSchema } from "../../Schema/Schema";
import { statuses } from "../../utils/format";
import { Alert, Field, primaryButton, quietButton } from "../ui";

const categories = [
  "IT Solutions",
  "Programming",
  "Construction",
  "Infrastructure",
  "Interior Design",
];

export function PostForm() {
  const dispatch = useDispatch();
  const dialog = useRef(null);
  const [photos, setPhotos] = useState([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } =
    useFormik({
      initialValues: {
        projectTitle: "",
        projectLocation: "",
        projectDescription: "",
        projectSize: "",
        startDate: "",
        endDate: "",
        projectStatus: "0",
        projectCategory: "",
        minBudget: "",
        maxBudget: "",
      },
      validationSchema: ProjectFormSchema,
      onSubmit: async (values) => {
        setFailed(false);
        const result = await dispatch(PostData({ ...values, imagesList: photos }));
        if (PostData.fulfilled.match(result)) {
          dispatch(FetchFeed());
          dispatch(CloseModal());
        } else {
          setFailed(true);
        }
      },
    });

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] && errors[name],
  });

  return (
    <dialog
      ref={dialog}
      onClose={() => dispatch(CloseModal())}
      aria-labelledby="post-title"
      className="m-auto w-[min(44rem,calc(100%-2rem))] max-w-none max-h-[92vh] rounded-xl bg-white text-ink"
    >
      <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8 grid sm:grid-cols-2 gap-5">
        <h2 id="post-title" className="sm:col-span-2 text-2xl">
          Post a project
        </h2>
        <div className="sm:col-span-2">
          <Field {...field("projectTitle")} label="Title" />
        </div>
        <div className="sm:col-span-2">
          <Field
            {...field("projectDescription")}
            as="textarea"
            label="What work do you need?"
          />
        </div>
        <Field {...field("projectLocation")} label="Location" />
        <Field {...field("projectSize")} label="Size, for example 240 m²" />
        <Field {...field("projectCategory")} as="select" label="Category">
          <option value="">Choose a category</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Field>
        <Field {...field("projectStatus")} as="select" label="Status">
          {statuses.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Field>
        <Field {...field("startDate")} type="date" label="Start date" />
        <Field {...field("endDate")} type="date" label="End date" />
        <Field {...field("minBudget")} type="number" min="0" label="Lowest budget (USD)" />
        <Field {...field("maxBudget")} type="number" min="0" label="Highest budget (USD)" />
        <div className="sm:col-span-2">
          <label htmlFor="photos" className="block mb-1 font-medium">
            Photos
          </label>
          <input
            id="photos"
            type="file"
            multiple
            accept="image/*"
            onChange={(event) => {
              const files = [...event.target.files];
              setPhotos((old) => [...old, ...files]);
              event.target.value = "";
            }}
            className="w-full p-2 border border-[#8496a9] rounded-lg file:mr-3 file:px-4 file:py-2 file:rounded-md file:bg-mist file:font-medium"
          />
          {photos.length > 0 && (
            <ul className="flex flex-wrap gap-2 mt-3">
              {photos.map((file, index) => (
                <li key={index} className="flex items-center pl-3 rounded-lg bg-mist">
                  {file.name}
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => setPhotos(photos.filter((_, i) => i !== index))}
                    className="w-11 h-11 flex items-center justify-center"
                  >
                    <FaTimes aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {failed && (
          <div className="sm:col-span-2">
            <Alert>We couldn't post your project. Try again.</Alert>
          </div>
        )}
        <div className="sm:col-span-2 flex justify-end gap-3">
          <button type="button" className={quietButton} onClick={() => dispatch(CloseModal())}>
            Cancel
          </button>
          <button type="submit" disabled={isSubmitting} className={primaryButton}>
            {isSubmitting ? "Posting…" : "Post project"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default PostForm;
