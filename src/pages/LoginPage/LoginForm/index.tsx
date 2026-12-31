import "./style.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { default as zod } from "zod";
import { useUser } from "@hooks/useUser";
import { EyeClosedIcon, EyeIcon, DiscreteLoaderIcon } from "@icons";
import InputArea from "@components/InputArea";
import { Tooltip, tooltipParent } from "@components/Tooltip";

const MIN_USERNAME_LENGTH = 2;
const MAX_USERNAME_LENGTH = 16;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 30;

const schema = zod.object({
  username: zod
    .string()
    .min(MIN_USERNAME_LENGTH, `At least ${MIN_USERNAME_LENGTH} characters`)
    .max(MAX_USERNAME_LENGTH, `At most ${MAX_USERNAME_LENGTH} characters`),
  password: zod
    .string()
    .min(MIN_PASSWORD_LENGTH, `At least ${MIN_PASSWORD_LENGTH} characters`)
    .max(MAX_PASSWORD_LENGTH, `At most ${MAX_PASSWORD_LENGTH} characters`),
});

type FormFields = zod.infer<typeof schema>;

const LoginForm = () => {
  const { login } = useUser();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit: SubmitHandler<FormFields> = async (formData) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });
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
          username: formData.username,
          name: data.user.name,
          role: data.user.role,
        },
        data.token
      );
      void navigate("/");
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Invalid username or password"
      ) {
        setError("root", { message: error.message });
      } else {
        setError("root", {
          message: "Unable to sign in. Please try again.",
        });
      }
    }
  };

  return (
    <form
      id="login-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1>Welcome back</h1>
      <p>Sign in to pick up where you left off.</p>

      <InputArea
        label="Username"
        error={errors.username?.message}
      >
        <input
          {...register("username")}
          type="text"
          autoComplete="username"
          readOnly={isSubmitting}
        />
      </InputArea>

      <InputArea
        label="Password"
        error={errors.password?.message}
      >
        <input
          {...register("password")}
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          readOnly={isSubmitting}
        />
        <button
          {...tooltipParent("login-toggle-pass")}
          type="button"
          aria-label={`${showPassword ? "Hide" : "Show"} password`}
          className="in-input-btn"
          onClick={() => {
            setShowPassword((p) => !p);
          }}
        >
          {showPassword ? <EyeIcon /> : <EyeClosedIcon />}
        </button>
        <Tooltip
          id="login-toggle-pass"
          label={`${showPassword ? "Hide" : "Show"} password`}
        />
      </InputArea>

      {errors.root && <p className="form-error">{errors.root?.message}</p>}

      <button
        type="submit"
        name="submit"
        aria-label="Log in"
        className="cta cta-1 fill login-btn"
        aria-busy={isSubmitting}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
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
};
export default LoginForm;
