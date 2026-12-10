interface NumpadKeyProps {
  text: string;
  icon?: boolean;
  onClick: () => void;
}

const NumpadKey = ({ text, icon, onClick }: NumpadKeyProps) => {
  return (
    <button
      className="numpad-key"
      onClick={onClick}
    >
      {icon && <i className={text}></i>}
      {!icon && <span>{text}</span>}
    </button>
  );
 }

export default NumpadKey;
