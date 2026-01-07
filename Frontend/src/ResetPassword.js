import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!newPass || !confirmPass) {
      setMsg("Please fill all fields.");
      setMsgType("error");
      return;
    }

    if (newPass !== confirmPass) {
      setMsg("Passwords do not match!");
      setMsgType("error");
      return;
    }

    setMsg("Password reset successful! 🎉");
    setMsgType("success");

    setTimeout(() => {
        navigate("/");
    },1000)
  };

  return (
    <div className="w-full h-screen bg-[#d8fddc] flex items-center justify-center">
      <div className="w-[85%] max-w-4xl h-[550px] bg-white rounded-2xl shadow-2xl flex">

        {/* LEFT SECTION */}
        <div className="w-1/2 bg-[#e0f8e4] rounded-l-2xl p-10 flex flex-col justify-center">
          <p>Payout</p>
          <h2 className="text-3xl font-semibold text-gray-800">Multiple Products With High Payouts</h2>
          <p className="mt-6 text-gray-600">Create a new secure password for your account.</p>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-1/2 flex flex-col justify-center px-12">

          <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-6">
            Forgot Password
          </h2>
            <label className="text-gray-600">New Password</label>
            <input
                type="password"
                placeholder="Enter New Password"
                className="w-full px-4 py-2 border rounded-lg mb-4"
                onChange={(e) => setNewPass(e.target.value)}
            />
            <label className="text-gray-600">Confirm Password</label>
            <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full px-4 py-2 border rounded-lg mb-4"
                onChange={(e) => setConfirmPass(e.target.value)}
            />

          <button
            onClick={handleSubmit}
            className="w-full bg-[#3bcf60] text-white py-3 rounded-xl mt-4 shadow-lg"
          >
            Continue
          </button>

          {msg && (
            <p className={`mt-4 text-center text-sm font-medium ${
                msgType === "error" ? "text-red-600":"text-green-600"
            }`}
            >
                {msg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
