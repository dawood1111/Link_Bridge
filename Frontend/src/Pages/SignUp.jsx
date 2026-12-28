import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import { FetchData } from "../Redux/Slices/UserSlice.jsx";
import { SignUpSchema } from "../Schema/Schema.js";
import { AuthLayout, SubmitButton } from "../Component/AuthLayout.jsx";
import { Alert, Field } from "../Component/ui.jsx";

const roles = [
  { value: "User", label: "I need work done" },
  { value: "Company", label: "I'm a company" },
];

function SignUp() {
  const Navigate = useNavigate();
  const Dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [failed, setFailed] = useState(false);

  async function onSubmit(values) {
    setFailed(false);
    const result = await Dispatch(FetchData(values));
    if (FetchData.fulfilled.match(result)) {
      Navigate(
        values.role === "Company" ? "/CompanySetUp" : "/MainPage/HomePage",
      );
    } else {
      setFailed(true);
    }
  }

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phoneNumber: "",
      role: searchParams.get("role") === "Company" ? "Company" : "User",
    },
    validationSchema: SignUpSchema,
    onSubmit,
  });

  const field = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] && errors[name],
  });

  return (
    <AuthLayout title="Create an account" onSubmit={handleSubmit}>
      <fieldset className="grid grid-cols-2 gap-3 p-0 border-0">
        <legend className="mb-1 font-medium">What brings you here?</legend>
        {roles.map(({ value, label }) => (
          <label
            key={value}
            className="min-h-12 px-3 flex items-center gap-2 border border-[#8496a9] rounded-lg cursor-pointer has-checked:border-brand has-checked:bg-[#EEF4FF]"
          >
            <input
              type="radio"
              name="role"
              value={value}
              checked={values.role === value}
              onChange={handleChange}
              className="accent-brand"
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3">
        <Field {...field("firstName")} label="First name" autoComplete="given-name" />
        <Field {...field("lastName")} label="Last name" autoComplete="family-name" />
      </div>
      <Field {...field("email")} label="Email" type="email" autoComplete="email" />
      <Field {...field("phoneNumber")} label="Phone number" type="tel" autoComplete="tel" />
      <Field
        {...field("password")}
        label="Password"
        type="password"
        autoComplete="new-password"
      />
      {failed && (
        <Alert>
          We couldn't create your account. This email may already be in use.
        </Alert>
      )}
      <SubmitButton busy={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </SubmitButton>
      <p>
        Already have an account?{" "}
        <Link to="/SignIn" className="text-brand underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignUp;
