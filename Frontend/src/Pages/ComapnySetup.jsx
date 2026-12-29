import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Alert, Field, primaryButton } from "../Component/ui";
import { FetchData } from "../Redux/Slices/CompanySetupSlice";

// The values are the ones already saved in the database.
const solutions = [
  { value: "Construction", label: "Construction" },
  { value: "ITsolution", label: "IT solutions" },
  { value: "Programing", label: "Programming" },
];

export function CompanySetup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState({
    companyName: "",
    solutionType: "",
    companyDescription: "",
    contactNumber: "",
    address: "",
    startedAt: "",
    companySize: "",
    companyLogo: null,
  });

  const field = (name) => ({
    name,
    required: true,
    value: form[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setFailed(false);
    const result = await dispatch(FetchData(form));
    if (FetchData.fulfilled.match(result)) navigate("/MainPage/HomePage");
    else setFailed(true);
    setBusy(false);
  };

  return (
    <main className="min-h-screen bg-mist flex justify-center sm:p-8">
      <form
        onSubmit={submit}
        className="self-center w-full max-w-2xl p-5 sm:p-9 bg-white sm:rounded-xl grid sm:grid-cols-2 gap-5"
      >
        <div className="sm:col-span-2">
          <h1 className="text-3xl">Set up your company</h1>
          <p className="mt-2 text-soft">
            Clients see this profile when they search for companies.
          </p>
        </div>
        <Field {...field("companyName")} label="Company name" />
        <Field {...field("solutionType")} as="select" label="Type of work">
          <option value="">Choose a type</option>
          {solutions.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Field>
        <div className="sm:col-span-2">
          <Field {...field("companyDescription")} as="textarea" label="What does your company do?" />
        </div>
        <Field {...field("contactNumber")} type="tel" label="Phone number" />
        <Field {...field("companySize")} type="number" min="1" label="Number of employees" />
        <Field {...field("address")} label="Address" />
        <Field {...field("startedAt")} type="date" label="Founded on" />
        <div className="sm:col-span-2">
          <label htmlFor="logo" className="block mb-1 font-medium">
            Logo
          </label>
          <input
            id="logo"
            type="file"
            accept="image/*"
            required
            onChange={(event) => setForm({ ...form, companyLogo: event.target.files[0] })}
            className="w-full p-2 border border-[#8496a9] rounded-lg file:mr-3 file:px-4 file:py-2 file:rounded-md file:bg-mist file:font-medium"
          />
        </div>
        {failed && (
          <div className="sm:col-span-2">
            <Alert>We couldn't save your company. Try again.</Alert>
          </div>
        )}
        <button type="submit" disabled={busy} className={`${primaryButton} sm:col-span-2`}>
          {busy ? "Saving…" : "Save company"}
        </button>
      </form>
    </main>
  );
}
export default CompanySetup;
