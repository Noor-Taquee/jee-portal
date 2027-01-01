import { PanelLeftCloseIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";
import { Tooltip, tooltipParent } from "@components/Tooltip";

export default function CloseButton() {
  const { setVisible } = useNavVisibility();

  return (
    <>
      <button
        {...tooltipParent("hide-nav")}
        type="button"
        name="hide-navigation"
        aria-label="Hide navigation"
        className="toggle-button"
        onClick={() => setVisible(false)}
      >
        <PanelLeftCloseIcon />
      </button>
      <Tooltip
        id="hide-nav"
        label="Hide navigation"
      />
    </>
  );
}
