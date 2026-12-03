import React from "react";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../hooks/redux-hooks";
import { register } from "../../slices/authSlice";

const Register: React.FC = () => {
  const [email, setEmail] = React.useState<string>("");
  const [firstname, setFirstname] = React.useState<string>("");
  const [lastname, setLastname] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [phonenumber, setPhonenumber] = React.useState<string>("");
  const dispatch = useAppDispatch();
  const accounttype = "reporter";

  const handleRegister = async () => {
    if (email && password) {
      dispatch(
        register({
          firstname,
          lastname,
          phonenumber,
          email,
          password,
          accounttype,
        })
      );
    }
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

      <div className="w-full max-w-[480px] relative z-10 flex flex-col items-center gap-5">
        {/* Card Container */}
        <div
          style={{
            backgroundColor: "#17171c",
            border: "1px solid rgba(212, 175, 55, 0.25)",
            boxShadow: "0 12px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(212, 175, 55, 0.1)",
            borderRadius: "24px",
            padding: "36px 32px",
          }}
          className="w-full flex flex-col items-center gap-5"
        >
          {/* Logo / Header Section */}
          <div className="flex flex-col items-center text-center gap-2">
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
          <div className="w-full flex flex-col gap-3 mt-1">
            <h2 className="text-slate-200 text-base font-semibold text-center tracking-wide mb-1">
              Create your account
            </h2>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-300">First Name</label>
              <input
                value={firstname}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "11px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Enter your First Name"
                type="text"
                onChange={(e) => setFirstname(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-300">Last Name</label>
              <input
                value={lastname}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "11px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Enter your Last Name"
                type="text"
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-300">Phone Number</label>
              <input
                value={phonenumber}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "11px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Enter your Phone Number"
                type="text"
                onChange={(e) => setPhonenumber(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-300">Email Address</label>
              <input
                value={email}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "11px 16px",
                  fontSize: "14px",
                }}
                className="w-full transition-all focus:border-amber-400 placeholder:text-slate-500"
                placeholder="Enter your Email Address"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-300">Password</label>
              <input
                value={password}
                style={{
                  backgroundColor: "#121215",
                  color: "#ffffff",
                  border: "1px solid rgba(212, 175, 55, 0.25)",
                  outline: "none",
                  borderRadius: "12px",
                  padding: "11px 16px",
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
              onClick={() => handleRegister()}
              style={{
                borderRadius: "12px",
                height: "48px",
                border: "none",
                cursor: "pointer",
              }}
              className="w-full bg-gradient-gold text-black font-bold text-sm tracking-wider uppercase shadow-gold hover:opacity-95 active:scale-[0.99] transition-all mt-2"
            >
              REGISTER
            </button>

            {/* Log in Link */}
            <div className="flex items-center justify-center gap-2 mt-2 text-sm">
              <span className="text-slate-400">Already have an account?</span>
              <Link
                to="/"
                className="text-amber-400 font-bold hover:underline transition-colors"
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

