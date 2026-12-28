import { Link } from "react-router-dom";
import { primaryButton } from "../ui";

function Header() {
  const link = "py-2 hover:text-brand";
  return (
    <header className="mx-auto max-w-7xl px-5 sm:px-10 h-20 flex items-center justify-between gap-6">
      <Link to="/" className="font-semibold text-xl">
        LinkBridge
      </Link>
      <nav aria-label="Main" className="flex! items-center gap-5 sm:gap-8">
        <a href="#compare" className={`${link} hidden md:block`}>
          Compare quotations
        </a>
        <a href="#how-it-works" className={`${link} hidden md:block`}>
          How it works
        </a>
        <Link to="/SignIn" className={link}>
          Sign in
        </Link>
        <Link to="/SignUp" className={primaryButton}>
          Post a project
        </Link>
      </nav>
    </header>
  );
}

export default Header;
