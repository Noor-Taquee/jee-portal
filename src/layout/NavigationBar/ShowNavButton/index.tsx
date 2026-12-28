import "./style.css";

import { PanelLeftIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";

interface Props {
  enabled: boolean;
}

export default function ShowNavButton({ enabled }: Props) {
  const { visible, setVisible } = useNavVisibility();

  if (!enabled || visible) return null;

  return (
    <button
      type="button"
      className="show-nav-button"
      aria-label="Show navigation"
      title="Show navigation"
      onClick={() => setVisible((p) => !p)}
    >
      <PanelLeftIcon />
    </button>
  );
}
