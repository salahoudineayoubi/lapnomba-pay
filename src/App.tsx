import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
//import { ApolloProvider } from "@apollo/client";
// import client from "./api/clients";

import { AppContextProvider } from "./contexts/app_context";
import UnauthorizedPage from "@pages/unauthorized";

// import "react-toastify/dist/ReactToastify.css";

import theme from "./constants/theme";
import router from "./navigations/router";

export default function App() {
  return (
    // <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContextProvider>
          <UnauthorizedPage />
          <RouterProvider router={router} />
        </AppContextProvider>
        <ToastContainer />
      </ThemeProvider>
  );
}