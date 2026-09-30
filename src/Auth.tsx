import { useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, syncProfile } from "./lib/supabase";
import StatusBar from "./StatusBar";

const A = "/assets";

type AuthMode = "login" | "register";

function AuthImage({
  name,
  alt = "",
  className = "",
}: {
  name: string;
  alt?: string;
  className?: string;
}) {
  return <img className={className} src={`${A}/${name}`} alt={alt} />;
}

function getAuthErrorMessage(message: string) {
  if (message.includes("Invalid login credentials")) {
    return "El correo o la contraseña no son correctos.";
  }
  if (message.includes("already registered")) {
    return "Ya existe una cuenta con este correo electrónico.";
  }
  if (message.includes("Password should be")) {
    return "La contraseña debe tener al menos 6 caracteres.";
  }
  if (message.includes("rate limit")) {
    return "Has realizado demasiados intentos. Prueba de nuevo más tarde.";
  }
  return message;
}

export default function AuthScreen({
  session,
  onAuthenticated,
}: {
  session: Session | null;
  onAuthenticated: () => void;
}) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const clearFeedback = () => {
    setMessage("");
    setIsError(false);
  };

  const changeMode = (nextMode: AuthMode) => {
    clearFeedback();
    setMode(nextMode);
    setPassword("");
    setConfirmPassword("");
  };

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    clearFeedback();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setIsError(true);
      setMessage(getAuthErrorMessage(error.message));
      setLoading(false);
      return;
    }

    const savedUsername =
      data.user.user_metadata.username || data.user.email?.split("@")[0] || "";
    if (data.session && savedUsername) {
      await syncProfile(data.session.access_token, savedUsername).catch(() => {
        // Authentication succeeded; profile synchronization can be retried later.
      });
    }
    setLoading(false);
    onAuthenticated();
  };

  const handleRegister = async (event: FormEvent) => {
    event.preventDefault();
    clearFeedback();

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    if (username.trim().length < 3) {
      setIsError(true);
      setMessage("El nombre de usuario debe tener al menos 3 caracteres.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: username.trim() },
      },
    });

    if (error) {
      setIsError(true);
      setMessage(getAuthErrorMessage(error.message));
      setLoading(false);
      return;
    }

    if (data.session) {
      await syncProfile(data.session.access_token, username.trim()).catch(() => {
        // The username is also retained in Supabase Auth metadata.
      });
      setLoading(false);
      onAuthenticated();
      return;
    }

    setLoading(false);
    setMessage(
      "Cuenta creada. Revisa tu correo electrónico para confirmar el registro.",
    );
  };

  const handleResetPassword = async () => {
    clearFeedback();
    if (!email.trim()) {
      setIsError(true);
      setMessage("Introduce tu correo electrónico para recuperar la contraseña.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin,
    });
    setLoading(false);
    if (error) {
      setIsError(true);
      setMessage(getAuthErrorMessage(error.message));
      return;
    }
    setMessage("Te hemos enviado un enlace para restablecer la contraseña.");
  };

  const handleSocialLogin = async (
    provider: "google" | "twitter" | "facebook",
  ) => {
    clearFeedback();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin },
    });
    if (error) {
      setIsError(true);
      setMessage(getAuthErrorMessage(error.message));
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
  };

  if (session) {
    const displayName =
      session.user.user_metadata.username ||
      session.user.email?.split("@")[0] ||
      "Piloto";
    return (
      <div className="screen login-screen">
        <StatusBar tone="light" />
        <main className="login-content profile-content">
          <AuthImage
            name="075f4.svg"
            alt="PITZONE"
            className="login-logo"
          />
          <section className="account-card">
            <span className="account-avatar">
              {displayName.slice(0, 1).toUpperCase()}
            </span>
            <h1>{displayName}</h1>
            <p>{session.user.email}</p>
            <button
              className="secondary-button"
              onClick={handleSignOut}
              disabled={loading}
            >
              Cerrar sesión
            </button>
          </section>
        </main>
        <img
          src={`${A}/d1328.png`}
          className="login-racing"
          alt=""
        />
      </div>
    );
  }

  const isRegister = mode === "register";
  return (
    <div className={`screen login-screen ${isRegister ? "register-screen" : ""}`}>
      <StatusBar tone="light" />
      <main className="login-content">
        <AuthImage
          name="075f4.svg"
          alt="PITZONE"
          className="login-logo"
        />
        <form
          className="login-form"
          onSubmit={isRegister ? handleRegister : handleLogin}
        >
          <h1>{isRegister ? "Crear una cuenta" : "Iniciar sesión"}</h1>
          {isRegister && (
            <input
              aria-label="Nombre de usuario"
              autoComplete="username"
              placeholder="Nombre de usuario"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
              minLength={3}
            />
          )}
          <input
            aria-label="Correo electrónico"
            autoComplete="email"
            inputMode="email"
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <input
            aria-label="Contraseña"
            autoComplete={isRegister ? "new-password" : "current-password"}
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
          {isRegister && (
            <input
              aria-label="Confirmar contraseña"
              autoComplete="new-password"
              type="password"
              placeholder="Confirmar contraseña"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={6}
            />
          )}
          {!isRegister && (
            <button
              type="button"
              className="forgot"
              onClick={handleResetPassword}
            >
              ¿Se te olvidó la contraseña?
            </button>
          )}
          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Espera..."
              : isRegister
                ? "Crear cuenta"
                : "Iniciar sesión"}
          </button>
          {message && (
            <p className={`form-message ${isError ? "is-error" : ""}`}>
              {message}
            </p>
          )}
        </form>

        {!isRegister && (
          <>
            <div className="social-divider">
              <span />
              O inicia sesión a través de
              <span />
            </div>
            <div className="social-actions">
              <button
                aria-label="Continuar con Google"
                onClick={() => handleSocialLogin("google")}
              >
                <AuthImage name="c7f14.png" alt="" />
              </button>
              <button
                aria-label="Continuar con Twitter"
                onClick={() => handleSocialLogin("twitter")}
              >
                <AuthImage name="cac18.png" alt="" />
              </button>
              <button
                aria-label="Continuar con Facebook"
                onClick={() => handleSocialLogin("facebook")}
              >
                <AuthImage name="0a352.png" alt="" />
              </button>
            </div>
          </>
        )}

        <p className="register-label">
          {isRegister
            ? "¿Ya tienes una cuenta?"
            : "¿Todavía no tienes una cuenta?"}
        </p>
        <button
          className="secondary-button"
          onClick={() => changeMode(isRegister ? "login" : "register")}
        >
          {isRegister ? "Inicia sesión" : "Regístrate"}
        </button>
      </main>
      <img src={`${A}/d1328.png`} className="login-racing" alt="" />
    </div>
  );
}
