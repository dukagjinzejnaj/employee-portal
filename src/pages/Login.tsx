// useState from React
import { useState } from "react";

// Navigate, useLocation useNavigate from React Router
import { Navigate, useLocation, useNavigate } from "react-router";

// Layout
import LoginLayout from "@/layout/LoginLayout";

// Components
import SendButton from "@/components/buttons/SendButton";
import FormInput from "@/components/formfields/FormInput";
import FormPassword from "@/components/formfields/FormPassword";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    password: "",
    login: "",
  });

  // Routing to portal if user is logged in
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? "/";
  
  const isAuthenticated = localStorage.getItem("employeePortalAuth") === "true";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  // Submit form with validation
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      username: "",
      password: "",
      login: "",
    };

    if (!username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    if (newErrors.username || newErrors.password) {
      setErrors(newErrors);
      return;
    }

    if (username !== "Test" || password !== "Portal123") {
      setErrors({
        username: "",
        password: "",
        login: "Invalid username or password.",
      });

      setTimeout(() => {
        setErrors({
          username: "",
          password: "",
          login: "",
        });
      }, 3000);

      return;
    }

    // Start loading
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    localStorage.setItem("employeePortalAuth", "true");
    navigate(from, { replace: true });
  }

  return (
    <LoginLayout title="Employee Portal" subtitle="Sign in to your account">
      <div className="alert alert-info flex items-center gap-4" role="alert">
        <span className="icon-[tabler--info-circle] shrink-0 size-6"/>
        <div className="text-sm">
          <p><span className="font-semibold">Username:</span> Test</p>
          <p><span className="font-semibold">Password:</span> Portal123</p>
        </div>
      </div>

      {/* Error message */}
      {errors.login && (
        <div className="alert alert-error flex items-center gap-4" role="alert">
          <span className="icon-[tabler--alert-triangle] shrink-0 size-6"/>
          <p><span className="text-sm font-semibold">{errors.login}</span></p>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <FormInput
          id="Username"
          label="Username"
          htmlFor="Username"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          error={errors.username}
        />

        <FormPassword
          id="Password"
          label="Password"
          htmlFor="Password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          error={errors.password}
        />

        <SendButton type="submit" className="w-full" disabled={loading}>
          {loading && (
            <span className="loading loading-spinner loading-sm" />
          )}
          {loading ? "Signing in..." : "Sign in"}
        </SendButton>
      </form>
    </LoginLayout>
  );
}

export default Login;