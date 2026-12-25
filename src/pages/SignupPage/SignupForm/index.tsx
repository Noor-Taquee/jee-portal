import "./style.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EyeIcon, EyeClosedIcon, DiscreteLoaderIcon } from "@icons";
import { useUser } from "@hooks/useUser";
import InputArea from "@components/InputArea";

const MIN_USERNAME_LENGTH = 2;
const MAX_USERNAME_LENGTH = 16;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 30;

export default function SignupForm() {
  const { login } = useUser();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");

  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  function handleRegister(e: React.SubmitEvent) {
    e.preventDefault();

    setLoading(true);

    const cleanName = name.trim();
    if (cleanName.length < 1) {
      setNameError("Please enter you name");
      setLoading(false);
      return;
    }

    const cleanUsername = username.trim();
    if (cleanUsername.length < MIN_USERNAME_LENGTH) {
      setUsernameError(
        `Username is too short (minimum ${MIN_USERNAME_LENGTH} characters).`
      );
      setLoading(false);
      return;
    } else if (cleanUsername.length > MAX_USERNAME_LENGTH) {
      setUsernameError(
        `Username is too long (maximum ${MAX_USERNAME_LENGTH} characters).`
      );
      setLoading(false);
      return;
    }

    const cleanPassword = password.trim();
    if (cleanPassword.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters long`
      );
      setLoading(false);
      return;
    }

    fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: cleanName,
        username: cleanUsername,
        password: cleanPassword,
      }),
    })
      .then(async (response) => {
        const data: {
          success?: boolean;
          token?: string;
          user?: {
            name: string;
            role: "student" | "maintainer" | "admin";
          };
          error?: string;
        } = await response.json();

        if (!response.ok || !data.success || !data.token || !data.user) {
          throw new Error(data.error ?? "Unable to register");
        }

        login(
          {
            username: cleanUsername,
            name: data.user.name,
            role: data.user.role,
          },
          data.token
        );
        navigate("/");
      })
      .catch((error: unknown) => {
        if (
          error instanceof Error &&
          error.message === "Username is already taken"
        ) {
          setUsernameError(error.message);
        } else {
          setUsernameError("Unable to register. Please try again.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <form
      className="form-body"
      id="signup-form"
      onSubmit={handleRegister}
    >
      <h1>Create your account</h1>

      <p>
        Already have an account? <Link to={"/login"}>Log in</Link>
      </p>

      <InputArea
        label="Full name"
        error={nameError}
      >
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="John Doe"
          onChange={(val) => {
            setName(val.target.value);
            if (nameError) setNameError("");
          }}
          required={true}
          readOnly={loading}
        />
      </InputArea>

      <InputArea
        label="Username"
        error={usernameError}
      >
        <input
          type="text"
          name="username"
          autoComplete="off"
          placeholder="john_doe"
          value={username}
          onChange={(val) => {
            const value = val.target.value.trim();

            setUsername(value);
            if (usernameError) setUsernameError("");
          }}
          minLength={MIN_USERNAME_LENGTH}
          maxLength={MAX_USERNAME_LENGTH}
          required={true}
          readOnly={loading}
        />
        <span className="icon-holder">
          <span id="username-length">
            {username.length}/{MAX_USERNAME_LENGTH}
          </span>
        </span>
      </InputArea>

      <InputArea
        label="Create Password"
        error={passwordError}
      >
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          value={password}
          autoComplete="new-password"
          placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
          onChange={(val) => {
            setPassword(val.target.value);
            if (passwordError) setPasswordError("");
          }}
          minLength={MIN_PASSWORD_LENGTH}
          maxLength={MAX_PASSWORD_LENGTH}
          required={true}
          readOnly={loading}
        />
        <button
          type="button"
          className="in-input-btn"
          onClick={() => {
            setShowPassword((p) => !p);
          }}
        >
          {showPassword ? <EyeIcon /> : <EyeClosedIcon />}
        </button>
      </InputArea>

      <button
        type="submit"
        className="cta cta-1 fill signup-btn"
        disabled={loading}
      >
        {loading ? (
          <DiscreteLoaderIcon className="spin" />
        ) : (
          <span>Create account</span>
        )}
      </button>

      <small>
        By continuing, you agree to our {""}
        <a href="/legal/terms-of-service">Terms of Service</a> and {""}
        <a href="/legal/privacy-policy">Privacy Policy</a>.
      </small>
    </form>
  );
}
