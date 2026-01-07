import { useState } from "react";

const tagStyle = {
  Hot: "bg-red-100 text-red-700",
  Warm: "bg-yellow-100 text-yellow-700",
  Cold: "bg-blue-100 text-blue-700",
};

const statusStyle = {
  Active: "bg-green-100 text-green-700",
  Pending: "bg-orange-100 text-orange-700",
};

export default function LeadsTable({ leads = [], staffName = "" }) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.ceil(leads.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;
  const currentLeads = leads.slice(startIndex, startIndex + pageSize);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-green-200 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-green-50 text-green-700">
          <tr>
            <th className="p-3">Lead ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Number</th>
            <th className="p-3">Assigned To</th>
            <th className="p-3">Tag</th>
            <th className="p-3">Response</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {currentLeads.map((lead, index) => {
            const status = lead.response ? "Pending" : "Active";
            const tag = "Cold";

            return (
              <tr
                key={lead.leads_id}
                className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
              >
                <td className="p-3">{lead.leads_id}</td>
                <td className="p-3 font-medium">{lead.name}</td>
                <td className="p-3">{lead.number}</td>
                <td className="p-3">   {lead.assigned_to?.name || "Unassigned"}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${tagStyle[tag]}`}
                  >
                    {tag}
                  </span>
                </td>

                <td className="p-3">
                  {lead.response || "Pending"}
                </td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${statusStyle[status]}`}
                  >
                    {status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="flex justify-between items-center p-4 text-gray-700">
        <span>
          Showing {startIndex + 1}–
          {Math.min(startIndex + pageSize, leads.length)} of {leads.length}
        </span>

        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded ${
              currentPage === 1
                ? "text-gray-400 cursor-not-allowed"
                : "hover:text-green-700"
            }`}
          >
            Prev
          </button>

          <span className="px-4 py-1 bg-green-500 text-white rounded-full">
            {currentPage}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded ${
              currentPage === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "hover:text-green-700"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
