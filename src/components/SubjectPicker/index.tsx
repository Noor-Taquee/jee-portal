import "./style.css";

interface Props {
  filter: string;
  setFilter: (filter: string) => any;
}

const SubjectPicker = ({ filter, setFilter }: Props) => {
  return (
    <nav
      id="subject-picker"
      role="menu"
    >
      <button
        name="physics"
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
        name="chemistry"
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
      <button
        name="mathematics"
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
    </nav>
  );
};

export default SubjectPicker;
