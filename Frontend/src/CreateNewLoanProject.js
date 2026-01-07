import { useState } from "react";

export default function CreateProject({ onClose, onSave }) {

  const [loan_name, setLoanName] = useState("");
  const [loan_category, setLoanCategory] = useState("");

  const [cibil_min_score, setCibilMin] = useState(650);
  const [cibil_max_score, setCibilMax] = useState(900);
  const [minus_1_cibil_accepted, setMinusOne] = useState("no");

  const [loan_amount_min, setLoanMin] = useState("");
  const [loan_amount_max, setLoanMax] = useState("");

  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const [age_min, setAgeMin] = useState("");
  const [age_max, setAgeMax] = useState("");

  const [employment_type, setEmploymentType] = useState("");
  const [salary_min, setSalaryMin] = useState("");

  const [interest_rate, setInterestRate] = useState("");
  const [tenure_options, setTenureOptions] = useState([""]);

  const [lender_name, setLenderName] = useState("");
  const [lender_about, setLenderAbout] = useState("");

  const [documents_required, setDocuments] = useState([""]);
  const [image, setImage] = useState(null);
  const [landing_link, setLandingLink] = useState("");

  /* ---------- TENURE ---------- */
  const handleTenureChange = (i, value) => {
    const temp = [...tenure_options];
    temp[i] = value;
    setTenureOptions(temp);
  };
  const addTenure = () => setTenureOptions([...tenure_options, ""]);
  const removeTenure = (i) =>
    setTenureOptions(tenure_options.filter((_, index) => index !== i));

  /* ---------- DOCUMENTS ---------- */
  const handleDocChange = (i, value) => {
    const temp = [...documents_required];
    temp[i] = value;
    setDocuments(temp);
  };
  const addDoc = () => setDocuments([...documents_required, ""]);
  const removeDoc = (i) =>
    setDocuments(documents_required.filter((_, index) => index !== i));

  /* ---------- SAVE ---------- */
  const handleSave = () => {
    const payload = {
      loan_name,
      loan_category,
      cibil_min_score,
      cibil_max_score,
      minus_1_cibil_accepted,
      loan_amount_min,
      loan_amount_max,
      state,
      district,
      city,
      pincode,
      age_min,
      age_max,
      employment_type,
      salary_min,
      interest_rate,
      tenure_options,
      lender_name,
      lender_about,
      documents_required,
      image,
      landing_link,
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center p-4">
      <div className="bg-white w-full h-full overflow-y-auto rounded-xl p-6">

        <h2 className="text-2xl font-bold text-green-700 mb-6">
          Create Loan Project
        </h2>

        {/* LOAN NAME */}
        <label className="block mb-1 text-gray-700">Loan Name</label>
        <input className="w-full border p-2 rounded mb-3"
          placeholder="Enter loan name"
          onChange={(e) => setLoanName(e.target.value)} />

        {/* CATEGORY */}
        <label className="block mb-1 text-gray-700">Loan Category</label>
        <select className="w-full border p-2 rounded mb-3"
          onChange={(e) => setLoanCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="personal">Personal Loan</option>
          <option value="home">Home Loan</option>
          <option value="auto">Auto Loan</option>
          <option value="education">Education Loan</option>
          <option value="business">Business Loan</option>
        </select>

        {/* CIBIL */}
        <label className="block mb-1 text-gray-700">CIBIL Score Range</label>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <input type="number" className="border p-2 rounded"
            placeholder="Min CIBIL"
            onChange={(e) => setCibilMin(e.target.value)} />
          <input type="number" className="border p-2 rounded"
            placeholder="Max CIBIL"
            onChange={(e) => setCibilMax(e.target.value)} />
        </div>

        <label className="block mb-1 text-gray-700">Accept CIBIL -1?</label>
        <select className="w-full border p-2 rounded mb-3"
          onChange={(e) => setMinusOne(e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>

        {/* LOAN AMOUNT */}
        <label className="block mb-1 text-gray-700">Loan Amount Range</label>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <input type="number" className="border p-2 rounded"
            placeholder="Minimum Amount"
            onChange={(e) => setLoanMin(e.target.value)} />
          <input type="number" className="border p-2 rounded"
            placeholder="Maximum Amount"
            onChange={(e) => setLoanMax(e.target.value)} />
        </div>

        {/* LOCATION */}
        <label className="block mb-1 text-gray-700">State</label>
        <input className="w-full border p-2 rounded mb-2"
          onChange={(e) => setState(e.target.value)} />

        <label className="block mb-1 text-gray-700">District</label>
        <input className="w-full border p-2 rounded mb-2"
          onChange={(e) => setDistrict(e.target.value)} />

        <label className="block mb-1 text-gray-700">City</label>
        <input className="w-full border p-2 rounded mb-2"
          onChange={(e) => setCity(e.target.value)} />

        <label className="block mb-1 text-gray-700">Pincode</label>
        <input className="w-full border p-2 rounded mb-3"
          onChange={(e) => setPincode(e.target.value)} />

        {/* AGE */}
        <label className="block mb-1 text-gray-700">Age Limit</label>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <input type="number" className="border p-2 rounded"
            placeholder="Min Age"
            onChange={(e) => setAgeMin(e.target.value)} />
          <input type="number" className="border p-2 rounded"
            placeholder="Max Age"
            onChange={(e) => setAgeMax(e.target.value)} />
        </div>

        {/* EMPLOYMENT */}
        <label className="block mb-1 text-gray-700">Employment Type</label>
        <select className="w-full border p-2 rounded mb-3"
          onChange={(e) => setEmploymentType(e.target.value)}>
          <option value="">Select</option>
          <option value="salaried">Salaried</option>
          <option value="self_employed">Self Employed</option>
          <option value="unemployed">Unemployed</option>
        </select>

        {/* SALARY */}
        <label className="block mb-1 text-gray-700">Minimum Salary</label>
        <input type="number" className="w-full border p-2 rounded mb-3"
          onChange={(e) => setSalaryMin(e.target.value)} />

        {/* INTEREST */}
        <label className="block mb-1 text-gray-700">Interest Rate (%)</label>
        <input type="number" className="w-full border p-2 rounded mb-3"
          onChange={(e) => setInterestRate(e.target.value)} />

        {/* TENURE */}
        <label className="block mb-1 text-gray-700">Tenure Options (Months)</label>
        {tenure_options.map((t, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input className="border p-2 flex-1 rounded"
              placeholder="Tenure in months"
              onChange={(e) => handleTenureChange(i, e.target.value)} />
            <button onClick={() => removeTenure(i)}
              className="bg-red-500 text-white px-3 rounded">X</button>
          </div>
        ))}
        <button onClick={addTenure}
          className="bg-green-600 text-white px-3 py-1 rounded mb-4">
          + Add Tenure
        </button>

        {/* LENDER */}
        <label className="block mb-1 text-gray-700">Lender Name</label>
        <input className="w-full border p-2 rounded mb-2"
          onChange={(e) => setLenderName(e.target.value)} />

        <label className="block mb-1 text-gray-700">About Lender</label>
        <textarea className="w-full border p-2 rounded mb-3"
          onChange={(e) => setLenderAbout(e.target.value)} />

        {/* DOCUMENTS */}
        <label className="block mb-1 text-gray-700">Documents Required</label>
        {documents_required.map((d, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input className="border p-2 flex-1 rounded"
              onChange={(e) => handleDocChange(i, e.target.value)} />
            <button onClick={() => removeDoc(i)}
              className="bg-red-500 text-white px-3 rounded">X</button>
          </div>
        ))}
        <button onClick={addDoc}
          className="bg-green-600 text-white px-3 py-1 rounded mb-4">
          + Add Document
        </button>

        {/* IMAGE */}
        <label className="block mb-1 text-gray-700">Loan Image</label>
        <input type="file" className="w-full border p-2 rounded mb-3"
          onChange={(e) => setImage(e.target.files[0])} />

        {/* LANDING */}
        <label className="block mb-1 text-gray-700">Landing Page URL</label>
        <input className="w-full border p-2 rounded mb-5"
          onChange={(e) => setLandingLink(e.target.value)} />

        {/* BUTTONS */}
        <div className="flex justify-end gap-4">
          <button onClick={onClose}
            className="bg-gray-400 px-5 py-2 text-white rounded">
            Cancel
          </button>
          <button onClick={handleSave}
            className="bg-green-600 px-5 py-2 text-white rounded">
            Save Loan
          </button>
        </div>

      </div>
    </div>
  );
}
