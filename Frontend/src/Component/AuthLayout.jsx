import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import buildingImg from "../Images/aesthetic.jfif";

const googleUrl = "http://localhost:5194/api/Google/login-google";

// Shared by the sign-in and sign-up pages.
export function AuthLayout({ title, onSubmit, children }) {
  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2 font-[Poppins,sans-serif] text-[#060f24]">
      <div className="relative hidden lg:block bg-[#060f24]">
        <img
          src={buildingImg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#060f24] to-[#060f24]/10" />
        <p className="absolute bottom-0 p-14 max-w-xl text-4xl leading-tight font-semibold text-white text-balance">
          Construction and IT projects, matched with the right company
        </p>
      </div>
      <div className="flex justify-center items-center px-5 py-10">
        <form
          onSubmit={onSubmit}
          noValidate
          className="w-full max-w-md grid gap-5 text-base"
        >
          <Link to="/" className="text-xl font-bold text-[#0c2b78]!">
            LinkBridge
          </Link>
          <h1 className="text-3xl! font-semibold! m-0!">{title}</h1>
          <button
            type="button"
            onClick={() => (window.location.href = googleUrl)}
            className="min-h-12 flex items-center justify-center gap-3 border border-slate-400 rounded-sm font-medium hover:bg-slate-100 cursor-pointer"
          >
            <FaGoogle /> Continue with Google
          </button>
          <p className="flex items-center gap-4 text-slate-600 m-0! before:h-px before:flex-1 before:bg-slate-300 after:h-px after:flex-1 after:bg-slate-300">
            or
          </p>
          {children}
        </form>
      </div>
    </div>
  );
}

export function Field({ label, error, ...input }) {
  return (
    <div>
      <label htmlFor={input.name} className="block mb-1 font-medium">
        {label}
      </label>
      <input
        id={input.name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${input.name}-error` : undefined}
        className={`w-full min-h-12 px-3 border rounded-sm bg-white ${error ? "border-red-600" : "border-slate-400"}`}
        {...input}
      />
      {error && (
        <p id={`${input.name}-error`} className="mt-1! text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function SubmitButton({ busy, children }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="min-h-12 bg-[#0c2b78] text-white rounded-sm font-semibold hover:bg-[#060f24] disabled:opacity-60 cursor-pointer"
    >
      {children}
    </button>
  );
}
