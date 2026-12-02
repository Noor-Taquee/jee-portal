import type { PropsWithChildren } from "react";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SettingsProvider from "../context/SettingsContext/SettingsProvider";
import UserProvider from "../context/UserContext/Provider";

const AppProvider = ({ children }: PropsWithChildren) => {
  return (
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/u, "") || "/"}
    >
      <HelmetProvider>
        <SettingsProvider>
          <UserProvider>{children}</UserProvider>
        </SettingsProvider>
      </HelmetProvider>
    </BrowserRouter>
  );
};

export default AppProvider;
