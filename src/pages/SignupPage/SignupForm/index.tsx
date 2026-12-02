import "./style.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../../hooks/useUser";
import { EyeIcon, EyeClosedIcon, LoaderIcon } from "lucide-react";
import InputArea from "../../../components/InputArea";

const MIN_USERNAME_LENGTH = 2;
const MAX_USERNAME_LENGTH = 16;
const MIN_PASSWORD_LENGTH = 8;

export default function SignupForm() {
  const { login } = useUser();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");

  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);

  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  function handleRegister(e: React.SubmitEvent) {
    e.preventDefault();

    setLoading(true);

    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    if (cleanFirstName.length < 1) {
      if (cleanLastName.length > 1) {
        setFirstNameError("First name cannot be empty");
      } else {
        setFirstNameError("Please enter you name");
      }
      setLoading(false);
      return;
    }

    const cleanName = cleanFirstName + " " + cleanLastName;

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
        Already have an account? <Link to={"/signin"}>Sign in</Link>
      </p>

      <div className="row-input-holder">
        <InputArea
          label="First name"
          error={firstNameError}
        >
          <input
            type="text"
            name="first-name"
            autoComplete="given-name"
            placeholder="John"
            onChange={(val) => {
              setFirstName(val.target.value);
              if (firstNameError) setFirstNameError("");
            }}
            readOnly={loading}
          />
        </InputArea>
        <InputArea
          label="Last name"
          error={null}
        >
          <input
            type="text"
            name="last-name"
            autoComplete="family-name"
            placeholder="Doe"
            onChange={(val) => {
              setLastName(val.target.value);
            }}
            readOnly={loading}
          />
        </InputArea>
      </div>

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

            if (value.length > MAX_USERNAME_LENGTH) {
              setUsername(value.slice(0, MAX_USERNAME_LENGTH));
            } else {
              setUsername(value);
            }
            if (usernameError) setUsernameError("");
          }}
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
          placeholder="At least 8 characters"
          onChange={(val) => {
            setPassword(val.target.value);
            if (passwordError) setPasswordError("");
          }}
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
          <LoaderIcon className="spin" />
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
