// Shared styles and small parts, so every page looks the same.
const button =
  "inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-lg font-medium text-center transition-colors disabled:opacity-50 disabled:cursor-wait";
export const primaryButton = `${button} bg-brand text-white hover:bg-brand-dark hover:text-white`;
export const quietButton = `${button} bg-mist text-ink hover:bg-line hover:text-ink`;

export function Field({ label, error, as: Input = "input", children, ...input }) {
  const id = `field-${input.name}`;
  return (
    <div>
      <label htmlFor={id} className="block mb-1 font-medium">
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full min-h-12 px-3 border rounded-lg bg-white ${Input === "textarea" ? "py-2 h-28" : ""} ${error ? "border-red-600" : "border-[#8496a9]"}`}
        {...input}
      >
        {children}
      </Input>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Alert({ children }) {
  return (
    <p role="alert" className="p-4 rounded-lg bg-red-50 text-red-800">
      {children}
    </p>
  );
}

// A company logo or a person's first letter.
export function Avatar({ src, name }) {
  return src ? (
    <img src={src} alt="" className="w-11 h-11 rounded-full object-cover bg-mist shrink-0" />
  ) : (
    <span
      aria-hidden="true"
      className="w-11 h-11 shrink-0 rounded-full bg-[#D9E6FF] text-brand-dark font-semibold flex items-center justify-center"
    >
      {name?.[0]?.toUpperCase() || "?"}
    </span>
  );
}
