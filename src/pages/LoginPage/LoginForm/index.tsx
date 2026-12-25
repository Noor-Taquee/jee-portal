import "./style.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EyeClosedIcon, EyeIcon, DiscreteLoaderIcon } from "@icons";
import { useUser } from "@hooks/useUser";
import InputArea from "@components/InputArea";

export default function LoginForm() {
  const { login } = useUser();

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  function handleRegister(e: React.SubmitEvent) {
    e.preventDefault();
    setLoading(true);

    const cleanUsername = username.trim();
    if (cleanUsername.length < 2) {
      setUsernameError("Please enter a valid name (at least 2 characters).");
      setLoading(false);
      return;
    }

    const cleanPassword = password.trim();
    if (cleanPassword.length < 2) {
      setPasswordError("Please enter password");
      setLoading(false);
      return;
    }

    fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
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
          throw new Error(data.error ?? "Unable to sign in");
        }

        login(
          {
            username: cleanUsername,
            name: data.user.name,
            role: data.user.role,
          },
          data.token
        );
        void navigate("/");
      })
      .catch((error: unknown) => {
        if (
          error instanceof Error &&
          error.message === "Invalid username or password"
        ) {
          setUsernameError(error.message);
        } else {
          setUsernameError("Unable to sign in. Please try again.");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <form
      id="login-form"
      onSubmit={handleRegister}
    >
      <h1>Welcome back</h1>
      <p>Sign in to pick up where you left off.</p>

      <InputArea
        label="Username"
        error={usernameError}
      >
        <input
          type="text"
          name="username"
          autoComplete="username"
          value={username}
          minLength={2}
          onChange={(val) => {
            setUsername(val.target.value);
            if (usernameError) setUsernameError("");
          }}
          readOnly={loading}
          required={true}
        />
      </InputArea>

      <InputArea
        label="Password"
        error={passwordError}
      >
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(val) => {
            setPassword(val.target.value);
            if (passwordError !== null && passwordError.length > 0)
              setPasswordError("");
          }}
          readOnly={loading}
          required={true}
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
        name="submit"
        aria-label="Log in"
        className="cta cta-1 fill login-btn"
        aria-busy={loading}
        disabled={loading}
      >
        {loading ? (
          <DiscreteLoaderIcon className="spin" />
        ) : (
          <span>Log in</span>
        )}
      </button>

      <p>
        New to JEE Portal? <Link to={"/signup"}>Create an account</Link>
      </p>
    </form>
  );
}
