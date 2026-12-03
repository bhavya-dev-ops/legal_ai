import React, { useState } from "react";
import { GoHome } from "react-icons/go";
import { CiChat1 } from "react-icons/ci";
import { HiOutlineDocumentReport, HiOutlineDocumentText, HiOutlineShieldCheck, HiOutlineLocationMarker, HiOutlineScale } from "react-icons/hi";
import SideBarComponent from "../SideBarComponent";
import { SideBarItem } from "../../myTypes";
import { RiLogoutBoxLine } from "react-icons/ri";
import { useAppDispatch } from "../../hooks/redux-hooks";
import { logout } from "../../slices/authSlice";
import { User } from "../../myTypes";

const Sidebar: React.FC = () => {
  const [, setPage] = useState<number>(0);
  const userString = localStorage.getItem("userInfo");
  const user: User | null = userString ? JSON.parse(userString) : null;
  const dispatch = useAppDispatch();

  const sidebarItems: SideBarItem[] = [
    {
      id: 0,
      title: "Dashboard",
      icon: <GoHome className="w-5 h-5" />,
      link: "/dashboard",
      hidden: user && user.accounttype === "reporter" ? true : false,
    },
    {
      id: 1,
      title: "Chat Assistant",
      icon: <CiChat1 className="w-5 h-5" />,
      link: `/chat/${user && user.chatId ? user.chatId : "default"}`,
      hidden: user && user.accounttype === "admin" ? true : false,
    },
    {
      id: 3,
      title: "Document Generator",
      icon: <HiOutlineDocumentText className="w-5 h-5" />,
      link: "/document-generator",
      hidden: user && user.accounttype === "admin" ? true : false,
    },
    {
      id: 4,
      title: "Learn: Self-Defence",
      icon: <HiOutlineShieldCheck className="w-5 h-5" />,
      link: "/learn/self-defence",
      hidden: user && user.accounttype === "admin" ? true : false,
    },
    {
      id: 5,
      title: "Legal Aid Locator",
      icon: <HiOutlineLocationMarker className="w-5 h-5" />,
      link: "/locator",
      hidden: user && user.accounttype === "admin" ? true : false,
    },
    {
      id: 6,
      title: "Case & Bail Analyzer",
      icon: <HiOutlineScale className="w-5 h-5" />,
      link: "/case-bail-analyzer",
      hidden: user && user.accounttype === "admin" ? true : false,
    },
    {
      id: 2,
      title: "Reported Incidents",
      icon: <HiOutlineDocumentReport className="w-5 h-5" />,
      link: "/reports",
      hidden: user && user.accounttype === "reporter" ? true : false,
    },
  ];

  return (
    <div className="hidden md:block w-[240px] border-r border-white/10 bg-[#0f0f12] fixed min-h-screen pt-[85px] pb-6 px-4 z-30">
      {/* Brand Badge Card */}
      <a href="/" className="flex items-center gap-3 px-3 py-3 mb-5 rounded-2xl bg-[#17171c] border border-amber-500/20 shadow-md group">
        <div className="w-8 h-8 rounded-lg bg-gradient-gold p-0.5 shadow-gold group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden">
          <img
            src="/advoc_ai_logo.jpg"
            alt="Advoc AI"
            className="w-full h-full object-cover rounded-md"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-serif-legal font-bold text-white text-sm leading-none">Advoc AI</span>
          <span className="text-amber-400 text-[10px] font-semibold uppercase tracking-wider mt-1">Legal Intelligence</span>
        </div>
      </a>

      {sidebarItems.map((sidebarItem) => (
        <SideBarComponent
          item={sidebarItem}
          setPage={setPage}
          key={sidebarItem.id}
        />
      ))}

      <div
        onClick={() => {
          dispatch(logout());
        }}
        className="absolute bottom-6 left-4 right-4 flex flex-row items-center gap-3 justify-start p-3 rounded-xl cursor-pointer hover:bg-rose-950/40 transition-all border border-rose-900/30 text-rose-400"
      >
        <RiLogoutBoxLine className="w-5 h-5 text-rose-400" />
        <span className="font-semibold text-sm text-rose-400">Sign out</span>
      </div>
    </div>
  );
};

export default Sidebar;
