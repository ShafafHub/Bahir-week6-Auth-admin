import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = ({ lang, setLang }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // FOR SAVEING
  const { login } = useAuth();

  const t = {
    en: {
      title: "Login to System",
      email: "Email Address",
      pass: "Password",
      btn: "Login",
      forgot: "Forgot Password?",
      error: "Invalid email or password!",
      hint: "Please contact admin for reset.",
    },
    fa: {
      title: "ورود به سیستم",
      email: "آدرس ایمیل",
      pass: "رمز عبور",
      btn: "ورود",
      forgot: "فراموشی رمز عبور؟",
      error: "ایمیل یا رمز عبور اشتباه است!",
      hint: "برای بازیابی با مدیر تماس بگیرید.",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); //

    const result = login(email, password);
    if (!result.success) {
      setError(t[lang].error); //
    }
  };

  const handleForgot = () => {
    alert(t[lang].hint); //
  };

  return (
    <div className={`login-page-wrapper ${lang === "fa" ? "rtl" : "ltr"}`}>
      <div className="login-box-container">
        <div className="login-language-bar">
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">🇺🇸 English</option>
            <option value="fa">🇦🇫 فارسی</option>
          </select>
        </div>

        <div className="login-modern-card">
          <div className="login-logo">MODERN ADMIN</div>
          <h2>{t[lang].title}</h2>

          <form onSubmit={handleSubmit}>
            <div className="login-inputs">
              <input
                type="email"
                placeholder={t[lang].email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder={t[lang].pass}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* ERROR MASSEG*/}
            {error && (
              <div
                className="error-message"
                style={{
                  color: "#ef4444",
                  marginBottom: "15px",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                }}
              >
                {error}
              </div>
            )}

            <button type="submit" className="login-btn-primary">
              {t[lang].btn}
            </button>
          </form>

          {/* FORGET*/}
          <button
            onClick={handleForgot}
            className="forgot-btn"
            style={{
              background: "none",
              border: "none",
              color: "#6366f1",
              cursor: "pointer",
              marginTop: "15px",
              fontSize: "0.8rem",
            }}
          >
            {t[lang].forgot}
          </button>

          <p className="login-hint">admin@test.com | 123456</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
