import { Link } from "react-router-dom";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "#compare", label: "Compare quotations" },
      { href: "#work", label: "Types of work" },
      { href: "#how-it-works", label: "How it works" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/SignIn", label: "Sign in" },
      { to: "/SignUp", label: "Post a project" },
      { to: "/SignUp?role=Company", label: "Join as a company" },
    ],
  },
];

function Footer() {
  const link = "inline-block py-1.5 text-white/85 hover:text-white hover:underline";
  return (
    <footer className="bg-[#0B2356] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 pt-16 pb-10 grid sm:grid-cols-[2fr_1fr_1fr] gap-10">
        <div>
          <p className="text-5xl sm:text-6xl font-medium tracking-[-0.05em]">
            LinkBridge
          </p>
          <p className="mt-4 text-white/85">
            For construction and IT projects. © {new Date().getFullYear()}
          </p>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <p className="font-semibold mb-2">{title}</p>
            <ul>
              {links.map(({ href, to, label }) => (
                <li key={label}>
                  {to ? (
                    <Link to={to} className={link}>
                      {label}
                    </Link>
                  ) : (
                    <a href={href} className={link}>
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
