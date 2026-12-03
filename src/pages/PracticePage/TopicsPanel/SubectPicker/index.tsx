import "./style.css";

interface Props {
  filter: "all" | "Physics" | "Chemistry" | "Mathematics";
  setFilter: React.Dispatch<React.SetStateAction<Props["filter"]>>;
}

const SubjectPicker = ({ filter, setFilter }: Props) => {
  return (
    <nav
      id="subject-picker"
      role="menu"
    >
      <button
        name="Mathematics-topics"
        aria-label="Mathematics"
        role="menuitemcheckbox"
        aria-checked={filter === "Mathematics" ? "true" : "false"}
        className={`${filter === "Mathematics" && "active"}`}
        onClick={() => {
          setFilter("Mathematics");
        }}
      >
        <span>Mathematics</span>
      </button>
      <button
        name="physics-topics"
        aria-label="Physics"
        role="menuitemcheckbox"
        aria-checked={filter === "Physics" ? "true" : "false"}
        className={`${filter === "Physics" && "active"}`}
        onClick={() => {
          setFilter("Physics");
        }}
      >
        <span>Physics</span>
      </button>
      <button
        name="chemistry-topics"
        aria-label="Chemistry"
        role="menuitemcheckbox"
        aria-checked={filter === "Chemistry" ? "true" : "false"}
        className={`${filter === "Chemistry" && "active"}`}
        onClick={() => {
          setFilter("Chemistry");
        }}
      >
        <span>Chemistry</span>
      </button>
    </nav>
  );
};

export default SubjectPicker;
