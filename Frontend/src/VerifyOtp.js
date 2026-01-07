import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [msg, setMsg] = useState("");
  const Dummy_otp = "123456";

  const location = useLocation();
  const navigate = useNavigate();

  const mobile = location.state?.mobile;

  if (!mobile) {
    navigate("/forget-password");
  }

  // OTP input change handler
  const handleOtpChange = (value, index) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleVerifyOtp = () => {
    if (otp.join("") !== Dummy_otp) {
      setMsg("Invalid OTP, please try again!");
      return;
    }

    navigate("/reset-password");
  };

  return (
    <div className="w-full h-screen bg-[#d8fddc] flex items-center justify-center">
      <div className="w-[85%] max-w-4xl h-[550px] bg-white rounded-2xl shadow-2xl flex">

        {/* LEFT SECTION */}
        <div className="w-1/2 bg-[#e0f8e4] rounded-l-2xl p-10 flex flex-col justify-center">
          <p>Payout</p>
          <h2 className="text-3xl font-semibold text-gray-800">Multiple Products With High Payouts</h2>
          <p className="mt-6 text-gray-600">
            We sent a verification code to <b>{mobile}</b>
          </p>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-1/2 flex flex-col justify-center px-12">
          <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-6">Verification Code</h2>

          <p className="text-center text-gray-600 mb-6">
            Enter the 6-digit verification code sent to your mobile.
          </p>

          {/* OTP BOXES */}
          <div className="flex justify-between mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-10 h-10 text-lg text-center border rounded-lg"
              />
            ))}
          </div>

          <button
            onClick={handleVerifyOtp}
            className="w-full bg-[#3bcf60] text-white py-3 rounded-xl shadow-lg"
          >
            Verify OTP
          </button>

          {msg && <p className="mt-4 text-center text-sm text-red-600">{msg}</p>}
        </div>
      </div>
    </div>
  );
}
