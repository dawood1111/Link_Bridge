import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FaBell, FaHome, FaRegFolderOpen, FaSignOutAlt } from "react-icons/fa";
import { CompanySearch } from "../Component/CompanySection/CompanySearch";
import { Avatar } from "../Component/ui";
import { ClearInfo } from "../Redux/Slices/SignInSlice";
import { clearSignUp } from "../Redux/Slices/UserSlice";
import { UserData } from "../Redux/Slices/LogedUserSlice";

const pages = [
  { to: "/MainPage/HomePage", label: "Find projects", icon: FaHome },
  { to: "/MainPage/Projects", label: "My projects", icon: FaRegFolderOpen },
  { to: "/MainPage/Notifications", label: "Notifications", icon: FaBell },
];

function MainPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.logedUser.UserData);
  const [signOutFailed, setSignOutFailed] = useState(false);

  useEffect(() => {
    dispatch(UserData());
  }, [dispatch]);

  const signOut = async () => {
    try {
      const response = await fetch("http://localhost:5194/api/User/LogOut", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Logout failed");
      dispatch(ClearInfo());
      dispatch(clearSignUp());
      if (import.meta.env.VITE_DEMO) navigate("/");
      else window.location.replace("/SignIn");
    } catch (error) {
      console.error(error);
      setSignOutFailed(true);
    }
  };

  return (
    <div className="min-h-screen bg-mist max-md:pb-20">
      <header className="sticky top-0 z-30 bg-white border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 h-18 flex items-center gap-4 lg:gap-8">
          <Link to="/MainPage/HomePage" className="font-semibold text-xl">
            LinkBridge
          </Link>
          <nav
            aria-label="Main"
            className="flex! gap-1 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:justify-around max-md:bg-white max-md:border-t max-md:border-line max-md:p-1.5"
          >
            {pages.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex max-md:flex-col items-center max-md:gap-1 max-md:text-xs px-4 py-2 rounded-lg font-medium ${isActive ? "bg-[#EAF1FF] text-brand-dark" : "text-soft hover:bg-mist hover:text-ink"}`
                }
              >
                <Icon aria-hidden="true" className="md:hidden text-lg" />
                {label}
              </NavLink>
            ))}
          </nav>
          <CompanySearch />
          <span className="max-sm:hidden" title={user?.userName}>
            <Avatar name={user?.userName} />
          </span>
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out"
            title="Sign out"
            className="w-11 h-11 -ml-2 shrink-0 rounded-lg flex items-center justify-center text-soft hover:bg-mist hover:text-ink"
          >
            <FaSignOutAlt aria-hidden="true" />
          </button>
        </div>
        {signOutFailed && (
          <p role="alert" className="bg-red-50 text-red-800 text-center py-2">
            We couldn't sign you out. Try again.
          </p>
        )}
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
export default MainPage;
