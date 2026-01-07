export default function LeadsDatatStats() {
  const stats = [
    { count: 450, label: "Total Leads", color: "text-orange-500" },
    { count: 24, label: "Assigned  Leads", color: "text-green-600" },
    { count: 45, label: "Pending Leads", color: "text-yellow-500" },
    { count: 5, label: "Reject Leads", color: "text-red-600" },
    { count: 247, label: "Resubmit Leads", color: "text-blue-600" },
    { count: 45, label: "Interested Leads", color: "text-orange-500" },
    { count: 578, label: "Not-Interested Leads", color: "text-green-700" },
    { count: 58, label: "Rework Leads", color: "text-pink-600" },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {stats.map((item, i) => (
        <div
          key={i}
          className="p-6 bg-white rounded-xl shadow border border-green-200"
        >
          <h3 className={`text-4xl font-bold ${item.color}`}>{item.count}</h3>
          <p className="text-gray-600">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
