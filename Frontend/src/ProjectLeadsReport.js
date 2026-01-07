import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaSearch, FaEllipsisV, FaArrowLeft } from "react-icons/fa";

export default function ProjectLeadsReport() {
  const { id } = useParams(); // project ID from URL
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  // Dummy API data (replace with real API later)
  useEffect(() => {
    const dummyLeads = [
      { id: 11351, username:"V1001 - Lokesh", custName:"Shilpa Das", custNum:"8000786212", city:"Jaipur",
        uniqueId:"V1006...", remark:"Not Good", tag:"EE",
        date:"18.02.2025, 12:26AM", updTime:"18.02.2025, 12:26AM",
        updBy:"Admin", status:"Pending"
      },
      { id: 11352, username:"V1002 - Rahul", custName:"Vikas Meena", custNum:"8585858585", city:"Delhi",
        uniqueId:"V1007...", remark:"Good", tag:"EE",
        date:"18.02.2025, 12:26AM", updTime:"18.02.2025, 12:26AM",
        updBy:"Admin", status:"Active"
      }
    ];
    setLeads(dummyLeads);
  }, [id]);

  const filtered = leads.filter(l =>
    l.username.toLowerCase().includes(search.toLowerCase()) ||
    l.custName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#e8ffe4] min-h-screen">

      {/* Breadcrumb */}
      <div className="flex items-center gap-3 text-gray-700 mb-4">
        <FaArrowLeft className="cursor-pointer" onClick={() => window.history.back()} />
        <span>Home / Report / </span>
        <span className="font-semibold text-green-700">Project {id}</span>
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-semibold text-gray-700 mb-4">Leads Overview</h1>

      {/* Stats row */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        <StatBox number="450" label="Total Leads" />
        <StatBox number="24" label="Approved Leads" />
        <StatBox number="45" label="Pending Leads" />
        <StatBox number="5" label="Reject Leads" />
        <StatBox number="247" label="Resubmit Leads" />
        <StatBox number="45" label="Payment Pending" />
      </div>

      {/* Search */}
      <div className="flex justify-end mb-4">
        <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow border w-64">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search here"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ml-2 outline-none text-gray-600 w-full"
          />
        </div>

        <button className="ml-3 bg-green-600 p-3 rounded-full text-white">
          <FaEllipsisV />
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border p-4 overflow-auto">
        <table className="w-full text-left">
          <thead className="bg-green-50 text-green-700">
            <tr>
              <th className="p-2">Id</th>
              <th className="p-2">Username & Id</th>
              <th className="p-2">Cust. Name</th>
              <th className="p-2">Cust. Num</th>
              <th className="p-2">City Name</th>
              <th className="p-2">Unip Id</th>
              <th className="p-2">Remark</th>
              <th className="p-2">Tag</th>
              <th className="p-2">Date Time</th>
              <th className="p-2">UPD_Time</th>
              <th className="p-2">UPD_By</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((lead, index) => (
              <tr key={index} className={index % 2 === 0 ? "bg-green-50" : "bg-white"}>
                <td className="p-2">{lead.id}</td>
                <td className="p-2">{lead.username}</td>
                <td className="p-2">{lead.custName}</td>
                <td className="p-2">{lead.custNum}</td>
                <td className="p-2">{lead.city}</td>
                <td className="p-2">{lead.uniqueId}</td>
                <td className="p-2">{lead.remark}</td>
                <td className="p-2">{lead.tag}</td>
                <td className="p-2">{lead.date}</td>
                <td className="p-2">{lead.updTime}</td>
                <td className="p-2">{lead.updBy}</td>
                <td className="p-2">
                  <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
                    {lead.status}
                  </span>
                </td>
                <td className="p-2">
                  <button className="bg-green-600 text-white px-4 py-1 rounded-full">
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

function StatBox({ number, label }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow border text-center">
      <h2 className="text-3xl font-bold text-green-700">{number}</h2>
      <p className="text-gray-600">{label}</p>
    </div>
  );
}
