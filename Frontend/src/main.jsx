import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import SignUp from "./Pages/SignUp.jsx";
import SignIn from "./Pages/SignIn.jsx";
import MainPage from "./Pages/MainPage.jsx";
import ErrorPage from "./ErrorPage.jsx";
import { Link, Route, Router } from "react-router-dom";
import {
  createBrowserRouter,
  createMemoryRouter,
  RouterProvider,
} from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Redux/Store.jsx";
import LandingPage from "./Pages/LandingPage.jsx";
import { CompanySetup } from "./Pages/ComapnySetup.jsx";
import { HomePages } from "./Pages/HomePages.jsx";
import Projects from "./Pages/ProjectSection.jsx";
import { QuotationPage } from "../src/Component/HomePage/QuotationForm.jsx";
import { TestPage } from "./Pages/TestPage.jsx";
import NotificationSection from "./Component/HomePage/NotificationsSection.jsx";
import { GoogleRegisterPage } from "./Pages/GoogleRegister.jsx";

// The demo has no server for its pages, so it keeps the current page in memory.
const demo = Boolean(import.meta.env.VITE_DEMO);
const createRouter = demo ? createMemoryRouter : createBrowserRouter;

const router = createRouter([
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/MainPage",
    element: <MainPage />,
    children: [
      {
        path: "Projects",
        element: <Projects />,
      },
      {
        path: "HomePage",
        element: <HomePages />,
      },
      {
        path: "Notifications",
        element: <NotificationSection heading="h1" />,
      },
    ],
  },
  {
    path: "/SignIn",
    element: <SignIn />,
  },
  {
    path: "/SignUp",
    element: <SignUp />,
  },
  {
    path: "/CompanySetup",
    element: <CompanySetup />,
  },
  {
    path: "/QuotationPage",
    element: <QuotationPage />,
  },
  {
    path: "/TestPage",
    element: <TestPage />,
  },
  {
    path: "/GoogleRegister",
    element: <GoogleRegisterPage />,
  },
]);

if (demo) await import("./demo/api.js");
const DemoBar = demo ? (await import("./demo/DemoBar.jsx")).DemoBar : null;

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    {DemoBar && <DemoBar router={router} />}
    <RouterProvider router={router} />
  </Provider>,
);
