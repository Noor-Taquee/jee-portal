import { PanelLeftCloseIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";

export default function CloseButton() {
  const { setVisible } = useNavVisibility();

  return (
    <button
      type="button"
      name="hide-navigation"
      aria-label="Hide navigation"
      className="toggle-button"
      title="Hide navigation"
      onClick={() => setVisible(false)}
    >
      <PanelLeftCloseIcon />
    </button>
  );
}
