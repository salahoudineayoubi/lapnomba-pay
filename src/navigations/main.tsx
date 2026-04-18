import type { RouteObject } from "react-router-dom";

import ErrorPage from "../pages/error";
import { MainPageContextProvider } from "../contexts/page_contexts/main/main_page_context";
import MainLayout from "../layouts/main_layout";
import Home from "../pages/home";
import About from "../pages/about";
import Header from "@components/header";
import Footer from "@components/footer";

const mainNavigation: RouteObject[] = [
  {
    path: "/",
    element: (
      <MainLayout
        bgColor="secondary"
        HeaderComponent={Header}
        ContextProvider={MainPageContextProvider}
        FooterComponent={Footer}
      >
        <Home />
      </MainLayout>
    ),
    errorElement: <ErrorPage />,
  },
  {
    path: "/about",
    element: (
      <MainLayout
        bgColor="secondary"
        HeaderComponent={Header}
        ContextProvider={MainPageContextProvider}
        FooterComponent={Footer}
      >
        <About />
      </MainLayout>
    ),
    errorElement: <ErrorPage />,
  },
];
export default mainNavigation;
