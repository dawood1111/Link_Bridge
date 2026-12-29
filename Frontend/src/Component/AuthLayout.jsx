import { Link, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import photo from "../Images/site.webp";
import { primaryButton, quietButton } from "./ui";

const googleUrl = "http://localhost:5194/api/Google/login-google";

// Shared by the sign-in and sign-up pages.
export function AuthLayout({ title, onSubmit, children }) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2">
      <img
        src={photo}
        alt=""
        className="hidden lg:block w-[calc(100%-1.5rem)] h-[calc(100vh-3rem)] sticky top-6 my-6 ml-6 object-cover rounded-2xl"
      />
      <main className="flex justify-center items-center px-5 py-10">
        <form
          onSubmit={onSubmit}
          noValidate
          className="w-full max-w-md grid gap-5 text-base"
        >
          <Link to="/" className="text-xl font-semibold">
            LinkBridge
          </Link>
          <h1 className="text-4xl font-medium tracking-[-0.03em]">{title}</h1>
          <button
            type="button"
            onClick={() => {
              if (import.meta.env.VITE_DEMO) navigate("/MainPage/HomePage");
              else window.location.href = googleUrl;
            }}
            className={quietButton}
          >
            <FaGoogle /> Continue with Google
          </button>
          <p className="flex items-center gap-4 text-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
            or
          </p>
          {children}
        </form>
      </main>
    </div>
  );
}

export function SubmitButton({ busy, children }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className={primaryButton}
    >
      {children}
    </button>
  );
}
