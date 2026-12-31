import "./style.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useForm,
  useWatch,
  type Control,
  type SubmitHandler,
} from "react-hook-form";
import { default as zod } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeClosedIcon, DiscreteLoaderIcon } from "@icons";
import { useUser } from "@hooks/useUser";
import InputArea from "@components/InputArea";
import { Tooltip, tooltipParent } from "@components/Tooltip";

const MIN_USERNAME_LENGTH = 2;
const MAX_USERNAME_LENGTH = 16;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 30;

const schema = zod.object({
  name: zod.string().min(1, "Full name is required"),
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

const SignupForm = () => {
  const { login } = useUser();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<FormFields> = async (formData) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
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
        throw new Error(data.error ?? "Unable to register");
      }

      login(
        {
          username: formData.username,
          name: data.user.name,
          role: data.user.role,
        },
        data.token
      );
      navigate("/");
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Username is already taken"
      ) {
        setError("username", { message: error.message });
      } else {
        setError("root", {
          message: "Unable to register. Please try again.",
        });
      }
    }
  };

  return (
    <form
      className="form-body"
      id="signup-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1>Create your account</h1>

      <p>
        Already have an account? <Link to={"/login"}>Log in</Link>
      </p>

      <InputArea
        label="Full name"
        error={errors.name?.message}
      >
        <input
          {...register("name")}
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          readOnly={isSubmitting}
        />
      </InputArea>

      <InputArea
        label="Username"
        error={errors.username?.message}
      >
        <input
          {...register("username")}
          type="text"
          autoComplete="off"
          placeholder="john_doe"
          maxLength={MAX_USERNAME_LENGTH}
          readOnly={isSubmitting}
        />
        <UsernameCounter
          control={control}
          maxLength={MAX_USERNAME_LENGTH}
        />
      </InputArea>

      <InputArea
        label="Create Password"
        error={errors.password?.message}
      >
        <input
          {...register("password")}
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
          maxLength={MAX_PASSWORD_LENGTH}
          readOnly={isSubmitting}
        />
        <button
          {...tooltipParent("signup-toggle-pass")}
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
          id="signup-toggle-pass"
          label={`${showPassword ? "Hide" : "Show"} password`}
        />
      </InputArea>

      {errors.root && <p className="form-error">{errors.root?.message}</p>}

      <button
        type="submit"
        className="cta cta-1 fill signup-btn"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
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
};

interface UsernameCounterProps {
  control: Control<FormFields>;
  maxLength: number;
}

const UsernameCounter = ({ control, maxLength }: UsernameCounterProps) => {
  const username = useWatch({ control, name: "username", defaultValue: "" });

  return (
    <span className="icon-holder">
      <span id="username-length">
        {username.length}/{maxLength}
      </span>
    </span>
  );
};

export default SignupForm;
