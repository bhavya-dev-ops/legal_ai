import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ComponentProps } from "../../myTypes";

const SideBarComponent: React.FC<ComponentProps> = ({ item, setPage }) => {
  const navigate = useNavigate();
  const { pathname: location } = useLocation();

  const isActive =
    item.link.slice(1) === location.slice(1) ||
    (location.length > 5 && item.link.slice(1).includes(location.slice(1, 5)));

  return (
    <div
      onClick={() => {
        setPage(item.id);
        navigate(item.link);
      }}
      className={`flex items-center gap-3 px-3.5 py-3 rounded-xl cursor-pointer transition-all duration-200 mt-1.5 ${
        item.hidden ? "hidden" : ""
      } ${
        isActive
          ? "bg-gradient-gold text-black font-bold shadow-gold"
          : "text-slate-300 hover:bg-white/5 hover:text-amber-300"
      }`}
    >
      <div className={isActive ? "text-black" : "text-amber-400"}>
        {item.icon}
      </div>
      <span className={`text-sm font-medium ${isActive ? "text-black font-bold" : "text-slate-200"}`}>
        {item.title}
      </span>
    </div>
  );
};

export default SideBarComponent;
