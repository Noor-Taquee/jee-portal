import "./style.css";

import { DeleteIcon } from "lucide-react";
import NumpadKey from "./NumpadKey";

const struc = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
];

type NumpadSettings = {
  /**
  Stops user from entering anything.
  @default false
  */
  disable: boolean;
};

interface Props {
  selectedAnswer: string | null;
  setSelectedAnswer: React.Dispatch<
    React.SetStateAction<Props["selectedAnswer"]>
  >;
  settings?: NumpadSettings;
}

/** Numpad for Numerical type questions */
const Numpad = ({ selectedAnswer, setSelectedAnswer, settings }: Props) => {
  const disabled = settings ? settings.disable : false;

  return (
    <div
      id="numpad-container"
      aria-hidden={disabled}
      inert={disabled}
    >
      <input
        type="text"
        value={selectedAnswer || ""}
        id="numpad-input"
        readOnly={true}
        inert
      />
      <div id="numpad">
        {struc.map((row, rowNo) => {
          return row.map((key, columnNo) => (
            <button
              className="numpad-key"
              key={`numpad-${rowNo}-${columnNo}`}
              onClick={() => {
                setSelectedAnswer((p) => (p ? p + key : key));
              }}
            >
              <span>{key}</span>
            </button>
          ));
        })}
        <NumpadKey
          key={"numpad-3-0"}
          text={"."}
          onClick={() => {
            setSelectedAnswer((p) => (p ? p + "." : "."));
          }}
        />
        <NumpadKey
          key={"numpad-3-1"}
          text={"0"}
          onClick={() => {
            setSelectedAnswer((p) => (p ? p + "0" : "0"));
          }}
        />
        <button
          className="numpad-key"
          onClick={() => {
            setSelectedAnswer((p) => (p ? p.slice(0, p.length - 1) : ""));
          }}
          key={"numpad-3-2"}
        >
          <DeleteIcon />
        </button>
      </div>
    </div>
  );
};

export default Numpad;
