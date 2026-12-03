import React from "react";
import { useLocation } from "react-router-dom";
import Button from "../Button";
import { User } from "../../myTypes";

const getRouteTitle = (pathname: string): string | null => {
  if (pathname.startsWith("/case-bail-analyzer")) return "Case & Bail Analyzer";
  if (pathname.startsWith("/locator")) return "Legal Aid Locator";
  if (pathname.startsWith("/document-generator")) return "Document Generator";
  if (pathname.startsWith("/learn/self-defence")) return "Learn: Self-Defence";
  if (pathname.startsWith("/chat")) return "Chat Assistant";
  if (pathname.startsWith("/dashboard")) return "Dashboard";
  if (pathname.startsWith("/reports")) return "Reported Incidents";
  return null;
};

const Header: React.FC = () => {
  const location = useLocation();
  const userString = localStorage.getItem("userInfo");
  const user: User | null = userString ? JSON.parse(userString) : null;
  const currentModule = getRouteTitle(location.pathname);

  return (
    <div className="border-b border-white/10 fixed top-0 left-0 right-0 z-40 h-[70px] w-full bg-[#0f0f12]/95 backdrop-blur-md shadow-lg">
      <nav className="h-full px-6 flex items-center justify-between">
        <div className="flex flex-row justify-start items-center gap-3">
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-gold p-0.5 shadow-gold group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden">
              <img
                src="/advoc_ai_logo.jpg"
                alt="Advoc AI Logo"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <span className="font-serif-legal font-bold text-white text-xl tracking-tight">
              Advoc AI
            </span>
          </a>
          <span className="text-slate-600 text-sm">/</span>
          {user ? (
            <>
              <span className="text-slate-200 text-sm font-semibold">
                {user.firstname} {user.lastname}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                {user.accounttype === "admin" ? "Admin" : "User"}
              </span>
            </>
          ) : (
            <span className="text-slate-400 text-sm font-medium">Guest User</span>
          )}
          {currentModule && (
            <>
              <span className="text-slate-600 text-sm">/</span>
              <span className="text-amber-300 text-sm font-semibold">
                {currentModule}
              </span>
            </>
          )}
        </div>
        {user && user.accounttype === "reporter" && <Button />}
      </nav>
    </div>
  );
};

export default Header;
