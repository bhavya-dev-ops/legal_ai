import React from "react";
import { useNavigate } from "react-router-dom";
import { TiMessageTyping } from "react-icons/ti";

const Button: React.FC = () => {
  const navigate = useNavigate();
  const action = () => {
    navigate("/chat/reporting");
  };

  return (
    <div
      onClick={() => {
        action();
      }}
      className="relative ml-auto flex text-xs h-9 px-3.5 bg-[#17171c] hover:bg-[#1e1e24] border border-amber-500/30 hover:border-amber-400 rounded-xl gap-2 font-semibold inline-flex items-center justify-center cursor-pointer transition-all shadow-sm text-amber-300 active:scale-95"
    >
      <TiMessageTyping className="w-4 h-4 text-amber-400" />
      <span className="font-bold">Report Incident</span>
    </div>
  );
};

export default Button;
