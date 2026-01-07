import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgetPassword() {
  const [mobile, setMobile] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = () => {
    if (!mobile || mobile.length !== 10) {
      setMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Navigate to OTP screen with mobile number
    navigate("/verify-otp", { state: { mobile } });
  };

  return (
    <div className="w-full h-screen bg-[#d8fddc] flex items-center justify-center">
      <div className="w-[85%] max-w-4xl h-[550px] bg-white rounded-2xl shadow-2xl flex">

        {/* LEFT SECTION */}
        <div className="w-1/2 bg-[#e0f8e4] rounded-l-2xl p-10 flex flex-col justify-center">
          <p>Payout</p>
          <h2 className="text-3xl font-semibold text-gray-800">Multiple Products With High Payouts</h2>
          <p className="mt-6 text-gray-600">We offer financial products like loans, DMAT, cards & more.</p>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-1/2 flex flex-col justify-center px-12">
          <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-6">Forgot Password</h2>

          <p className="text-gray-600 text-center mb-6 text-sm">
            Enter your registered mobile number to receive OTP.
          </p>

          <input
            type="text"
            maxLength="10"
            placeholder="Enter Mobile Number"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setMobile(e.target.value)}
          />

          <button
            onClick={handleSendOtp}
            className="w-full bg-[#3bcf60] text-white py-3 rounded-xl mt-6 shadow-lg"
          >
            Send OTP
          </button>

          {msg && <p className="mt-4 text-center text-sm text-red-600">{msg}</p>}
        </div>
      </div>
    </div>
  );
}
