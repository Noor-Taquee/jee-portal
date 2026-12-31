import "./style.css";

import { PanelLeftIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";
import { Tooltip, tooltipParent } from "@components/Tooltip";

const ShowNavButton = () => {
  const { enabled, visible, setVisible } = useNavVisibility();

  if (!enabled) return null;

  return (
    <>
      <button
        {...tooltipParent("show-nav")}
        type="button"
        className="show-nav-button"
        aria-label="Show navigation"
        onClick={() => setVisible(true)}
        disabled={visible}
      >
        <PanelLeftIcon />
      </button>
      <Tooltip
        id="show-nav"
        label="Show navigation"
      />
    </>
  );
};

export default ShowNavButton;
