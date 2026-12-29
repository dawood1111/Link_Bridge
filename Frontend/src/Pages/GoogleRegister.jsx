import { useState } from "react";
import { GoogleRegister } from "../Redux/Slices/GoogleRegisterSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useSearchParams } from "react-router-dom";
import { Alert, Field, primaryButton } from "../Component/ui";
export function GoogleRegisterPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const firstName = searchParams.get("firstName");
  const lastName = searchParams.get("lastName");

  const [failed, setFailed] = useState(false);
  const Dispatch = useDispatch();
  const Navigator = useNavigate();

  const { handleChange, values, handleSubmit } = useFormik({
    initialValues: {
      phoneNumber: "",
      role: "",
      email: email || "",
      firstName: firstName || "",
      lastName: lastName || "",
    },
    onSubmit: async (values) => {
      const DispatchData = await Dispatch(GoogleRegister(values));
      if (GoogleRegister.fulfilled.match(DispatchData)) {
        Navigator(values.role === "Company" ? "/CompanySetup" : "/MainPage/HomePage");
      } else {
        setFailed(true);
      }
    },
  });

  return (
    <main className="min-h-screen bg-mist flex items-center justify-center p-5">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-7 bg-white rounded-xl grid gap-5">
        <h1 className="text-3xl">Finish your account</h1>
        <Field
          label="Phone number"
          name="phoneNumber"
          type="tel"
          value={values.phoneNumber}
          onChange={handleChange}
          required
        />
        <Field label="What brings you here?" as="select" name="role" value={values.role} onChange={handleChange} required>
          <option value="" disabled>
            Choose one
          </option>
          <option value="User">I need work done</option>
          <option value="Company">I'm a company</option>
        </Field>
        {failed && <Alert>We couldn't finish your account. Try again.</Alert>}
        <button type="submit" className={primaryButton}>
          Create account
        </button>
      </form>
    </main>
  );
}
export default GoogleRegisterPage;
