import { LockIcon } from "@icons";

interface PasswordInputProps {
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
}

export default function PaswwordInput({
  password,
  setPassword,
}: PasswordInputProps) {
  function onChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    setPassword(e.target.value);
  }

  return (
    <div
      id="password"
      className="input-div"
    >
      <span className="icon-holder leading">
        <LockIcon />
      </span>
      <input
        type="text"
        name="password"
        id="password"
        autoComplete="off"
        value={password}
        placeholder={"01/01/2001"}
        onChange={onChange}
      />
    </div>
  );
}
