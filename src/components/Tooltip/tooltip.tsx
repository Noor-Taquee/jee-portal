import "./style.css";

import { getAnchorName, getPopoverId } from "./parent";

interface Props {
  label: string;
  keys?: React.ReactNode[];
  id: string;
}

const Tooltip = ({ label, id, keys }: Props) => {
  return (
    <div
      popover="hint"
      id={getPopoverId(id)}
      className="tooltip"
      style={{
        positionAnchor: getAnchorName(id),
      }}
    >
      <span>{label}</span>
      {keys && (
        <div className="kbd-holder">
          {keys.map((item, i) => (
            <kbd key={`${getPopoverId(id)}-${i}`}>{item}</kbd>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
