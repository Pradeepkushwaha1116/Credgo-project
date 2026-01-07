import { useState, useEffect } from "react";
import axios from "axios";
import { FaSearch, FaUpload, FaFileExcel } from "react-icons/fa";
import LeadsDatatStats from "./LeadDataStats";
import LeadsTable from "./LeadTable";

export default function Leads() {
  const [search, setSearch] = useState("");
  const [excelFile, setExcelFile] = useState(null);
  const [leadsData, setLeadsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState({});

  const TELLECALLER_ID = 1;

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://127.0.0.1:8000/CredGoMenu/v1/tellecaler/${TELLECALLER_ID}/leads/`
      );

      

      setLeadsData(res.data.leads || []);
      setApiResponse(res.data); 

    } catch (error) {
      console.error(error);
      alert("Failed to load leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const filteredLeads = leadsData.filter(
    (lead) =>
      lead.name?.toLowerCase().includes(search.toLowerCase()) ||
      lead.number?.includes(search)
  );

  /* 📂 FILE SELECT */
  const handleFileChange = (e) => {
    setExcelFile(e.target.files[0]);
  };

  /* ⬆️ UPLOAD */
  const uploadExcel = async () => {
    if (!excelFile) return;

    const formData = new FormData();
    formData.append("file", excelFile);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://127.0.0.1:8000/CredGoMenu/v1/upload-leads-csv/",
        formData
      );

      alert(res.data.message);

      // RESET UI
      setExcelFile(null);
      fetchLeads();
    } catch (err) {
      console.error(err);
      alert("Excel upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-[#eaffd2] min-h-screen">
      <h1 className="text-3xl font-semibold text-gray-700 mb-6">
        Leads Overview
      </h1>

      <LeadsDatatStats />

      {/* SEARCH + UPLOAD */}
      <div className="flex justify-end items-center gap-3 my-6">
        {/* SEARCH */}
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

        {/* FILE PICKER */}
        <label className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl cursor-pointer hover:bg-green-700">
          <FaUpload />
          Choose File
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={handleFileChange}
          />
        </label>

        {/* FILE NAME DISPLAY */}
        {excelFile && (
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow border">
            <FaFileExcel className="text-green-600" />
            <span className="text-sm text-gray-700">
              {excelFile.name}
            </span>
          </div>
        )}

        {/* SUBMIT BUTTON */}
        {excelFile && (
          <button
            onClick={uploadExcel}
            disabled={loading}
            className="bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800"
          >
            {loading ? "Uploading..." : "Submit"}
          </button>
        )}
      </div>

        <LeadsTable leads={filteredLeads} staffName={apiResponse.staff} />
    </div>
  );
}
