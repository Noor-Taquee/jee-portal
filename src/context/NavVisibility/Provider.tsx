import { useState, type PropsWithChildren } from "react";
import NavVisibilityContext from "./context";

const isMobile = () => window.innerHeight >= window.innerWidth;

export default function NavVisibilityProvider({ children }: PropsWithChildren) {
  const [visible, setVisible] = useState(!isMobile());

  return (
    <NavVisibilityContext.Provider value={{ visible, setVisible }}>
      {children}
    </NavVisibilityContext.Provider>
  );
}
