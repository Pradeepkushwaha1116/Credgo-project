import { useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  // BREADCRUMB LABELS
  const pageTitles = {
    "/dashboard": "Dashboard",
    "/user": "User",
    "/loan-project": "Loan Project",
    "/lead-report": "Loan Report",
    "/leads": "Leads",
    "/tell-caller": "Tell Caller",
    "/banner": "Banner",
    "/notification": "Notification",
    "/pop-notification": "Pop Notification",
    "/trending-videos": "Trending Videos",
    "/support-details": "Support Details",
    "/social-media": "Social Media Handles",
    "/review-feedback": "Review & Feedback",
  };

  const currentPath = location.pathname;
  const currentPage = pageTitles[currentPath] || "Payout";

  return (
    <div className="w-full bg-[#f5ffe5] p-4 shadow flex justify-between items-center">
      
      {/* Breadcrumb Title */}
      <h1 className="text-2xl font-semibold text-green-700">
        Home 
        {currentPage !== "Home" && (
          <span className="text-green-500"> / {currentPage}</span>
        )}
      </h1>

      {/* Right Side Info */}
      <div className="flex items-center gap-4">
        <span className="text-green-700 font-medium">Emp. Code: 2245</span>
        <img
          src="https://i.pravatar.cc/40"
          className="w-12 h-12 rounded-full border-2 border-green-400"
          alt="User"
        />
      </div>
    </div>
  );
}
