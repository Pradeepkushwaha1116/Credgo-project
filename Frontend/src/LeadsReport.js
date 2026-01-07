import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import LeadsReportStats from "./LeadsReportStats";
import LeadsReportTable from "./LeadsReportTable";
const PROJECTS = [
  {
    id: 1,
    name: "Angle One",
    category: "Trade Dmat",
    payout: 200,
    location: "PAN India",
    date: "18.02.2025",
    totalLeads: 3522,
    status: "Active",
  },
  {
    id: 2,
    name: "Upstock",
    category: "Trade Dmat",
    payout: 180,
    location: "PAN India",
    date: "18.02.2025",
    totalLeads: 2400,
    status: "Inactive",
  },
];

const PROJECT_LEADS = {
  1: [
    {
      id: 11531,
      username: "V1001-Lokesh",
      custName: "Shilpa Das",
      custNumber: "8000786212",
      city: "Jaipur",
      uniqId: "V1006",
      remark: "Not Good",
      tag: "EE",
      dateTime: "18.02.2025, 12:26AM",
      updatedTime: "18.02.2025, 12:26AM",
      updatedBy: "Admin",
      status: "Pending",
    },
  ],
};

export default function LeadsReport() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [search, setSearch] = useState("");
  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    setTableData(PROJECTS);
  }, []);

  const openProject = (project) => {
    window.history.pushState({}, "", `/lead-report/${project.id}`);
    setSelectedProject(project);
    setTableData(PROJECT_LEADS[project.id] || []);
    setSearch("");
  };

  const goBack = () => {
    window.history.back();
    setSelectedProject(null);
    setTableData(PROJECTS);
    setSearch("");
  };

  // 🔍 SEARCH FILTER (TABLE ONLY)
  const filteredData = tableData.filter((row) =>
    selectedProject
      ? row.custName?.toLowerCase().includes(search.toLowerCase())
      : row.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#e8ffe4] min-h-screen">

      <h1 className="text-3xl font-semibold text-gray-700 mb-4">
        Leads Overview
      </h1>

      {/* ✅ STATS NEVER CHANGE */}
      <LeadsReportStats />

      {/* ✅ SEARCH BAR (ALWAYS VISIBLE) */}
      <div className="flex justify-end my-4">
        <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow border w-72">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search here"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ml-2 outline-none text-gray-600 w-full"
          />
        </div>
      </div>

      {/* TABLE */}
      <LeadsReportTable
        isProjectView={!selectedProject}
        data={filteredData}
        onProjectClick={openProject}
        onBack={goBack}
      />
    </div>
  );
}
