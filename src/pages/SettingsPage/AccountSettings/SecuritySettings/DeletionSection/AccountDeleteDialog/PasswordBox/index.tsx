import "./style.css";

interface Props {
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<Props["password"]>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const PasswordBox = ({ password, setPassword, setError }: Props) => {
  return (
    <div id="deletion-pass-container">
      <label>Enter your account password:</label>
      <input
        name="username"
        type="text"
        autoComplete="off"
        value={password}
        onChange={(e) => {
          setError(null);
          const value = e.target.value;
          setPassword(value ?? "");
        }}
      />
    </div>
  );
}

export default PasswordBox;
