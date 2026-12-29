import { createContext } from "react";

export type NavVisibilityContextValue = {
  enabled: boolean;

  /** Whether the nav  is visible or not */
  visible: boolean;

  /** Control the visibility of nav */
  setVisible: (action: boolean) => void;
};

const NavVisibilityContext = createContext<NavVisibilityContextValue | null>(
  null
);

export default NavVisibilityContext;
