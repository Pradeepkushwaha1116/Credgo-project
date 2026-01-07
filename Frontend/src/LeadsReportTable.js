// LeadsTable.js
import { FaEye } from "react-icons/fa";

/* 🔹 STATUS COLORS */
const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-300",
  Rework: "bg-purple-100 text-purple-700 border-purple-300",
  Active: "bg-green-100 text-green-700 border-green-300",
  Approved: "bg-green-100 text-green-700 border-green-300",
  Confirmed: "bg-green-100 text-green-700 border-green-300",
  Reject: "bg-red-100 text-red-700 border-red-300",
  Resubmit: "bg-sky-100 text-sky-700 border-sky-300",
  Inactive: "bg-gray-100 text-gray-600 border-gray-300",
};

export default function LeadsReportTable({
  isProjectView,   // true → project list | false → users list
  data=[],
  onProjectClick = () =>{},
  onBack = () => {},
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-green-200 overflow-hidden mt-6">

      {/* 🔙 BACK BUTTON (only for user table) */}
      {!isProjectView && (
        <div className="p-4 border-b bg-green-50">
          <button
            onClick={onBack}
            className="text-green-700 font-semibold hover:underline"
          >
            ← Back to Projects
          </button>
        </div>
      )}

      <table className="w-full text-left text-sm">
        <thead className="bg-green-50 text-green-700">
          {isProjectView ? (
            /* ================= PROJECT TABLE HEAD ================= */
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Project Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Payout</th>
              <th className="p-3">Location</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total Leads</th>
              <th className="p-3">Status</th>
            </tr>
          ) : (
            /* ================= USER TABLE HEAD ================= */
            <tr>
              <th className="p-3">Id</th>
              <th className="p-3">Username & ID</th>
              <th className="p-3">Cust. Name</th>
              <th className="p-3">Cust. Num</th>
              <th className="p-3">City</th>
              <th className="p-3">Uniq ID</th>
              <th className="p-3">Remark</th>
              <th className="p-3">Tag</th>
              <th className="p-3">Date Time</th>
              <th className="p-3">Upd. Time</th>
              <th className="p-3">Upd. By</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          )}
        </thead>

        <tbody>
          {data.map((row, i) =>
            isProjectView ? (
              /* ================= PROJECT ROW ================= */
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-green-50" : "bg-white"}
              >
                <td className="p-3">{row.id}</td>

                <td
                  className="p-3 text-green-700 font-semibold cursor-pointer hover:underline"
                  onClick={() => onProjectClick(row)}
                >
                  {row.name}
                </td>

                <td className="p-3">{row.category}</td>
                <td className="p-3 font-medium">₹{row.payout}</td>
                <td className="p-3">{row.location}</td>
                <td className="p-3">{row.date}</td>
                <td className="p-3 font-semibold">{row.totalLeads}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                      statusStyles[row.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ) : (
              /* ================= USER ROW ================= */
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-green-50" : "bg-white"}
              >
                <td className="p-3">{row.id}</td>
                <td className="p-3">{row.username}</td>
                <td className="p-3">{row.custName}</td>
                <td className="p-3">{row.custNumber}</td>
                <td className="p-3">{row.city}</td>
                <td className="p-3">{row.uniqId}</td>
                <td className="p-3">{row.remark}</td>
                <td className="p-3">{row.tag}</td>
                <td className="p-3">{row.dateTime}</td>
                <td className="p-3">{row.updatedTime}</td>
                <td className="p-3">{row.updatedBy}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full border text-xs font-semibold ${
                      statusStyles[row.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>

                <td className="p-3">
                  <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full text-xs">
                    <FaEye /> Update
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
