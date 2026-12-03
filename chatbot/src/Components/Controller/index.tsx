import React from "react";
import Header from "../Header";
import Sidebar from "../SideBar";
import { Outlet } from "react-router-dom";

const Controller: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f0f12] text-white selection:bg-amber-500 selection:text-black">
      <Header />
      <Sidebar />

      <div className="w-full md:pl-[260px] pt-[80px] pb-6 px-4 md:px-8 min-h-screen bg-[#0f0f12]">
        <Outlet />
      </div>
    </div>
  );
};

export default Controller;
