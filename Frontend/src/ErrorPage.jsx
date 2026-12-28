import { Link } from "react-router-dom";
import { primaryButton } from "./Component/ui";

function ErrorPage() {
  return (
    <main className="min-h-screen flex flex-col items-start justify-center gap-5 max-w-lg mx-auto p-5">
      <h1 className="text-4xl">This page isn't here</h1>
      <p className="text-soft">
        The address may be wrong, or something on the page stopped working.
      </p>
      <Link to="/" className={primaryButton}>
        Go to the home page
      </Link>
    </main>
  );
}
export default ErrorPage;
