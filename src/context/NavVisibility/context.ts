import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export type NavVisibilityContextValue = {
  /** Whether the nav  is visible or not */
  visible: boolean;

  /** Control the visibility of nav */
  setVisible: Dispatch<SetStateAction<boolean>>;
};

const NavVisibilityContext = createContext<NavVisibilityContextValue | null>(
  null
);

export default NavVisibilityContext;
