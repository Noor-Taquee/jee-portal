import "./style.css";

import { PanelLeftIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";

const ShowNavButton = () => {
  const { enabled, visible, setVisible } = useNavVisibility();

  if (!enabled) return null;

  return (
    <button
      type="button"
      className="show-nav-button"
      aria-label="Show navigation"
      title="Show navigation"
      onClick={() => setVisible(false)}
      disabled={visible}
    >
      <PanelLeftIcon />
    </button>
  );
};

export default ShowNavButton;
