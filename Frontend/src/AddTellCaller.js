import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaSave } from "react-icons/fa";
import axios from "axios";

export default function AddTellecaller() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    mobile_no: "",
    email: "",
    current_address: "",
    landmark: "",
    city: "",
    pincode: "",
    distic: "",
    state: "",
    status: "pending",
  });

  const[errors, setErrors] = useState({});
  const[loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try{
        await axios.post(
            "http://127.0.0.1:8000/CredGoMenu/v1/tellecallers/create/",
            formData
        );

        alert("Tellecaller added Successfully");
        navigate("/tell-caller");

    }catch(err){

        console.log("API ERROR RESPONSE 👉", err.response?.data);

        if (err.response && err.response.status  === 400 ){
            setErrors(err.response.data.details || {});
        } else {
            alert("Somthing Went Wrong");

            }

        } finally {
            setLoading(false);
        }
  };

  return (
    <div className="p-6 bg-[#f5ffe5] min-h-screen">

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-green-200 text-green-700"
        >
          <FaArrowLeft />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">
          Add Tellecaller
        </h1>
      </div>

      {/* 🔹 FORM CARD */}
      <div className="bg-white rounded-xl shadow border max-w-4xl p-6">

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* First Name */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              First Name
            </label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className=" bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
              required
            />
            {errors.first_name &&(
                <p className="text-red-500 text-sm">{errors.first_name[0]}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
              required
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Mobile No
            </label>
            <input
              type="text"
              name="mobile_no"
              value={formData.mobile_no}
              onChange={handleChange}
              className=" bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
              required
            />
            {errors.mobile_no && (
              <p className="text-red-500 text-sm">{errors.mobile_no[0]}</p>
            )}

          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email[0]}</p>
            )}

          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea
              name="current_address"
              value={formData.current_address}
              onChange={handleChange}
              rows="2"
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* Landmark */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Landmark
            </label>
            <input
              type="text"
              name="landmark"
              value={formData.landmark}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* City */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* Pincode */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Pincode
            </label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* District */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              District
            </label>
            <input
              type="text"
              name="distic"
              value={formData.distic}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              State
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-300 outline-none"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="bg-[#f9fff1] mt-1 w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-green-300 outline-none"
            >
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* 🔹 ACTION BUTTONS */}
          <div className="md:col-span-2 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-[#f9fff1] px-5 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600"
            >
            {loading ? "Saving..." : "Save"}
              <FaSave /> Add
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
