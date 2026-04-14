import type { RouteObject } from "react-router-dom"

import ErrorPage from "../pages/error"
import { MainPageContextProvider } from "../contexts/page_contexts/main/main_page_context"
import MainLayout from "../layouts/main_layout"
import HomePage from "../pages/home"
const mainNavigation: RouteObject[] = [
  {
    path: "/",
    element: (
      <MainLayout
        bgColor="secondary"
        ContextProvider={MainPageContextProvider}
      >
        <HomePage />
      </MainLayout>
    ),
    errorElement: <ErrorPage />
  },

]
export default mainNavigation