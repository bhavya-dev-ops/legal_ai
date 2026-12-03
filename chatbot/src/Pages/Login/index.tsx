import React from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../hooks/redux-hooks";
import { anonymousLogin, login } from "../../slices/authSlice";

const Login: React.FC = () => {
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const dispatch = useAppDispatch();

  const handleLogin = async () => {
    if (email && password) {
      dispatch(
        login({
          email,
          password,
        })
      );
    }
  };

  const handleAnonymousLogin = async () => {
    dispatch(anonymousLogin());
  };

  return (
    <div
      style={{
        backgroundColor: "#0f0f12",
        color: "#ffffff",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
      className="min-h-screen w-full flex flex-col justify-center items-center py-12 px-4 selection:bg-amber-500 selection:text-black"
    >
      {/* Background Radial Gold Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full max-w-[460px] relative z-10 flex flex-col items-center gap-6">
        {/* Card Container */}
        <div
          style={{
            backgroundColor: "#17171c",
            border: "1px solid rgba(212, 175, 55, 0.25)",
            boxShadow: "0 12px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(212, 175, 55, 0.1)",
            borderRadius: "24px",
            padding: "36px 32px",
          }}
          className="w-full flex flex-col items-center gap-6"
        >
          {/* Logo / Header Section */}
          <div className="flex flex-col items-center text-center gap-2.5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-gold border-2 border-amber-500/40 p-0.5 bg-gradient-gold flex items-center justify-center">
              <img
                className="w-full h-full object-cover rounded-xl"
                src="/advoc_ai_logo.jpg"
                alt="Advoc AI Logo"
              />
            </div>

            <h1 className="font-serif-legal text-3xl font-bold tracking-tight text-white mt-2">
              Advoc AI
            </h1>
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider">
              AI-Powered Legal Assistant & Guidance
            </p>
          </div>

          {/* Form Section */}
          <div className="w-full flex flex-col gap-4 mt-1">
            <h2 className="text-slate-200 text-base font-semibold text-center tracking-wide">
              Log in to your account
            </h2>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-300">Email Address</label>
              <input
                value={email}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "13px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Enter your email address"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-300">Password</label>
              <input
                value={password}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "13px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Primary Button */}
            <button
              onClick={() => handleLogin()}
              style={{
                borderRadius: "12px",
                height: "48px",
                border: "none",
                cursor: "pointer",
              }}
              className="w-full bg-gradient-gold text-black font-bold text-sm tracking-wider uppercase shadow-gold hover:opacity-95 active:scale-[0.99] transition-all mt-2"
            >
              LOGIN
            </button>

            {/* Secondary Outlined Button */}
            <button
              onClick={() => handleAnonymousLogin()}
              style={{
                backgroundColor: "transparent",
                color: "#f6e07a",
                fontWeight: "600",
                fontSize: "13px",
                letterSpacing: "0.8px",
                borderRadius: "12px",
                height: "46px",
                border: "1px solid rgba(212, 175, 55, 0.35)",
                cursor: "pointer",
              }}
              className="w-full uppercase hover:bg-amber-500/10 active:scale-[0.99] transition-all"
            >
              CONTINUE AS GUEST / ANONYMOUS
            </button>

            {/* Sign Up Link */}
            <div className="flex items-center justify-center gap-2 mt-3 text-sm">
              <span className="text-slate-400">Don't have an account?</span>
              <Link
                to="/register"
                className="text-amber-400 font-bold hover:underline transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

