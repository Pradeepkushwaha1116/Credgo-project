import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./Login";
import ForgetPassword from "./ForgatePass";
import ResetPassword from "./ResetPassword";
import VerifyOtp from "./VerifyOtp";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import Dashboard from "./Dashboard";
import LoanProject from "./LoanProject";
import LeadsReport from "./LeadsReport";
import ProjectLeadsReport from "./ProjectLeadsReport";
import TellCallerList from "./TellCallerList";
import AddTellecaller from "./AddTellCaller";
import EditTellCaller from "./EditTellCaller";
import Leads from "./Lead";


// PROTECTED ROUTE
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/" replace />;
};

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/forgate-password" element={<ForgetPassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* PROTECTED ROUTES WITH SIDEBAR + NAVBAR */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex">
                <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

                <div
                  className={`flex-1 transition-all duration-300 ${
                    collapsed ? "ml-20" : "ml-64"
                  }`}
                >
                  <Navbar />

                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/loan-project" element={<LoanProject />} />
                    <Route path="/lead-report" element={<LeadsReport />} />
                    <Route path="/project/:id" element={<ProjectLeadsReport />} />
                    <Route path="/tell-caller" element={<TellCallerList />} />
                    <Route path="/tell-caller/add" element={<AddTellecaller />} />
                    <Route path="/tell-caller/edit" element={<EditTellCaller />} />
                    <Route path="/leads" element={<Leads />} />


                  </Routes>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
