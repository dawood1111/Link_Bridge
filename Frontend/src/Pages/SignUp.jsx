import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import { FetchData } from "../Redux/Slices/UserSlice.jsx";
import { SignUpSchema } from "../Schema/Schema.js";
import { AuthLayout, Field, SubmitButton } from "../Component/AuthLayout.jsx";

const roles = [
  { value: "User", label: "I need work done" },
  { value: "Company", label: "I'm a company" },
];

function SignUp() {
  const Navigate = useNavigate();
  const Dispatch = useDispatch();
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
      role: "User",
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
      <fieldset className="grid grid-cols-2 gap-3 m-0! p-0! border-0!">
        <legend className="mb-1 font-medium">What brings you here?</legend>
        {roles.map(({ value, label }) => (
          <label
            key={value}
            className="min-h-12 px-3 flex items-center gap-2 border border-slate-400 rounded-sm cursor-pointer has-checked:border-[#0c2b78] has-checked:bg-blue-50"
          >
            <input
              type="radio"
              name="role"
              value={value}
              checked={values.role === value}
              onChange={handleChange}
              className="accent-[#0c2b78]"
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
        <p role="alert" className="text-red-700 m-0!">
          We couldn't create your account. This email may already be in use.
        </p>
      )}
      <SubmitButton busy={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </SubmitButton>
      <p>
        Already have an account?{" "}
        <Link to="/SignIn" className="text-[#0c2b78]! underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignUp;
