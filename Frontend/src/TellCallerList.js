import { useState, useEffect } from "react";
import { FaUserPlus, FaTrash, FaEdit } from "react-icons/fa";
import { useNavigate , useLocation} from "react-router-dom";
import axios from "axios";
// import AddTellecaller from "./AddTellCaller";

const PAGE_SIZE = 10; // backend page_size

export default function TellCallerList() {
  const navigate = useNavigate();
  const location = useLocation();

  const [users, setUsers] = useState([]);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  

  // 🔹 Fetch users
  const fetchUsers = (url) => {
    setLoading(true);

    axios
      .get(url)
      .then((res) => {
        setUsers(res.data.results || []);
        setNext(res.data.next);
        setPrev(res.data.previous);

        // 🔹 page number URL se nikaalo
        const pageParam = new URL(url, window.location.origin).searchParams.get("page");
        setPage(pageParam ? Number(pageParam) : 1);
      })
      .catch((err) => {
        console.error("API Error:", err);
      })
      .finally(() => setLoading(false));
  };

  // 🔹 Initial load
  useEffect(() => {
    fetchUsers("http://127.0.0.1:8000/CredGoMenu/v1/tellecallers/");
  }, [location]);




  const handleDelete = async (id) =>{
    const confirmDelete = window.confirm(
      "Are You sure you want to delete this Tellecaller?"
    );

    if (!confirmDelete) return;

    try{
      await axios.delete(
        `http://127.0.0.1:8000/CredGoMenu/v1/tellecallers/${id}/delete/`
      );
      
      alert("Tellecaller Deleted Successful");

          // 🔁 UI refresh without page reload

      setUsers((prev) => prev.filter((u) => u.id !== id));

    }catch(error){
      console.error(error);
      alert("Failed tp delete Tellecaller");
    }
  };
  

  return (
    <div className="p-6 bg-[#f5ffe5] min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Tellecaller Details
        </h1>

        <div className="flex gap-3">
          <button 
          onClick={() => navigate("/tell-caller/add")}
          className="flex items-center gap-2 bg-teal-500 text-white px-4 py-2 rounded-lg shadow">
            <FaUserPlus /> Add User
          </button>
{/* 
          <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow">
            <FaTrash /> Delete
          </button> */}
        </div>
      </div>

      {loading && (
        <div className="text-center py-4 text-gray-600">
          Loading data...
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-teal-50 text-teal-800">
            <tr>
              <th className="p-3">S.No.</th>
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Email</th>
              <th className="p-3">City</th>
              <th className="p-3">Address</th>
              <th className="p-3">Landmark</th>
              <th className="p-3">Pincode</th>
              <th className="p-3">District</th>
              <th className="p-3">State</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created Date</th>
              <th className="p-3">Update Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && !loading && (
              <tr>
                <td colSpan="12" className="text-center py-4 text-gray-500">
                  No data found
                </td>
              </tr>
            )}

            {users.map((u, i) => (
              <tr key={u.id} className="border-b hover:bg-green-50">
                {/* ✅ CORRECT SERIAL NUMBER */}
                <td className="p-3">
                  {(page - 1) * PAGE_SIZE + i + 1}
                </td>

                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.mobile}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.city}</td>
                <td className="p-3">{u.address}</td>
                <td className="p-3">{u.landmark}</td>
                <td className="p-3">{u.pincode}</td>
                <td className="p-3">{u.district}</td>
                <td className="p-3">{u.state}</td>


                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        u.status === "active"
                          ? "bg-green-100 text-green-700"
                          : u.status === "inactive"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {u.status}
                  </span>
                </td>

                <td className="p-3">{u.created_at}</td>
                <td className="p-3">{u.updated_at}</td>

                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => navigate("/tell-caller/edit", { state: u })}
                    className="text-teal-600 hover:text-teal-800"
                  >
                    <FaEdit size={18} />
                  </button>

                    {/* DELETE */}
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-between p-4">
          <button
            disabled={!prev}
            onClick={() => fetchUsers(prev)}
            className={`px-4 py-2 rounded ${
              prev
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 cursor-not-allowed"
            }`}
          >
            Previous
          </button>

          <button
            disabled={!next}
            onClick={() => fetchUsers(next)}
            className={`px-4 py-2 rounded ${
              next
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
