import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 py-10 flex flex-wrap gap-6 items-center justify-between">
        <div>
          <p className="text-xl font-semibold">LinkBridge</p>
          <p className="text-soft">
            For construction and IT projects. © {new Date().getFullYear()}
          </p>
        </div>
        <nav aria-label="Footer" className="flex! flex-wrap gap-x-7">
          <a href="#solutions" className="hover:text-brand py-2">
            What you get
          </a>
          <a href="#how-it-works" className="hover:text-brand py-2">
            How it works
          </a>
          <Link to="/SignIn" className="hover:text-brand py-2">
            Sign in
          </Link>
          <Link to="/SignUp" className="hover:text-brand py-2">
            Create an account
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
