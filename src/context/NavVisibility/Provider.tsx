import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { matchPath, useLocation } from "react-router-dom";
import { NavVisibilityContext } from "@context/NavVisibility";

/** Routes that should not display the navigation bar */
const NonNavRoutes = ["/settings/*", "/legal/*"] as const;

const isPortrait = () => window.innerHeight >= window.innerWidth;

const shouldShow = (pathname: string) => {
  return !NonNavRoutes.some((pattern) => {
    return matchPath({ path: pattern, end: true }, pathname);
  });
};

export default function NavVisibilityProvider({ children }: PropsWithChildren) {
  const location = useLocation();
  const [enabled, setEnabled] = useState(shouldShow(location.pathname));
  const [visible, setVisible] = useState(enabled && !isPortrait());

  useEffect(() => {
    if (shouldShow(location.pathname)) {
      // oxlint-disable-next-line react/set-state-in-effect
      setEnabled(true);
    } else {
      setEnabled(false);
      setVisible(false);
    }
  }, [location.pathname]);

  const toggleNav = useCallback(
    (action: boolean) => {
      if (action && enabled) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    },
    [enabled]
  );

  const value = useMemo(
    () => ({ enabled, visible, setVisible: toggleNav }),
    [enabled, visible, toggleNav]
  );

  return (
    <NavVisibilityContext.Provider value={value}>
      {children}
    </NavVisibilityContext.Provider>
  );
}
