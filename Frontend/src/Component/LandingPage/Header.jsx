import { Link } from "react-router-dom";

function Header() {
  const linkStyle = "text-white! hover:underline underline-offset-4 py-2";

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <Link to="/" className="font-bold text-2xl text-white!">
          LinkBridge
        </Link>
        <nav aria-label="Main" className="flex! items-center gap-7">
          <a href="#solutions" className={`${linkStyle} hidden md:block`}>
            What you get
          </a>
          <a href="#how-it-works" className={`${linkStyle} hidden md:block`}>
            How it works
          </a>
          <Link to="/SignIn" className={linkStyle}>
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
