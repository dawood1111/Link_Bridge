import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { FetchData } from "../Redux/Slices/SignInSlice.jsx";
import { SignInSchema } from "../Schema/Schema.js";
import { AuthLayout, SubmitButton } from "../Component/AuthLayout.jsx";
import { Alert, Field } from "../Component/ui.jsx";

function SignIn() {
  const Navigate = useNavigate();
  const Dispatch = useDispatch();
  const { isloading } = useSelector((state) => state.user2);
  const [failed, setFailed] = useState(false);

  async function onSubmit(values) {
    setFailed(false);
    const result = await Dispatch(FetchData(values));
    if (FetchData.fulfilled.match(result)) {
      Navigate("/MainPage/HomePage");
    } else {
      setFailed(true);
    }
  }

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: SignInSchema,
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
    <AuthLayout title="Sign in" onSubmit={handleSubmit}>
      <Field {...field("email")} label="Email" type="email" autoComplete="email" />
      <Field
        {...field("password")}
        label="Password"
        type="password"
        autoComplete="current-password"
      />
      {failed && (
        <Alert>
          We couldn't sign you in. Check your email and password.
        </Alert>
      )}
      <SubmitButton busy={isloading}>
        {isloading ? "Signing in…" : "Sign in"}
      </SubmitButton>
      <p>
        New here?{" "}
        <Link to="/SignUp" className="text-brand underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignIn;
