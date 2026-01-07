import StatsCard from "./StatsCard";

export default function Dashboard() {
  return (
    <div className="ml-64 p-8 bg-[#f7ffe8] min-h-screen">

      {/* Performance Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Performance Chart</h2>
        <div className="w-full h-48 bg-[#e9ffd3] rounded-lg flex items-center justify-center text-green-700">
          (Chart Coming Soon)
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-4 gap-6 mb-10">

        <StatsCard title="Total Leads" value="300" color="#E9FFD3" />
        <StatsCard title="Approved Leads" value="24" color="#E9FFD3" />
        <StatsCard title="Pending Leads" value="45" color="#FFF1D2" />
        <StatsCard title="Rejected Leads" value="5" color="#FFD6D6" />

        <StatsCard title="Resubmit Leads" value="247" color="#E5F6FF" />
        <StatsCard title="Payment Pending" value="45" color="#FFF1D2" />
        <StatsCard title="Confirmed Leads" value="578" color="#E9FFD3" />
        <StatsCard title="Rework Leads" value="58" color="#FFECCF" />

      </div>

      {/* Follow Us */}
      <div className="flex justify-center gap-5 mt-10">
        <div className="w-12 h-12 bg-green-300 rounded-full flex justify-center items-center shadow">FB</div>
        <div className="w-12 h-12 bg-green-300 rounded-full flex justify-center items-center shadow">IG</div>
        <div className="w-12 h-12 bg-green-300 rounded-full flex justify-center items-center shadow">X</div>
      </div>
    </div>
  );
}
