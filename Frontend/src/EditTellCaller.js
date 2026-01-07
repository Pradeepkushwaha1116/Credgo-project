import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft, FaSave } from "react-icons/fa";

export default function EditTellCaller() {
  const { state } = useLocation();
  const navigate = useNavigate();

  /* ================= BASIC TELLECALLER ================= */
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

  /* ================= AADHAAR ================= */
  const [aadhaarData, setAadhaarData] = useState({
    aadhaar_no: "",
    name: "",
    dob: "",
    gender: "",
    father_name: "",
    permanent_address: "",
  });

  /* ================= PAN ================= */
  const [panData, setPanData] = useState({
    pan_no: "",
    name: "",
    category: "",
    verify_date: "",
  });

  /* ================= BANK ================= */
  const [bankData, setBankData] = useState({
    account_no: "",
    ifsc: "",
    branch_address: "",
    account_holder: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  /* ================= FILL DATA ON LOAD ================= */
  useEffect(() => {
    if (state) {
    const fullName = state.name || "";
    const parts = fullName.split(" ");

      setFormData({
        first_name: parts[0] || "",
        last_name: parts.slice(1).join(" ") || "",
        mobile_no: state.mobile || "",
        email: state.email || "",
        current_address: state.address || "",
        landmark: state.landmark || "",
        city: state.city || "",
        pincode: state.pincode || "",
        distic: state.district || "",
        state: state.state || "",
        status: state.status || "pending",
      });
    }
  }, [state]);

  if (!state) return null;

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await axios.patch(
        `http://127.0.0.1:8000/CredGoMenu/v1/tellecallers/${state.id}/`,
        formData
      );

      alert("Tellecaller updated successfully");
      navigate("/tell-caller");

    } catch (err) {

      if (err.response && err.response.status === 400) {
        setErrors(err.response.data);

      } else {
        alert("Something went wrong");
      }
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-[#f6ffe9] min-h-screen">
      <form onSubmit={handleSubmit}>

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-green-200 text-green-700"
          >
            <FaArrowLeft />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            Edit Tellecaller
          </h1>
        </div>

        <div className="grid grid-cols-4 gap-6">

          {/* ================= LEFT : BASIC DETAILS ================= */}
          <div className="bg-[#f9fff1] p-6 rounded-xl border border-green-200 col-span-2">
            <h3 className="font-semibold text-green-700 mb-4">Basic Details</h3>

              <Input
                label="First Name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm">{errors.first_name[0]}</p>
              )}

              <Input
                label="Last Name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm">{errors.last_name[0]}</p>
              )}

              <Input
                label="Mobile"
                name="mobile_no"
                value={formData.mobile_no}
                onChange={handleChange}
              />
              {errors.mobile_no && (
                <p className="text-red-500 text-sm">{errors.mobile_no[0]}</p>
              )}

              <Input
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email[0]}</p>
              )}

              <Input
                label="Address"
                name="current_address"
                value={formData.current_address}
                onChange={handleChange}
              />
              {errors.current_address && (
                <p className="text-red-500 text-sm">{errors.current_address[0]}</p>
              )}

              <Input
                label="Landmark"
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
              />
              {errors.landmark && (
                <p className="text-red-500 text-sm">{errors.landmark[0]}</p>
              )}

              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
              {errors.city && (
                <p className="text-red-500 text-sm">{errors.city[0]}</p>
              )}

              <Input
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
              />
              {errors.pincode && (
                <p className="text-red-500 text-sm">{errors.pincode[0]}</p>
              )}

              <Input
                label="District"
                name="distic"
                value={formData.distic}
                onChange={handleChange}
              />
              {errors.distic && (
                <p className="text-red-500 text-sm">{errors.distic[0]}</p>
              )}

              <Input
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
              />
              {errors.state && (
                <p className="text-red-500 text-sm">{errors.state[0]}</p>
              )}


            <div className="mb-4">
              <label className="block text-sm mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
              >
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* ================= RIGHT : KYC DETAILS ================= */}
          <div className="col-span-2 space-y-6">

            {/* AADHAAR */}
            <Section title="Aadhaar Details">
            <TwoCol>
              <Input
                label="Aadhaar No*"
                value={aadhaarData.aadhaar_no}
                onChange={(e) =>
                  setAadhaarData({ ...aadhaarData, aadhaar_no: e.target.value })
                }
              />
              <Input
                label="Name*"
                value={aadhaarData.name}
                onChange={(e) =>
                  setAadhaarData({ ...aadhaarData, name: e.target.value })
                }
              />
            </TwoCol>

            <TwoCol>
              <Input
                label="Date of Birth*"
                value={aadhaarData.dob}
                onChange={(e) =>
                  setAadhaarData({ ...aadhaarData, dob: e.target.value })
                }
              />
              <Input
                label="Gender*"
                value={aadhaarData.gender}
                onChange={(e) =>
                  setAadhaarData({ ...aadhaarData, gender: e.target.value })
                }
              />
            </TwoCol>

            <TwoCol>
              <Input
                label="Father Name*"
                value={aadhaarData.father_name}
                onChange={(e) =>
                  setAadhaarData({ ...aadhaarData, father_name: e.target.value })
                }
              />
            </TwoCol>

            <Input
              label="Permanent Address*"
              value={aadhaarData.permanent_address}
              onChange={(e) =>
                setAadhaarData({ ...aadhaarData, permanent_address: e.target.value })
              }
            />
          </Section>


                      {/* PAN */}
          <Section title="PAN Details">
            <TwoCol>
              <Input
                label="PAN Number*"
                value={panData.pan_no}
                onChange={(e) =>
                  setPanData({ ...panData, pan_no: e.target.value })
                }
              />
              <Input
                label="Name*"
                value={panData.name}
                onChange={(e) =>
                  setPanData({ ...panData, name: e.target.value })
                }
              />
            </TwoCol>

            <TwoCol>
              <Input
                label="Category*"
                value={panData.category}
                onChange={(e) =>
                  setPanData({ ...panData, category: e.target.value })
                }
              />
              <Input
                label="Verify Date*"
                value={panData.verify_date}
                onChange={(e) =>
                  setPanData({ ...panData, verify_date: e.target.value })
                }
              />
            </TwoCol>
          </Section>


                      {/* BANK */}
                    <Section title="Bank Details">
            <TwoCol>
              <Input
                label="Account Number*"
                value={bankData.account_no}
                onChange={(e) =>
                  setBankData({ ...bankData, account_no: e.target.value })
                }
              />
              <Input
                label="IFSC Code*"
                value={bankData.ifsc}
                onChange={(e) =>
                  setBankData({ ...bankData, ifsc: e.target.value })
                }
              />
            </TwoCol>

            <TwoCol>
              <Input
                label="Branch Address*"
                value={bankData.branch_address}
                onChange={(e) =>
                  setBankData({ ...bankData, branch_address: e.target.value })
                }
              />
              <Input
                label="Account Holder Name*"
                value={bankData.account_holder}
                onChange={(e) =>
                  setBankData({ ...bankData, account_holder: e.target.value })
                }
              />
            </TwoCol>
          </Section>


          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-6 flex gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-gray-400 text-white rounded"
          >
            Back
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded"
          >
            <FaSave />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>

      </form>
    </div>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

function Input({ label,name, value, onChange }) {
  return (
    <div className="mb-3">
      <label className="block text-sm mb-1">{label}</label>
      <input
        name={name}  
        value={value}
        onChange={onChange}
        className="w-full rounded-full px-4 py-2 border bg-white outline-none focus:border-black 
          focus:ring-0
          transition-colors"
      />
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-[#f9fff1] p-6 rounded-xl border border-green-200">
      <h3 className="font-semibold text-green-700 mb-4">{title}</h3>
      {children}
    </div>
  );
}

function TwoCol({ children }) {
  return <div className="grid grid-cols-2 gap-4">{children}</div>;
}

