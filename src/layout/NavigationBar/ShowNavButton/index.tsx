import "./style.css";

import { PanelLeftIcon } from "@icons";
import { useNavVisibility } from "@context/NavVisibility";

const ShowNavButton = () => {
  const { visible, setVisible } = useNavVisibility();

  return (
    <button
      type="button"
      className="show-nav-button"
      aria-label="Show navigation"
      title="Show navigation"
      onClick={() => setVisible((p) => !p)}
      disabled={visible}
    >
      <PanelLeftIcon />
    </button>
  );
}


export default ShowNavButton;
