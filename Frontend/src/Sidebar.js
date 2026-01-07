import { Link, useLocation  } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaFileAlt,
  FaUsers,
  FaPhoneAlt,
  FaImage,
  FaBell,
  FaBullhorn,
  FaSignOutAlt,
  FaVideo,
  FaLifeRing,
  FaShareAlt,
  FaCommentDots,
  FaAngleLeft,
  FaAngleRight 
} from "react-icons/fa";

const handleLogout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");

  window.location.href = "/";
};

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <div  className={`h-screen bg-[#eaffd2] fixed flex flex-col shadow-lg transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}`}>

           {/* Toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-4 top-5 z-20 bg-green-600 p-2 text-white rounded-full shadow"
      >
        {collapsed ? <FaAngleRight /> : <FaAngleLeft />}
      </button>

      {/* TOP LOGO */}
      <h1  className={`text-3xl font-bold text-green-700 mt-6 ml-5 transition-all duration-300
          ${collapsed ? "opacity-0" : "opacity-100"}`}>Peyout</h1>

      {/* SCROLLABLE MENU AREA */}
            {/* MENU LIST */}
      <div className="mt-8 flex-1 overflow-y-auto px-3 space-y-2">

        <SidebarItem collapsed={collapsed} to="/dashboard" icon={<FaHome />} label="Dashboard" />
        <SidebarItem collapsed={collapsed} to="/user" icon={<FaUser />} label="User" />
        <SidebarItem collapsed={collapsed} to="/loan-project" icon={<FaProjectDiagram />} label="Loan Project" />
        <SidebarItem collapsed={collapsed} to="/lead-report" icon={<FaFileAlt />} label="Loan Report" />
        <SidebarItem collapsed={collapsed} to="/leads" icon={<FaUsers />} label="Leads" />
        <SidebarItem collapsed={collapsed} to="/tell-caller" icon={<FaPhoneAlt />} label="Tell Caller" />
        <SidebarItem collapsed={collapsed} to="/banner" icon={<FaImage />} label="Banner" />
        <SidebarItem collapsed={collapsed} to="/notification" icon={<FaBell />} label="Notification" />
        <SidebarItem collapsed={collapsed} to="/pop-notification" icon={<FaBullhorn />} label="Pop Notification" />
        <SidebarItem collapsed={collapsed} to="/trending-videos" label="Trending Videos" icon={<FaVideo />} />
        <SidebarItem collapsed={collapsed} to="/support-details" label="Support Details" icon={<FaLifeRing />} />
        <SidebarItem collapsed={collapsed} to="/social-media" label="Social Media Handles" icon={<FaShareAlt />} />
        <SidebarItem collapsed={collapsed} to="/review-feedback" label="Review & Feedback" icon={<FaCommentDots />} />


      </div>


      {/* FIXED LOGOUT BUTTON */}
      <div
        onClick={handleLogout}
        className="mt-4 flex flex-col items-center text-lg text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 cursor-pointer"
      >
        <div className="flex items-center gap-3">
            <FaSignOutAlt className="text-xl" />{!collapsed && <span className="text-lg">Logout</span>} 
        </div>

        <p className="text-xs text-center mt-4 text-gray-600">Made In India 🇮🇳</p>
      </div>
    </div>
  );
}


/* Sidebar Item Component */
function SidebarItem({ collapsed, to, icon, label }) {
  const { pathname } = useLocation();
  const active = pathname === to;

  return (
    <Link
      to={to}
      className={`
        flex items-center gap-4 px-4 py-2 rounded-lg transition-all duration-300
        ${active
          ? "bg-green-600 text-white shadow font-semibold"
          : "text-green-800 hover:bg-green-200"}
      `}
    >
      <span className="text-xl">{icon}</span>
      {!collapsed && <span className="text-lg">{label}</span>}
    </Link>
  );
}
