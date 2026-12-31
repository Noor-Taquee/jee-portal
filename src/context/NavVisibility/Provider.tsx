import { useCallback, useMemo, useState, type PropsWithChildren } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { NavVisibilityContext } from "@context/NavVisibility";

/** Routes that should display the navigation bar */
const NavRoutes = [
  "/",
  "/practice/*",
  "/topic/:topic",
  "/exam/:examId/*",
  "/question/:questionId",
  "/changelog",
  "/search",
  "/user/:username",
] as const;

const isPortrait = () => window.innerHeight >= window.innerWidth;

const shouldShow = (pathname: string) =>
  NavRoutes.some((pattern) =>
    matchPath({ path: pattern, end: true }, pathname)
  );

export default function NavVisibilityProvider({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const enabled = shouldShow(pathname);

  const [visible, setVisible] = useState(() => !isPortrait());

  const toggleNav = useCallback(
    (action: boolean) => {
      setVisible(action && enabled);
    },
    [enabled]
  );

  const value = useMemo(
    () => ({ enabled, visible: enabled && visible, setVisible: toggleNav }),
    [enabled, visible, toggleNav]
  );

  return (
    <NavVisibilityContext.Provider value={value}>
      {children}
    </NavVisibilityContext.Provider>
  );
}
