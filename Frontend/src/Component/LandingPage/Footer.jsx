import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#060f24] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-wrap gap-6 items-center justify-between">
        <div>
          <p className="text-xl font-bold m-0!">LinkBridge</p>
          <p className="text-white/75 m-0!">
            For construction and IT projects. © {new Date().getFullYear()}
          </p>
        </div>
        <nav aria-label="Footer" className="flex! flex-wrap gap-x-7">
          <a href="#solutions" className="text-white! hover:underline py-2">
            What you get
          </a>
          <a href="#how-it-works" className="text-white! hover:underline py-2">
            How it works
          </a>
          <Link to="/SignIn" className="text-white! hover:underline py-2">
            Sign in
          </Link>
          <Link to="/SignUp" className="text-white! hover:underline py-2">
            Create an account
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
